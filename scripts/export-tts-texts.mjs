import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VI_ALPHABET } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', '.tmp-audio');
fs.mkdirSync(outDir, { recursive: true });

const items = VI_ALPHABET.map((l) => ({
  key: `let-${l.key}`,
  text: `Chữ ${l.name}. ${l.word}.`,
}));

const outPath = path.join(outDir, 'tts-texts.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf-8');
console.log(`Exported ${items.length} Vietnamese alphabet TTS texts -> ${outPath}`);
