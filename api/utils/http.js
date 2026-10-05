// Shared helpers for the serverless handlers.

export function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export function ok(res, message) {
  json(res, 200, { success: true, message });
}

export function fail(res, status, message) {
  json(res, status, { success: false, message });
}

// Parses the JSON body whether Vercel pre-parsed it (req.body) or not.
export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.length) {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return await new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; if (raw.length > 8 * 1024 * 1024) req.destroy(); });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
    req.on('error', () => resolve({}));
  });
}

// Honeypot anti-spam: if the hidden `company` field is filled, it's a bot.
// Return a fake success so the bot doesn't learn it was caught.
export function isSpam(data) {
  return typeof data.company === 'string' && data.company.trim().length > 0;
}

// Guard: only allow POST.
export function requirePost(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    fail(res, 405, 'Method not allowed.');
    return false;
  }
  return true;
}
