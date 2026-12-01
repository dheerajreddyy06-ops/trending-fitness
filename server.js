import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.resolve(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

const BLOCKED_EXTENSIONS = new Set([
  '.map',
  '.bak',
  '.old',
  '.tmp',
  '.sql',
  '.zip',
  '.log',
  '.env',
  '.pem',
  '.key',
  '.php',
  '.yml',
  '.yaml',
  '.ini'
]);

const EXTRA_CONNECT_ORIGINS = (process.env.CSP_CONNECT_ORIGINS || '')
  .split(/\s+/)
  .map((s) => s.trim())
  .filter((s) => /^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(s));

const CONNECT_SRC = ["'self'", ...EXTRA_CONNECT_ORIGINS].join(' ');

function buildSecurityHeaders(req) {
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data:",
      `connect-src ${CONNECT_SRC}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'"
    ].join('; ')
  };

  const trustsForwardedProto = process.env.TRUST_PROXY === 'true' && req.headers['x-forwarded-proto'] === 'https';
  if (req.socket?.encrypted || process.env.FORCE_HSTS === 'true' || trustsForwardedProto) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }

  return headers;
}

function sendError(req, res, statusCode, message) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    ...buildSecurityHeaders(req)
  });
  res.end(message);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendError(req, res, 405, 'Method Not Allowed');
  }

  let pathname;
  try {
    const rawUrl = (req.url || '/').split('?')[0];
    pathname = decodeURIComponent(rawUrl);
  } catch {
    return sendError(req, res, 400, 'Bad Request');
  }

  // Block hidden dotfiles (.env, .git, .htaccess, etc.) and null bytes
  if (pathname.includes('\0') || pathname.split('/').some((seg) => seg.startsWith('.'))) {
    return sendError(req, res, 404, 'Not Found');
  }

  const normalizedRel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  let filePath = path.resolve(PUBLIC_DIR, normalizedRel);

  // Prevent path traversal outside built dist/
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return sendError(req, res, 403, 'Forbidden');
  }

  const ext = path.extname(filePath).toLowerCase();
  if (BLOCKED_EXTENSIONS.has(ext)) {
    return sendError(req, res, 404, 'Not Found');
  }

  fs.stat(filePath, (statErr, stats) => {
    if (!statErr && stats.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (statErr || !stats.isFile()) {
      if (!ext) {
        filePath = path.join(PUBLIC_DIR, 'index.html');
      } else {
        return sendError(req, res, 404, 'Not Found');
      }
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        const code = readErr.code === 'ENOENT' ? 404 : 500;
        return sendError(req, res, code, code === 404 ? 'Not Found' : 'Internal Server Error');
      }

      const finalExt = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[finalExt] || 'application/octet-stream';
      const isHashedAsset = normalizedRel.startsWith('assets/') && finalExt !== '.html';

      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': isHashedAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
        ...buildSecurityHeaders(req)
      });

      if (req.method === 'HEAD') {
        res.end();
      } else {
        res.end(content);
      }
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Trending Fitness production server listening on http://${HOST}:${PORT}`);
});
