import { VI_ALPHABET, TONE_FAMILIES, DIGRAPHS, SIMPLE_RHYMES, BUILD_EXERCISES, FILL_EXERCISES } from './data.js';

const STORAGE_KEY = 'chu-cai-tieng-viet-v1';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

let voiceEl = null;
let voiceToken = 0;

function clearQuizTimer() {
  if (state?.quizTimer) {
    clearTimeout(state.quizTimer);
    state.quizTimer = null;
  }
}

function stopVoice() {
  voiceToken += 1;
  clearQuizTimer();
  if (voiceEl) {
    voiceEl.onended = null;
    voiceEl.onerror = null;
    try { voiceEl.pause(); voiceEl.currentTime = 0; } catch { /* ignore */ }
    voiceEl = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}

function speakAudio(key, fallbackText, onEnd) {
  stopVoice();
  const token = voiceToken;
  let done = false;
  let fallbackTimer = null;
  const finish = () => {
    if (done || token !== voiceToken) return;
    done = true;
    clearTimeout(fallbackTimer);
    if (onEnd) onEnd();
  };
  const fallback = () => {
    if (token !== voiceToken) return;
    if (!('speechSynthesis' in window)) {
      finish();
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(fallbackText);
      u.lang = 'vi-VN';
      u.rate = 0.9;
      if (onEnd) {
        u.onend = finish;
        u.onerror = finish;
        fallbackTimer = setTimeout(finish, 3000);
      }
      window.speechSynthesis.speak(u);
    } catch {
      finish();
    }
  };
  if (!key) { fallback(); return; }
  const el = new Audio(`./assets/audio/${key}.mp3?v=3`);
  voiceEl = el;
  el.onended = () => { if (voiceEl === el) voiceEl = null; finish(); };
  el.onerror = () => { if (voiceEl === el) voiceEl = null; fallback(); };
  el.play().catch(() => { if (voiceEl === el) voiceEl = null; fallback(); });
}

const ALL_TONE_ITEMS = TONE_FAMILIES.flatMap((f) => f.items);

const state = {
  tab: 'board',
  idx: 0,
  phonicsLevel: '1',
  familyId: 'ba',
  quizMode: 'listen',
  quizIdx: 0,
  quizTimer: null,
  quizLocked: false,
  buildSel: { onset: '', rhyme: '', tone: 'ngang' },
  penColor: '#0ea5e9',
  drawing: false,
  doneKeys: loadDone(),
};

function loadDone() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return Array.isArray(p?.learnedKeys) ? p.learnedKeys : [];
  } catch { return []; }
}

function markLearned(key) {
  if (!state.doneKeys.includes(key)) {
    state.doneKeys.push(key);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ learnedKeys: state.doneKeys })); } catch { /* ignore */ }
    updateTopProgress();
  }
}

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { t.hidden = true; }, 2200);
}

function updateTopProgress() {
  $('#topProgress').textContent = `${state.doneKeys.length}/${VI_ALPHABET.length}`;
}

/* ===== TAB 1: BẢNG 29 CHỮ CÁI ===== */
function renderBoard() {
  const item = VI_ALPHABET[state.idx];
  $('#spotChar').textContent = `${item.upper} ${item.lower}`;
  $('#spotEmoji').textContent = item.emoji;
  $('#spotWord').textContent = item.word;
  $('#spotHint').textContent = `Chữ ${item.upper} phát âm chuẩn là "${item.name}" — Ví dụ: ${item.word}.`;

  $('#alphabetGrid').innerHTML = VI_ALPHABET.map((l, i) => `
    <button class="alpha-btn ${i === state.idx ? 'active' : ''} ${state.doneKeys.includes(l.key) ? 'done' : ''}" data-i="${i}" type="button">
      <span class="alpha-big">${l.upper}</span>
      <span class="alpha-sm">${l.lower} ${l.emoji}</span>
    </button>
  `).join('');

  $$('.alpha-btn', $('#alphabetGrid')).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.idx = Number(btn.dataset.i);
      const cur = VI_ALPHABET[state.idx];
      markLearned(cur.key);
      renderBoard();
      speakAudio(`let-${cur.key}`, `Chữ ${cur.name}. ${cur.word}.`);
    });
  });
}

