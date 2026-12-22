import { VI_ALPHABET, TONE_FAMILIES } from './data.js';

const STORAGE_KEY = 'chu-cai-tieng-viet-v1';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

let voiceEl = null;

function stopVoice() {
  if (voiceEl) {
    try { voiceEl.pause(); voiceEl.currentTime = 0; } catch { /* ignore */ }
    voiceEl = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}

function speakAudio(key, fallbackText) {
  stopVoice();
  const fallback = () => {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(fallbackText);
    u.lang = 'vi-VN';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  };
  if (!key) { fallback(); return; }
  const el = new Audio(`./assets/audio/${key}.mp3`);
  voiceEl = el;
  el.onended = () => { voiceEl = null; };
  el.onerror = () => { voiceEl = null; fallback(); };
  el.play().catch(() => { voiceEl = null; fallback(); });
}

const state = {
  tab: 'board',
  idx: 0,
  familyId: 'ba',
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

function renderBoard() {
  const item = VI_ALPHABET[state.idx];
  $('#spotChar').textContent = `${item.upper} ${item.lower}`;
  $('#spotEmoji').textContent = item.emoji;
  $('#spotWord').textContent = item.word;
  $('#spotHint').textContent = `Chữ ${item.upper} đọc là "${item.name}" — Ví dụ: ${item.word}.`;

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

/* ===== CANVAS TẬP TÔ ===== */
const COLORS = ['#0ea5e9', '#ef4444', '#f59e0b', '#22c55e', '#a855f7', '#ec4899'];

function drawGuideLetter() {
  const canvas = $('#traceCanvas');
  const ctx = canvas.getContext('2d');
  const item = VI_ALPHABET[state.idx];
  $('#traceTitle').textContent = `Tập tô chữ ${item.upper} (${item.word})`;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Đường kẻ ô ly mờ
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 80); ctx.lineTo(canvas.width, 80);
  ctx.moveTo(0, 240); ctx.lineTo(canvas.width, 240);
  ctx.stroke();

  // Chữ mẫu nét đứt
  ctx.save();
  ctx.font = '800 210px "Baloo 2", sans-serif';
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

function renderTones() {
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
    <button class="tone-card" data-key="${it.key}" data-word="${it.word}" data-mean="${it.meaning.replace(/^[^\s]+\s*/, '')}" type="button">
      <div class="tone-word">${it.word}</div>
      <div class="tone-label">${it.tone}</div>
      <div class="tone-meaning">${it.meaning}</div>
    </button>
  `).join('');

  $$('.tone-card', $('#toneCards')).forEach((card) => {
    card.addEventListener('click', () => {
      speakAudio(null, `${card.dataset.word}. ${card.dataset.mean}.`);
    });
  });
}

function switchTab(tab) {
  stopVoice();
  state.tab = tab;
  $$('.tab-btn').forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  $('#panelBoard').hidden = tab !== 'board';
  $('#panelTrace').hidden = tab !== 'trace';
  $('#panelTones').hidden = tab !== 'tones';
  if (tab === 'trace') drawGuideLetter();
}

function bindEvents() {
  $$('.tab-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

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
