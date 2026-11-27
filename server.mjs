import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const GLOBAL_INSECURE = process.env.ALLOW_INSECURE_TLS === '1';

function fetchRemote(targetUrl, insecure = false, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(targetUrl);
    } catch {
      return reject(new Error('URL inválida'));
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return reject(new Error('Solo se permiten protocolos http o https'));
    }

    const client = parsed.protocol === 'https:' ? https : http;
    const req = client.request(
      parsed,
      {
        method: 'GET',
        timeout: 15000,
        rejectUnauthorized: !(insecure || GLOBAL_INSECURE),
        headers: {
          'Accept': 'application/json, application/yaml, text/yaml, text/plain, */*',
          'User-Agent': 'Spec2PDF-Local-Proxy/1.0'
        }
      },
      (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
          const nextUrl = new URL(res.headers.location, targetUrl).toString();
          res.resume();
          return resolve(fetchRemote(nextUrl, insecure, redirectsLeft - 1));
        }

        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            status: res.statusCode || 200,
            contentType: res.headers['content-type'] || 'application/json; charset=utf-8',
            body: Buffer.concat(chunks)
          });
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Tiempo de espera agotado (15s)'));
    });
    req.on('error', reject);
    req.end();
  });
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);

  // CORS preflight for local usage
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  // Local Proxy Endpoint: GET /api/proxy?url=<encoded>&insecure=1
  if (reqUrl.pathname === '/api/proxy' && req.method === 'GET') {
    const target = reqUrl.searchParams.get('url');
    const insecure = reqUrl.searchParams.get('insecure') === '1';

    if (!target) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
      return res.end('Falta el parámetro ?url=');
    }

    try {
      const upstream = await fetchRemote(target, insecure);
      res.writeHead(upstream.status, {
        'Content-Type': upstream.contentType,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store'
      });
      return res.end(upstream.body);
    } catch (err) {
      res.writeHead(502, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Access-Control-Allow-Origin': '*'
      });
      return res.end(`Error del proxy al consultar ${target}: ${err.message}`);
    }
  }

  // Serve SPA index.html
  if (reqUrl.pathname === '/' || reqUrl.pathname === '/index.html') {
    const filePath = path.join(__dirname, 'index.html');
    const html = fs.readFileSync(filePath, 'utf-8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(html);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Spec2PDF Studio listo en: http://localhost:${PORT}`);
  console.log(`Proxy local activo en:    http://localhost:${PORT}/api/proxy?url=<tu_swagger_url>`);
});
