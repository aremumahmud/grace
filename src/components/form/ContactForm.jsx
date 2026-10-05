import { TextField, TextArea } from './Field.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import useForm from '../../hooks/useForm.js';
import { submitForm } from '../../utils/submitForm.js';
import { isRequired, isValidEmail, isValidPhone } from '../../utils/validation.js';
import { business } from '../../data/business.js';

const rules = {
  name: [{ test: isRequired, message: 'Please enter your name.' }],
  email: [
    { test: isRequired, message: 'Please enter your email address.' },
    { test: isValidEmail, message: 'Please enter a valid email address.' },
  ],
  phone: [
    { test: isRequired, message: 'Please enter your phone number.' },
    { test: isValidPhone, message: 'Please enter a valid phone number.' },
  ],
  subject: [{ test: isRequired, message: 'Please add a subject.' }],
  message: [{ test: isRequired, message: 'Please tell us how we can help.' }],
};

const initial = { name: '', email: '', phone: '', subject: '', message: '', company: '' };

export default function ContactForm() {
  const { values, errors, status, setField, onBlur, handleSubmit } = useForm(
    initial,
    rules,
    (v) => submitForm('contact', v)
  );

  if (status.state === 'success') {
    return (
      <div className="success-state" role="status">
        <div className="ok"><Icon name="check" size={34} /></div>
        <h3>Thank you — we will call you back shortly.</h3>
        <p className="lead">{status.message}</p>
        <Button href={business.phoneHref} variant="outline" className="mt-cta">Call {business.phone}</Button>
      </div>
    );
  }

  return (
    <form className="card-form" onSubmit={handleSubmit} noValidate aria-label="Contact us">
      <input className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={values.company} onChange={setField('company')} />

      <div className="form-row">
        <TextField id="name" label="Your Name" required value={values.name} onChange={setField('name')} onBlur={onBlur('name')} error={errors.name} autoComplete="name" />
        <TextField id="phone" label="Phone" type="tel" required value={values.phone} onChange={setField('phone')} onBlur={onBlur('phone')} error={errors.phone} autoComplete="tel" />
      </div>
      <TextField id="email" label="Email" type="email" required value={values.email} onChange={setField('email')} onBlur={onBlur('email')} error={errors.email} autoComplete="email" />
      <TextField id="subject" label="Subject" required value={values.subject} onChange={setField('subject')} onBlur={onBlur('subject')} error={errors.subject} />
      <TextArea id="message" label="How can we help?" required value={values.message} onChange={setField('message')} onBlur={onBlur('message')} error={errors.message} placeholder="Tell us what is happening at home." />

      {status.state === 'error' && <div className="form-status error" role="alert">{status.message}</div>}

      <Button type="submit" variant="gold" className="mt-cta" disabled={status.state === 'submitting'} style={{ width: '100%', justifyContent: 'center' }}>
        {status.state === 'submitting' ? <><span className="spinner" /> Sending…</> : 'Send Message'}
      </Button>
    </form>
  );
}
