import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./dist', import.meta.url));
const base = '/repositorio';
const port = Number(process.env.GARGEL_PREVIEW_PORT || 4177);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    if (url.pathname === base) {
      response.writeHead(302, { Location: base + '/' }).end();
      return;
    }
    const route = url.pathname.startsWith(base + '/') ? url.pathname.slice(base.length) : url.pathname;
    let file = resolve(root, '.' + decodeURIComponent(route));
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(403).end();
      return;
    }
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        response.writeHead(302, { Location: url.pathname + '/' + url.search }).end();
        return;
      }
      file = resolve(file, 'index.html');
    }
    const info = await stat(file);
    if (!info.isFile()) {
      response.writeHead(404).end('Página não encontrada.');
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Content-Length': info.size
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).pipe(response);
  } catch {
    response.writeHead(404).end('Página não encontrada.');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`Prévia http://127.0.0.1:${port}/ e teste em http://127.0.0.1:${port}${base}/`);
});
