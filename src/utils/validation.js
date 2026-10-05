// Shared validation helpers used by client-side forms.
// The server re-implements equivalent checks independently (never trust the client).

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value) {
  return EMAIL_RE.test(String(value || '').trim());
}

// Accepts US + international formats. Normalizes digits, allows a leading +.
export function isValidPhone(value) {
  const raw = String(value || '').trim();
  if (!raw) return false;
  // Allowed characters only: digits, spaces, +, -, (, ), .
  if (!/^[+\d\s().-]+$/.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  // 7–15 digits covers national + E.164 international ranges.
  return digits.length >= 7 && digits.length <= 15;
}

export function isNotPastDate(value) {
  if (!value) return false;
  const picked = new Date(`${value}T00:00:00`);
  if (Number.isNaN(picked.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return picked.getTime() >= today.getTime();
}

export function isRequired(value) {
  return String(value || '').trim().length > 0;
}

export function todayISO() {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

// Generic validator runner. `rules` maps field -> array of {test, message}.
export function runValidation(values, rules) {
  const errors = {};
  for (const [field, checks] of Object.entries(rules)) {
    for (const { test, message } of checks) {
      if (!test(values[field], values)) {
        errors[field] = message;
        break;
      }
    }
  }
  return errors;
}
