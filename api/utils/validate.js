// Server-side validation + sanitization. Never trusts the client.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Built via RegExp constructor to avoid embedding literal control characters in source.
const CONTROL_CHARS = new RegExp('[\\u0000-\\u001F\\u007F]', 'g');

export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_RE.test(value.trim()) && value.length <= 254;
}

export function isValidPhone(value) {
  if (typeof value !== 'string') return false;
  const raw = value.trim();
  if (!raw || !/^[+\d\s().-]+$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isNonEmpty(value, max = 5000) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= max;
}

export function isNotPastDate(value) {
  if (typeof value !== 'string' || !value) return false;
  const picked = new Date(`${value}T00:00:00`);
  if (Number.isNaN(picked.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return picked.getTime() >= today.getTime();
}

// Strip control characters, neutralise angle brackets (so text can't inject
// markup into HTML email bodies) and clamp length.
export function sanitize(value, max = 5000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL_CHARS, '')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim()
    .slice(0, max);
}
