// Server-side Brevo integration. The API key lives only in server env vars
// and is never returned to the client.

const BREVO_SMTP_URL = 'https://api.brevo.com/v3/smtp/email';
const BREVO_CONTACTS_URL = 'https://api.brevo.com/v3/contacts';

export function getConfig() {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const senderName = process.env.BREVO_SENDER_NAME || 'Grace & Valor Senior Care';
  const recipientEmail = process.env.BREVO_RECIPIENT_EMAIL;
  const listId = process.env.BREVO_LIST_ID ? Number(process.env.BREVO_LIST_ID) : null;

  const missing = [];
  if (!apiKey) missing.push('BREVO_API_KEY');
  if (!senderEmail) missing.push('BREVO_SENDER_EMAIL');
  if (!recipientEmail) missing.push('BREVO_RECIPIENT_EMAIL');

  return { apiKey, senderEmail, senderName, recipientEmail, listId, missing };
}

async function brevoFetch(url, apiKey, body) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return res;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Send a transactional notification email to the business inbox.
 * `reply` (visitor's email) is set as replyTo so the team can reply directly.
 */
export async function sendNotificationEmail({ subject, htmlContent, replyTo, replyName, attachment }) {
  const { apiKey, senderEmail, senderName, recipientEmail } = getConfig();

  const payload = {
    sender: { email: senderEmail, name: senderName },
    to: [{ email: recipientEmail }],
    subject,
    htmlContent,
  };
  if (replyTo) payload.replyTo = { email: replyTo, name: replyName || replyTo };
  if (attachment) payload.attachment = [attachment];

  const res = await brevoFetch(BREVO_SMTP_URL, apiKey, payload);

  if (res.status === 429) {
    const err = new Error('rate_limited');
    err.code = 'RATE_LIMIT';
    throw err;
  }
  if (!res.ok) {
    let detail = '';
    try { detail = JSON.stringify(await res.json()); } catch { /* ignore */ }
    const err = new Error(`Brevo email failed: ${res.status} ${detail}`);
    err.code = 'BREVO_ERROR';
    throw err;
  }
  return true;
}

/**
 * Upsert the visitor into a Brevo contact list (best-effort).
 * Failures here never block the notification email.
 */
export async function upsertContact({ email, attributes }) {
  const { apiKey, listId } = getConfig();
  if (!listId) return false; // contact list is optional

  try {
    const res = await brevoFetch(BREVO_CONTACTS_URL, apiKey, {
      email,
      attributes,
      listIds: [listId],
      updateEnabled: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}
