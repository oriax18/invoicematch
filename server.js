'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const calculator = require('./lib/calculator');

const publicDir = path.join(__dirname, 'public');
const publicFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']]
]);
const maxBodyBytes = 16 * 1024;

function send(res, status, body, type) {
  res.writeHead(status, {
    'Content-Type': type || 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  });
  res.end(type ? body : JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      size += Buffer.byteLength(chunk);
      if (size > maxBodyBytes) {
        reject(new Error('Request body is too large'));
        req.destroy();
        return;
      }
      body += chunk;
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(new Error('Request body must be valid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/api/catalog') {
    return send(res, 200, { products: calculator.catalog });
  }
  if (req.method === 'POST' && url.pathname === '/api/preview') {
    try {
      const input = await readJson(req);
      const totals = calculator.computeTotals(input.items, input.coupon);
      return send(res, 200, { totals });
    } catch (error) {
      if (!res.headersSent && !res.destroyed) return send(res, 400, { error: error.message });
      return;
    }
  }
  if (req.method === 'GET' && publicFiles.has(url.pathname)) {
    const [filename, contentType] = publicFiles.get(url.pathname);
    return fs.readFile(path.join(publicDir, filename), (error, contents) => {
      if (error) return send(res, 500, 'Unable to read demo asset', 'text/plain; charset=utf-8');
      return send(res, 200, contents, contentType);
    });
  }
  return send(res, 404, { error: 'Not found' });
});

const requestedPort = Number(process.env.PORT || 3000);
if (!Number.isInteger(requestedPort) || requestedPort < 1 || requestedPort > 65535) {
  throw new Error('PORT must be an integer from 1 to 65535');
}
if (require.main === module) {
  server.listen(requestedPort, '127.0.0.1', () => {
    console.log('InvoiceMatch running at http://127.0.0.1:' + requestedPort);
  });
}
module.exports = server;
