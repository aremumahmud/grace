import { getConfig, sendNotificationEmail, upsertContact } from '../../lib/brevo.js';
import { isValidEmail, isValidPhone, isNonEmpty, sanitize } from '../../lib/validate.js';
import { readJsonBody, isSpam, requirePost, ok, fail } from '../../lib/http.js';

export default async function handler(req, res) {
  if (!requirePost(req, res)) return;

  let data;
  try {
    data = await readJsonBody(req);
  } catch {
    return fail(res, 400, 'Invalid request format.');
  }

  // Silently accept bots (honeypot) without sending anything.
  if (isSpam(data)) return ok(res, 'Your message has been sent successfully.');

  const name = sanitize(data.name, 120);
  const email = sanitize(data.email, 254);
  const phone = sanitize(data.phone, 40);
  const subject = sanitize(data.subject, 160);
  const message = sanitize(data.message, 5000);

  if (!isNonEmpty(name, 120)) return fail(res, 400, 'Please provide your name.');
  if (!isValidEmail(email)) return fail(res, 400, 'Please provide a valid email address.');
  if (!isValidPhone(phone)) return fail(res, 400, 'Please provide a valid phone number.');
  if (!isNonEmpty(subject, 160)) return fail(res, 400, 'Please provide a subject.');
  if (!isNonEmpty(message, 5000)) return fail(res, 400, 'Please provide a message.');

  const { missing } = getConfig();
  if (missing.length) {
    console.error(`[contact] Missing environment variables: ${missing.join(', ')}`);
    return fail(res, 500, 'The form is temporarily unavailable. Please call us instead.');
  }

  const htmlContent = `
    <h2>New Contact Message — Grace &amp; Valor Senior Care</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Message:</strong></p>
    <p>${message.replace(/\n/g, '<br>')}</p>
  `;

  try {
    await sendNotificationEmail({
      subject: `Contact form: ${subject}`,
      htmlContent,
      replyTo: email,
      replyName: name,
    });
    await upsertContact({ email, attributes: { FIRSTNAME: name, SMS: phone, SOURCE: 'Contact Form' } });
    return ok(res, 'Thank you — your message has been sent. We will be in touch shortly.');
  } catch (err) {
    if (err.code === 'RATE_LIMIT') {
      console.error('[contact] Brevo rate limit hit');
      return fail(res, 429, 'We are receiving a lot of messages right now. Please try again shortly.');
    }
    console.error('[contact] Submission failed:', err.message);
    return fail(res, 502, 'Unable to submit your message right now. Please try again or call us.');
  }
}