/* ===== TAB 2: CANVAS TẬP TÔ ===== */
const COLORS = ['#0ea5e9', '#ef4444', '#f59e0b', '#22c55e', '#a855f7', '#ec4899'];

function drawGuideLetter() {
  const canvas = $('#traceCanvas');
  const ctx = canvas.getContext('2d');
  const item = VI_ALPHABET[state.idx];
  $('#traceTitle').textContent = `Tập tô chữ ${item.upper} (${item.word})`;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 80); ctx.lineTo(canvas.width, 80);
  ctx.moveTo(0, 240); ctx.lineTo(canvas.width, 240);
  ctx.stroke();

  ctx.save();
  ctx.font = '800 210px "Baloo 2", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
  ctx.fillText(item.upper, canvas.width / 2, canvas.height / 2 + 10);
  ctx.setLineDash([7, 7]);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeText(item.upper, canvas.width / 2, canvas.height / 2 + 10);
  ctx.restore();
}

function setupCanvas() {
  const canvas = $('#traceCanvas');
  const ctx = canvas.getContext('2d');
  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    return {
      x: ((pt.clientX - r.left) / r.width) * canvas.width,
      y: ((pt.clientY - r.top) / r.height) * canvas.height,
    };
  };
  const start = (e) => {
    e.preventDefault();
    state.drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.strokeStyle = state.penColor;
  };
  const move = (e) => {
    if (!state.drawing) return;
    e.preventDefault();
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  const end = () => { state.drawing = false; };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  window.addEventListener('touchend', end);
  window.addEventListener('touchcancel', end);

  $('#colorDots').innerHTML = COLORS.map((c) =>
    `<button class="c-dot ${c === state.penColor ? 'active' : ''}" data-c="${c}" style="background:${c}" type="button" aria-label="Chọn màu"></button>`
  ).join('');
  $$('.c-dot', $('#colorDots')).forEach((b) => {
    b.addEventListener('click', () => {
      state.penColor = b.dataset.c;
      $$('.c-dot', $('#colorDots')).forEach((x) => x.classList.toggle('active', x === b));
    });
  });
}

/* ===== TAB 3: HỌC GHÉP VẦN 3 CẤP ĐỘ (100% VIENEU-TTS) ===== */
function renderTones() {
  $('#phonicsLevel1').hidden = state.phonicsLevel !== '1';
  $('#phonicsLevel2').hidden = state.phonicsLevel !== '2';
  $('#phonicsLevel3').hidden = state.phonicsLevel !== '3';

  // Cấp độ 1
  $('#wordFamilies').innerHTML = TONE_FAMILIES.map((f) =>
    `<button class="fam-btn ${f.id === state.familyId ? 'active' : ''}" data-fam="${f.id}" type="button">${f.label}</button>`
  ).join('');
  $$('.fam-btn', $('#wordFamilies')).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.familyId = btn.dataset.fam;
      renderTones();
    });
  });

  const fam = TONE_FAMILIES.find((f) => f.id === state.familyId) || TONE_FAMILIES[0];
  $('#toneCards').innerHTML = fam.items.map((it) => `
    <button class="tone-card" data-key="${it.key}" data-tts="${it.tts}" type="button">
      <div class="tone-word">${it.word}</div>
      <div class="tone-label">${it.tone}</div>
      <div class="tone-spell">${it.spell}</div>
      <div class="tone-meaning">${it.meaning}</div>
    </button>
  `).join('');

  // Cấp độ 2: 11 phụ âm ghép
  $('#digraphCards').innerHTML = DIGRAPHS.map((d) => `
    <button class="tone-card" data-key="${d.key}" data-tts="${d.tts}" type="button">
      <div class="tone-word">${d.sound}</div>
      <div class="tone-label">Đọc: "${d.read}"</div>
      <div class="tone-meaning">${d.emoji} ${d.example}</div>
    </button>
  `).join('');

  // Cấp độ 3: 10 vần đơn giản
  $('#rhymeCards').innerHTML = SIMPLE_RHYMES.map((r) => `
    <button class="tone-card" data-key="${r.key}" data-tts="${r.tts}" type="button">
      <div class="tone-word">${r.rhyme} → ${r.word}</div>
      <div class="tone-spell">${r.spell}</div>
      <div class="tone-meaning">${r.emoji} ${r.meaning}</div>
    </button>
  `).join('');

  $$('#panelTones .tone-card').forEach((card) => {
    card.addEventListener('click', () => {
      speakAudio(card.dataset.key, card.dataset.tts);
    });
  });
}

