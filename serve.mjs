import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 5184);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg',
};

http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
  let fp = path.resolve(root, clean || 'index.html');
  if (!fp.startsWith(root)) { res.writeHead(403).end('Forbidden'); return; }
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  if (!fs.existsSync(fp)) { res.writeHead(404).end('Not Found'); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`Chu Cai Tieng Viet at http://127.0.0.1:${PORT}/`));
