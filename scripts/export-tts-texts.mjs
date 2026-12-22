import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VI_ALPHABET, TONE_FAMILIES, DIGRAPHS, SIMPLE_RHYMES } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', '.tmp-audio');
fs.mkdirSync(outDir, { recursive: true });

const items = [
  ...VI_ALPHABET.map((l) => ({ key: `let-${l.key}`, text: `Chữ ${l.name}. ${l.word}.` })),
  ...TONE_FAMILIES.flatMap((f) => f.items.map((it) => ({ key: it.key, text: it.tts }))),
  ...DIGRAPHS.map((d) => ({ key: d.key, text: d.tts })),
  ...SIMPLE_RHYMES.map((r) => ({ key: r.key, text: r.tts })),
  { key: 'praise-ok', text: 'Giỏi lắm! Bé làm đúng rồi!' },
  { key: 'praise-try', text: 'Chưa đúng rồi, bé thử lại nhé!' },
];

const outPath = path.join(outDir, 'tts-texts.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf-8');
console.log(`Exported ${items.length} Vietnamese alphabet + MOET 2018 phonics TTS texts -> ${outPath}`);