const TONE_ID_MAP = {
  ngang: 'ngang',
  huyen: 'huyen',
  'huyền': 'huyen',
  sac: 'sac',
  'sắc': 'sac',
  hoi: 'hoi',
  'hỏi': 'hoi',
  nga: 'nga',
  'ngã': 'nga',
  nang: 'nang',
  'nặng': 'nang',
};

function scheduleNextQuiz(delay, resetBuild = false) {
  clearQuizTimer();
  const mode = state.quizMode;
  state.quizTimer = setTimeout(() => {
    state.quizTimer = null;
    if (state.tab !== 'quiz' || state.quizMode !== mode) return;
    state.quizIdx += 1;
    if (resetBuild) state.buildSel = { onset: '', rhyme: '', tone: 'ngang' };
    renderQuiz();
  }, delay);
}

/* ===== TAB 4: 3 DẠNG BÀI TẬP GHÉP VẦN ĐA DẠNG ===== */
function renderQuiz() {
  clearQuizTimer();
  state.quizLocked = false;
  const body = $('#quizBody');

  if (state.quizMode === 'listen') {
    const target = ALL_TONE_ITEMS[state.quizIdx % ALL_TONE_ITEMS.length];
    const pool = ALL_TONE_ITEMS.filter((x) => x.key !== target.key);
    const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);

    body.innerHTML = `
      <div class="quiz-emoji">🎧</div>
      <div class="quiz-prompt">Bé hãy nghe và chọn đúng tiếng vừa đọc nhé!</div>
      <button class="btn-sky" id="btnReplayListen" type="button">🔊 Nghe lại câu hỏi</button>
      <div class="quiz-options">
        ${options.map((o) => `<button class="quiz-opt" data-k="${o.key}" type="button">${o.word}</button>`).join('')}
      </div>
      <div class="quiz-feedback" id="quizFb"></div>
    `;

    const playQ = () => {
      if (state.quizLocked) return;
      speakAudio(target.key, target.tts);
    };
    $('#btnReplayListen').addEventListener('click', playQ);
    playQ();

    $$('.quiz-opt', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.quizLocked) return;
        if (btn.dataset.k === target.key) {
          state.quizLocked = true;
          $$('.quiz-opt', body).forEach((b) => { b.disabled = true; });
          $('#btnReplayListen').disabled = true;
          btn.classList.add('ok');
          $('#quizFb').classList.remove('bad');
          $('#quizFb').textContent = `🎉 Giỏi lắm! Đúng là tiếng "${target.word}" (${target.meaning})!`;
          speakAudio('praise-ok', 'Giỏi lắm! Bé chọn đúng rồi!', () => scheduleNextQuiz(600));
        } else {
          btn.classList.add('bad');
          $('#quizFb').classList.add('bad');
          $('#quizFb').textContent = 'Chưa đúng rồi, bé nghe lại rồi chọn nhé!';
          speakAudio('praise-try', 'Chưa đúng rồi, bé thử lại nhé!');
        }
      });
    });
    return;
  }

  if (state.quizMode === 'build') {
    const item = BUILD_EXERCISES[state.quizIdx % BUILD_EXERCISES.length];
    const TONES = [
      { id: 'ngang', label: 'Không dấu' },
      { id: 'huyen', label: 'Huyền' },
      { id: 'sac', label: 'Sắc' },
      { id: 'hoi', label: 'Hỏi' },
      { id: 'nang', label: 'Nặng' },
    ];
    const toneMap = {
      a: { ngang: 'a', huyen: 'à', sac: 'á', hoi: 'ả', nang: 'ạ' },
      e: { ngang: 'e', huyen: 'è', sac: 'é', hoi: 'ẻ', nang: 'ẹ' },
      o: { ngang: 'o', huyen: 'ò', sac: 'ó', hoi: 'ỏ', nang: 'ọ' },
      i: { ngang: 'i', huyen: 'ì', sac: 'í', hoi: 'ỉ', nang: 'ị' },
      u: { ngang: 'u', huyen: 'ù', sac: 'ú', hoi: 'ủ', nang: 'ụ' },
    };
    const preview = (state.buildSel.onset || '_') + (toneMap[state.buildSel.rhyme]?.[state.buildSel.tone] || '_');

    body.innerHTML = `
      <div class="quiz-emoji">${item.emoji}</div>
      <div class="quiz-prompt">Bé hãy ghép tiếng: <strong>"${item.hint}"</strong></div>
      <div class="build-preview">${preview}</div>
      <div class="build-row">
        <div class="build-group">
          <div class="build-group-title">1. Chọn Âm đầu</div>
          ${item.onsets.map((o) => `<button class="chip-pick ${state.buildSel.onset === o ? 'active' : ''}" data-b-onset="${o}" type="button">${o}</button>`).join('')}
        </div>
        <div class="build-group">
          <div class="build-group-title">2. Chọn Nguyên âm</div>
          ${item.rhymes.map((r) => `<button class="chip-pick ${state.buildSel.rhyme === r ? 'active' : ''}" data-b-rhyme="${r}" type="button">${r}</button>`).join('')}
        </div>
        <div class="build-group">
          <div class="build-group-title">3. Chọn Dấu thanh</div>
          ${TONES.map((t) => `<button class="chip-pick ${state.buildSel.tone === t.id ? 'active' : ''}" data-b-tone="${t.id}" type="button">${t.label}</button>`).join('')}
        </div>
      </div>
      <div style="margin-top:10px;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
        <button class="btn-amber" id="btnHintBuild" type="button">🔊 Nghe gợi ý</button>
        <button class="btn-sky" id="btnCheckBuild" type="button">✅ Kiểm tra tiếng bé ghép</button>
      </div>
      <div class="quiz-feedback" id="quizFb"></div>
    `;

    $$('[data-b-onset]', body).forEach((b) => b.addEventListener('click', () => {
      if (state.quizLocked) return;
      state.buildSel.onset = b.dataset.bOnset;
      renderQuiz();
    }));
    $$('[data-b-rhyme]', body).forEach((b) => b.addEventListener('click', () => {
      if (state.quizLocked) return;
      state.buildSel.rhyme = b.dataset.bRhyme;
      renderQuiz();
    }));
    $$('[data-b-tone]', body).forEach((b) => b.addEventListener('click', () => {
      if (state.quizLocked) return;
      state.buildSel.tone = b.dataset.bTone;
      renderQuiz();
    }));
    $('#btnHintBuild').addEventListener('click', () => {
      if (state.quizLocked) return;
      speakAudio(item.audioKey, item.hint);
    });
    $('#btnCheckBuild').addEventListener('click', () => {
      if (state.quizLocked) return;
      const expectedTone = TONE_ID_MAP[item.tone] || item.tone;
      const ok = state.buildSel.onset === item.onset && state.buildSel.rhyme === item.rhyme && state.buildSel.tone === expectedTone;
      if (ok) {
        state.quizLocked = true;
        $$('button', body).forEach((b) => { b.disabled = true; });
        $('#quizFb').classList.remove('bad');
        $('#quizFb').textContent = `🎉 Tuyệt vời! Bé ghép đúng tiếng "${item.result}" (${item.hint})!`;
        speakAudio(item.audioKey, item.hint, () => scheduleNextQuiz(700, true));
      } else {
        $('#quizFb').classList.add('bad');
        $('#quizFb').textContent = 'Gần đúng rồi! Bé nghe gợi ý và thử chọn lại âm/dấu nhé!';
        speakAudio('praise-try', 'Chưa đúng rồi, bé thử lại nhé!');
      }
    });
    return;
  }

  // Dạng 3: Điền chữ cái / vần còn thiếu
  const item = FILL_EXERCISES[state.quizIdx % FILL_EXERCISES.length];
  body.innerHTML = `
    <div class="quiz-emoji">${item.emoji}</div>
    <div class="quiz-prompt">Điền mảnh còn thiếu cho từ: <strong>"${item.fullWord}"</strong></div>
    <div class="build-preview">${item.display}</div>
    <div style="margin-bottom:10px;"><button class="btn-amber" id="btnHintFill" type="button">🔊 Nghe đọc mẫu</button></div>
    <div class="quiz-options" style="grid-template-columns:repeat(3,1fr);">
      ${item.choices.map((c) => `<button class="quiz-opt" data-c="${c}" type="button">${c}</button>`).join('')}
    </div>
    <div class="quiz-feedback" id="quizFb"></div>
  `;
  $('#btnHintFill').addEventListener('click', () => {
    if (state.quizLocked) return;
    speakAudio(item.audioKey, item.fullWord);
  });
  speakAudio(item.audioKey, item.fullWord);

  $$('.quiz-opt', body).forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.quizLocked) return;
      if (btn.dataset.c === item.answer) {
        state.quizLocked = true;
        $$('.quiz-opt', body).forEach((b) => { b.disabled = true; });
        $('#btnHintFill').disabled = true;
        btn.classList.add('ok');
        $('#quizFb').classList.remove('bad');
        $('#quizFb').textContent = `🎉 Chính xác! Đáp án là "${item.answer}" (${item.fullWord})!`;
        speakAudio('praise-ok', 'Giỏi lắm! Bé chọn đúng rồi!', () => scheduleNextQuiz(600));
      } else {
        btn.classList.add('bad');
        $('#quizFb').classList.add('bad');
        $('#quizFb').textContent = 'Chưa đúng rồi, bé nghe lại rồi chọn mảnh khác nhé!';
        speakAudio('praise-try', 'Chưa đúng rồi, bé thử lại nhé!');
      }
    });
  });
}

