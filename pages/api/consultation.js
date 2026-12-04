import { getConfig, sendNotificationEmail, upsertContact } from '../../lib/brevo.js';
import { isValidEmail, isValidPhone, isNonEmpty, isNotPastDate, sanitize } from '../../lib/validate.js';
import { readJsonBody, isSpam, requirePost, ok, fail } from '../../lib/http.js';

export default async function handler(req, res) {
  if (!requirePost(req, res)) return;

  let data;
  try {
    data = await readJsonBody(req);
  } catch {
    return fail(res, 400, 'Invalid request format.');
  }

  if (isSpam(data)) return ok(res, 'Your request has been received.');

  const name = sanitize(data.name, 120);
  const email = sanitize(data.email, 254);
  const phone = sanitize(data.phone, 40);
  const service = sanitize(data.service, 120);
  const preferredDate = sanitize(data.preferredDate, 20);
  const preferredTime = sanitize(data.preferredTime, 60);
  const message = sanitize(data.message, 5000);

  if (!isNonEmpty(name, 120)) return fail(res, 400, 'Please provide your name.');
  if (!isValidEmail(email)) return fail(res, 400, 'Please provide a valid email address.');
  if (!isValidPhone(phone)) return fail(res, 400, 'Please provide a valid phone number.');
  if (!isNonEmpty(service, 120)) return fail(res, 400, 'Please choose a service.');
  if (!isNotPastDate(preferredDate)) return fail(res, 400, 'Please choose today or a future date.');
  if (!isNonEmpty(preferredTime, 60)) return fail(res, 400, 'Please choose a preferred time.');

  const { missing } = getConfig();
  if (missing.length) {
    console.error(`[consultation] Missing environment variables: ${missing.join(', ')}`);
    return fail(res, 500, 'The form is temporarily unavailable. Please call us instead.');
  }

  const htmlContent = `
    <h2>New Consultation Request — Grace &amp; Valor Senior Care</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Service of interest:</strong> ${service}</p>
    <p><strong>Preferred date:</strong> ${preferredDate}</p>
    <p><strong>Preferred time:</strong> ${preferredTime}</p>
    <p><strong>Message:</strong></p>
    <p>${message ? message.replace(/\n/g, '<br>') : '—'}</p>
  `;

  try {
    await sendNotificationEmail({
      subject: `Consultation request from ${name} (${service})`,
      htmlContent,
      replyTo: email,
      replyName: name,
    });
    await upsertContact({
      email,
      attributes: { FIRSTNAME: name, SMS: phone, SOURCE: 'Consultation Request', SERVICE: service },
    });
    return ok(res, 'Thank you — your request is in. We will call you back shortly to arrange your free consultation.');
  } catch (err) {
    if (err.code === 'RATE_LIMIT') {
      console.error('[consultation] Brevo rate limit hit');
      return fail(res, 429, 'We are receiving a lot of requests right now. Please try again shortly or call us.');
    }
    console.error('[consultation] Submission failed:', err.message);
    return fail(res, 502, 'Unable to submit your request right now. Please try again or call us.');
  }
}
