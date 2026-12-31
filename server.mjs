import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Server-only Supabase Admin client (NEVER expose SUPABASE_SECRET_KEY with a VITE_ prefix)
const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_SECRET_KEY = (
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  ''
).trim();

const supabaseAdmin =
  SUPABASE_URL && SUPABASE_SECRET_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      })
    : null;

const VALID_ROLES = new Set([
  'super_admin',
  'pastor_editor',
  'media_manager',
  'ministry_leader'
]);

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

function readJsonBody(req, maxBytes = 65536) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', chunk => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('Request body too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON body'), { statusCode: 400 }));
      }
    });
    req.on('error', reject);
  });
}

async function verifyCaller(req, allowedRoles) {
  if (!supabaseAdmin) {
    return {
      ok: false,
      statusCode: 503,
      error: 'Server-side Auth API is not configured. Set SUPABASE_SECRET_KEY on Render.'
    };
  }

  const authHeader = String(req.headers.authorization || '');
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const token = match ? match[1].trim() : '';
  if (!token) {
    return { ok: false, statusCode: 401, error: 'Missing Authorization bearer token.' };
  }

  const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
  if (userErr || !userData?.user) {
    return { ok: false, statusCode: 401, error: 'Invalid or expired session token.' };
  }

  const { data: profile, error: profErr } = await supabaseAdmin
    .from('admin_profiles')
    .select('id, email, name, role, title, avatar, status')
    .eq('auth_user_id', userData.user.id)
    .maybeSingle();

  if (profErr || !profile || profile.status !== 'active') {
    return { ok: false, statusCode: 403, error: 'Active admin profile required.' };
  }

  if (allowedRoles && !allowedRoles.includes(profile.role)) {
    return { ok: false, statusCode: 403, error: 'Insufficient permissions for this action.' };
  }

  return { ok: true, authUser: userData.user, profile };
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

async function handleApiRoute(req, res, urlPath, method) {
  // Keep-alive health check endpoint
  if ((method === 'GET' || method === 'HEAD') && urlPath === '/api/health') {
    sendJson(
      res,
      200,
      {
        status: 'ok',
        service: 'hendrina-alliance-church',
        authApiConfigured: Boolean(supabaseAdmin),
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString()
      },
      method
    );
    return;
  }

  // GET /api/admin/status
  if (method === 'GET' && urlPath === '/api/admin/status') {
    if (!supabaseAdmin) {
      const hasToken = /^Bearer\s+.+$/i.test(String(req.headers.authorization || ''));
      if (!hasToken) {
        sendJson(res, 401, { error: 'Missing Authorization bearer token.' }, method);
        return;
      }
      sendJson(res, 200, { authApiConfigured: false }, method);
      return;
    }
    const auth = await verifyCaller(req, [
      'super_admin',
      'pastor_editor',
      'media_manager',
      'ministry_leader'
    ]);
    if (!auth.ok) {
      sendJson(res, auth.statusCode, { error: auth.error }, method);
      return;
    }
    sendJson(res, 200, { authApiConfigured: true, role: auth.profile.role }, method);
    return;
  }

  // POST /api/admin/users - Create real Supabase Auth user + linked admin_profiles row
  if (method === 'POST' && urlPath === '/api/admin/users') {
    const auth = await verifyCaller(req, ['super_admin']);
    if (!auth.ok) {
      sendJson(res, auth.statusCode, { error: auth.error }, method);
      return;
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      sendJson(res, err.statusCode || 400, { error: err.message }, method);
      return;
    }

    const name = String(body.name || '').trim();
    const cleanEmail = String(body.email || '').trim().toLowerCase();
    const role = String(body.role || '').trim();
    const title = String(body.title || 'Church Leader').trim() || 'Church Leader';
    const password = String(body.password || '');

    if (!name || !cleanEmail || !cleanEmail.includes('@')) {
      sendJson(res, 400, { error: 'Valid name and email address are required.' }, method);
      return;
    }
    if (!VALID_ROLES.has(role)) {
      sendJson(res, 400, { error: 'Invalid role selected.' }, method);
      return;
    }
    if (password.length < 8) {
      sendJson(res, 400, { error: 'Temporary password must be at least 8 characters.' }, method);
      return;
    }

    const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
      email: cleanEmail,
      password,
      email_confirm: true,
      user_metadata: { name, role, title }
    });

    if (createErr || !created?.user) {
      sendJson(
        res,
        400,
        { error: createErr?.message || 'Could not create Supabase Auth user.' },
        method
      );
      return;
    }

    const profileRow = {
      id: `usr-${Date.now()}`,
      auth_user_id: created.user.id,
      email: cleanEmail,
      name,
      role,
      title,
      avatar: '/images/tacsa-logo.png',
      status: 'active'
    };

    const { data: savedProfile, error: profErr } = await supabaseAdmin
      .from('admin_profiles')
      .upsert(profileRow, { onConflict: 'email' })
      .select('id, email, name, role, title, avatar, status, last_login')
      .single();

    if (profErr || !savedProfile) {
      // Roll back Auth user if profile insert fails
      await supabaseAdmin.auth.admin.deleteUser(created.user.id).catch(() => undefined);
      sendJson(
        res,
        500,
        { error: profErr?.message || 'Failed to save linked admin profile.' },
        method
      );
      return;
    }

    sendJson(
      res,
      201,
      {
        user: {
          id: savedProfile.id,
          name: savedProfile.name,
          email: savedProfile.email,
          role: savedProfile.role,
          title: savedProfile.title,
          avatar: savedProfile.avatar || '/images/tacsa-logo.png',
          status: savedProfile.status || 'active',
          lastLogin: savedProfile.last_login
            ? new Date(savedProfile.last_login).toLocaleString()
            : 'Never'
        }
      },
      method
    );
    return;
  }

  // DELETE /api/admin/users/:id - Delete Supabase Auth user + admin_profiles row
  if (method === 'DELETE' && urlPath.startsWith('/api/admin/users/')) {
    const auth = await verifyCaller(req, ['super_admin']);
    if (!auth.ok) {
      sendJson(res, auth.statusCode, { error: auth.error }, method);
      return;
    }

    const targetId = decodeURIComponent(urlPath.slice('/api/admin/users/'.length)).trim();
    if (!targetId) {
      sendJson(res, 400, { error: 'User ID is required.' }, method);
      return;
    }
    if (targetId === auth.profile.id) {
      sendJson(res, 400, { error: 'You cannot delete your own active account.' }, method);
      return;
    }

    const { data: target, error: findErr } = await supabaseAdmin
      .from('admin_profiles')
      .select('id, auth_user_id, email')
      .eq('id', targetId)
      .maybeSingle();

    if (findErr) {
      sendJson(res, 500, { error: findErr.message }, method);
      return;
    }
    if (!target) {
      sendJson(res, 404, { error: 'Admin profile not found.' }, method);
      return;
    }

    if (target.auth_user_id) {
      const { error: delAuthErr } = await supabaseAdmin.auth.admin.deleteUser(target.auth_user_id);
      if (delAuthErr && !/not found/i.test(delAuthErr.message)) {
        sendJson(res, 500, { error: delAuthErr.message }, method);
        return;
      }
    }

    const { error: delProfErr } = await supabaseAdmin
      .from('admin_profiles')
      .delete()
      .eq('id', targetId);

    if (delProfErr) {
      sendJson(res, 500, { error: delProfErr.message }, method);
      return;
    }

    sendJson(res, 200, { deleted: true, id: targetId }, method);
    return;
  }

  sendJson(res, 404, { error: 'Not found' }, method);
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
  if ((method === 'GET' || method === 'HEAD') && urlPath === '/health') {
    sendJson(
      res,
      200,
      {
        status: 'ok',
        service: 'hendrina-alliance-church',
        authApiConfigured: Boolean(supabaseAdmin),
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString()
      },
      method
    );
    return;
  }

  // Authenticated /api/* routes
  if (urlPath === '/api' || urlPath.startsWith('/api/')) {
    void handleApiRoute(req, res, urlPath, method).catch(err => {
      console.error('[API error]', err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'Internal server error' }, method);
      }
    });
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

  if (
    isInsideDist &&
    relativePath !== '' &&
    fs.existsSync(candidatePath) &&
    fs.statSync(candidatePath).isFile()
  ) {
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
  console.log(
    `Hendrina Alliance Church server listening on http://${HOST}:${PORT} (auth API: ${
      supabaseAdmin ? 'enabled' : 'not configured'
    })`
  );
});