function switchTab(tab) {
  stopVoice();
  state.quizLocked = false;
  state.tab = tab;
  $$('.tab-btn').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  $('#panelBoard').hidden = tab !== 'board';
  $('#panelTrace').hidden = tab !== 'trace';
  $('#panelTones').hidden = tab !== 'tones';
  $('#panelQuiz').hidden = tab !== 'quiz';
  if (tab === 'trace') drawGuideLetter();
  if (tab === 'quiz') renderQuiz();
}

function bindEvents() {
  $$('.tab-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  $$('[data-plevel]').forEach((b) => {
    b.addEventListener('click', () => {
      stopVoice();
      state.phonicsLevel = b.dataset.plevel;
      $$('[data-plevel]').forEach((x) => x.classList.toggle('active', x === b));
      renderTones();
    });
  });

  $$('[data-qmode]').forEach((b) => {
    b.addEventListener('click', () => {
      stopVoice();
      state.quizLocked = false;
      state.quizMode = b.dataset.qmode;
      state.quizIdx = 0;
      state.buildSel = { onset: '', rhyme: '', tone: 'ngang' };
      $$('[data-qmode]').forEach((x) => x.classList.toggle('active', x === b));
      renderQuiz();
    });
  });

  $('#btnSpeakLetter').addEventListener('click', () => {
    const cur = VI_ALPHABET[state.idx];
    markLearned(cur.key);
    renderBoard();
    speakAudio(`let-${cur.key}`, `Chữ ${cur.name}. ${cur.word}.`);
  });

  $('#btnGoTrace').addEventListener('click', () => switchTab('trace'));

  $('#btnPrevTrace').addEventListener('click', () => {
    state.idx = (state.idx - 1 + VI_ALPHABET.length) % VI_ALPHABET.length;
    drawGuideLetter();
  });

  $('#btnNextTrace').addEventListener('click', () => {
    state.idx = (state.idx + 1) % VI_ALPHABET.length;
    drawGuideLetter();
  });

  $('#btnClearTrace').addEventListener('click', drawGuideLetter);

  $('#btnDoneTrace').addEventListener('click', () => {
    const cur = VI_ALPHABET[state.idx];
    markLearned(cur.key);
    renderBoard();
    speakAudio(`let-${cur.key}`, `Hoan hô! Bé tô xong chữ ${cur.name} rồi!`);
    showToast(`⭐ Giỏi quá! Bé đã tập tô chữ ${cur.upper}!`);
  });
}

updateTopProgress();
renderBoard();
setupCanvas();
renderTones();
bindEvents();
