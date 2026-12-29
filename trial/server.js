import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { Readable } from 'node:stream';
import session from './api/session.js';

const port = Number(process.env.PORT || 3000);
const renderUrl = process.env.RENDER === 'true' ? new URL(process.env.RENDER_EXTERNAL_URL) : null;
const host = renderUrl ? '0.0.0.0' : '127.0.0.1';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };
const assets = new Map([
  ['/', 'index.html'],
  ...['index.html', 'app.js', 'data.js', 'views.js', 'icons.js', 'styles.css', 'event-pavilion.webp']
    .map((file) => [`/${file}`, file]),
]);

export const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    if (url.pathname === '/api/session') {
      const body = ['GET', 'HEAD'].includes(request.method) ? undefined : Readable.toWeb(request);
      const sessionUrl = renderUrl ? new URL('/api/session', renderUrl) : url;
      const result = await session.fetch(new Request(sessionUrl, {
        method: request.method, headers: request.headers, body, duplex: 'half',
      }));
      response.writeHead(result.status, Object.fromEntries(result.headers));
      response.end(await result.text());
      return;
    }

    const file = assets.get(url.pathname);
    if (!file || !['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(404).end('Not found');
      return;
    }
    const contents = await readFile(new URL(`./public/${file}`, import.meta.url));
    response.writeHead(200, { 'Content-Type': types[extname(file)] + (file.endsWith('.webp') ? '' : '; charset=utf-8') });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch {
    response.writeHead(500).end('Something went wrong');
  }
}).listen(port, host, () => console.log(`Point Five trial is running at ${renderUrl?.origin || `http://${host}:${port}`}`));
