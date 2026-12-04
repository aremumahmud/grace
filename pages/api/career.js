import { getConfig, sendNotificationEmail, upsertContact } from '../../lib/brevo.js';
import { isValidEmail, isValidPhone, isNonEmpty, sanitize } from '../../lib/validate.js';
import { readJsonBody, isSpam, requirePost, ok, fail } from '../../lib/http.js';

export const config = {
  api: { bodyParser: { sizeLimit: '6mb' } }, // allow a résumé attachment
};

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export default async function handler(req, res) {
  if (!requirePost(req, res)) return;

  let data;
  try {
    data = await readJsonBody(req);
  } catch {
    return fail(res, 400, 'Invalid request format.');
  }

  if (isSpam(data)) return ok(res, 'Your application has been received.');

  const name = sanitize(data.name, 120);
  const email = sanitize(data.email, 254);
  const phone = sanitize(data.phone, 40);
  const position = sanitize(data.position, 120);
  const message = sanitize(data.message, 5000);

  if (!isNonEmpty(name, 120)) return fail(res, 400, 'Please provide your name.');
  if (!isValidEmail(email)) return fail(res, 400, 'Please provide a valid email address.');
  if (!isValidPhone(phone)) return fail(res, 400, 'Please provide a valid phone number.');
  if (!isNonEmpty(position, 120)) return fail(res, 400, 'Please choose a position.');
  if (!isNonEmpty(message, 5000)) return fail(res, 400, 'Please tell us a little about yourself.');

  // Validate the optional résumé attachment.
  let attachment;
  if (data.resume && typeof data.resume === 'object') {
    const { filename, contentType, base64 } = data.resume;
    if (base64 && typeof base64 === 'string') {
      const approxBytes = Math.floor((base64.length * 3) / 4);
      if (approxBytes > MAX_RESUME_BYTES) {
        return fail(res, 400, 'Your résumé is larger than 4MB. Please attach a smaller file.');
      }
      if (contentType && !ALLOWED_TYPES.includes(contentType)) {
        return fail(res, 400, 'Please attach your résumé as a PDF or Word document.');
      }
      attachment = { name: sanitize(filename || 'resume', 180), content: base64 };
    }
  }

  const { missing } = getConfig();
  if (missing.length) {
    console.error(`[career] Missing environment variables: ${missing.join(', ')}`);
    return fail(res, 500, 'The form is temporarily unavailable. Please email us your résumé instead.');
  }

  const htmlContent = `
    <h2>New Career Application — Grace &amp; Valor Senior Care</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Position:</strong> ${position}</p>
    <p><strong>About the applicant:</strong></p>
    <p>${message.replace(/\n/g, '<br>')}</p>
    <p><em>${attachment ? 'Résumé attached.' : 'No résumé attached.'}</em></p>
  `;

  try {
    await sendNotificationEmail({
      subject: `Career application from ${name} (${position})`,
      htmlContent,
      replyTo: email,
      replyName: name,
      attachment,
    });
    await upsertContact({
      email,
      attributes: { FIRSTNAME: name, SMS: phone, SOURCE: 'Career Application', POSITION: position },
    });
    return ok(res, 'Thank you for applying. We will review your details and be in touch soon.');
  } catch (err) {
    if (err.code === 'RATE_LIMIT') {
      console.error('[career] Brevo rate limit hit');
      return fail(res, 429, 'We are receiving a lot of applications right now. Please try again shortly.');
    }
    console.error('[career] Submission failed:', err.message);
    return fail(res, 502, 'Unable to submit your application right now. Please try again or email us.');
  }
}
