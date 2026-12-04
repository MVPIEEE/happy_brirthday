import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] || '.');
const port = Number(process.argv[3] || process.env.PORT || 5173);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.glsl': 'text/plain; charset=utf-8',
  '.svg':'image/svg+xml', '.mp3':'audio/mpeg', '.woff2':'font/woff2', '.txt':'text/plain; charset=utf-8', '.webp': 'image/webp', '.json':'application/json; charset=utf-8',
};

createServer(async (request, response) => {
  try {
    let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path === '/') path = '/index.html';
    if (path.startsWith('/assets/') && !process.argv[2]) path = '/public' + path;
    const file = resolve(root, '.' + path);
    if (!file.startsWith(root + sep) || !types[extname(file)]) {
      response.writeHead(404).end('Not found');
      return;
    }
    const contents = await readFile(file);
    response.writeHead(200,{ 'Content-Type': types[extname(file)], 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(port,'127.0.0.1',() => console.log('http://127.0.0.1:' + port));
