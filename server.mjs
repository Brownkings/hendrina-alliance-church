import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4'
};

const ASSET_EXTENSIONS = new Set([
  '.js',
  '.css',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.ico',
  '.pdf',
  '.woff',
  '.woff2',
  '.map'
]);

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function sendJson(res, statusCode, payload, method = 'GET') {
  const body = JSON.stringify(payload);
  setSecurityHeaders(res);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(method === 'HEAD' ? undefined : body);
}

function getCacheControl(urlPath, filePath) {
  if (filePath === INDEX_HTML) {
    return 'no-cache';
  }
  if (urlPath.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (urlPath.startsWith('/images/') || urlPath.startsWith('/downloads/')) {
    return 'public, max-age=86400';
  }
  return 'public, max-age=3600';
}

function serveFile(res, filePath, urlPath, method = 'GET', statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendJson(res, 404, { error: 'Not found' }, method);
      return;
    }

    setSecurityHeaders(res);
    res.writeHead(statusCode, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': getCacheControl(urlPath, filePath)
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'Internal server error' }, method);
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const method = (req.method || 'GET').toUpperCase();
  let urlPath = '/';
  try {
    const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    urlPath = decodeURIComponent(parsedUrl.pathname);
  } catch {
    sendJson(res, 400, { error: 'Bad request' }, method);
    return;
  }

  // Keep-alive health check endpoint
  if ((method === 'GET' || method === 'HEAD') && (urlPath === '/health' || urlPath === '/api/health')) {
    sendJson(
      res,
      200,
      {
        status: 'ok',
        service: 'hendrina-alliance-church',
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString()
      },
      method
    );
    return;
  }

  // Reserved /api/* namespace for future member & admin endpoints
  if (urlPath === '/api' || urlPath.startsWith('/api/')) {
    sendJson(res, 404, { error: 'Not found' }, method);
    return;
  }

  if (method !== 'GET' && method !== 'HEAD') {
    sendJson(res, 405, { error: 'Method not allowed' }, method);
    return;
  }

  // Resolve and guard static file path against path traversal
  const relativePath = urlPath.replace(/^\/+/, '');
  const candidatePath = path.resolve(DIST_DIR, relativePath);
  const isInsideDist = candidatePath === DIST_DIR || candidatePath.startsWith(DIST_DIR + path.sep);

  if (isInsideDist && relativePath !== '' && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    serveFile(res, candidatePath, urlPath, method);
    return;
  }

  // Return 404 for missing static assets instead of serving index.html
  const ext = path.extname(urlPath).toLowerCase();
  if (ASSET_EXTENSIONS.has(ext)) {
    sendJson(res, 404, { error: 'Asset not found' }, method);
    return;
  }

  // SPA fallback for client routes (e.g., /, /about, /sermons, /admin)
  if (!fs.existsSync(INDEX_HTML)) {
    sendJson(res, 503, { error: 'Build output missing. Run npm run build first.' }, method);
    return;
  }

  serveFile(res, INDEX_HTML, '/index.html', method, 200);
});

server.listen(PORT, HOST, () => {
  console.log(`Hendrina Alliance Church server listening on http://${HOST}:${PORT}`);
});
