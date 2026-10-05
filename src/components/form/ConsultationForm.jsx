import { TextField, SelectField, TextArea } from './Field.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import useForm from '../../hooks/useForm.js';
import { submitForm } from '../../utils/submitForm.js';
import { isRequired, isValidEmail, isValidPhone, isNotPastDate, todayISO } from '../../utils/validation.js';
import { serviceOptions } from '../../data/services.js';
import { business } from '../../data/business.js';

const TIME_OPTIONS = ['Morning (8am–12pm)', 'Afternoon (12pm–4pm)', 'Evening (4pm–8pm)', 'Flexible'];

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
  service: [{ test: isRequired, message: 'Please choose a service.' }],
  preferredDate: [
    { test: isRequired, message: 'Please choose a preferred date.' },
    { test: isNotPastDate, message: 'Please choose today or a future date.' },
  ],
  preferredTime: [{ test: isRequired, message: 'Please choose a preferred time.' }],
};

const initial = {
  name: '', email: '', phone: '', service: '', preferredDate: '',
  preferredTime: '', message: '', company: '',
};

export default function ConsultationForm() {
  const { values, errors, status, setField, onBlur, handleSubmit } = useForm(
    initial,
    rules,
    (v) => submitForm('consultation', v)
  );

  if (status.state === 'success') {
    return <SuccessPanel message={status.message} />;
  }

  return (
    <form className="card-form" onSubmit={handleSubmit} noValidate aria-label="Request a consultation">
      {/* Honeypot — hidden from humans, catches bots */}
      <input
        className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true"
        name="company" value={values.company} onChange={setField('company')}
      />

      <div className="form-row">
        <TextField id="name" label="Your Name" required value={values.name} onChange={setField('name')} onBlur={onBlur('name')} error={errors.name} autoComplete="name" />
        <TextField id="phone" label="Phone" type="tel" required value={values.phone} onChange={setField('phone')} onBlur={onBlur('phone')} error={errors.phone} autoComplete="tel" />
      </div>
      <TextField id="email" label="Email" type="email" required value={values.email} onChange={setField('email')} onBlur={onBlur('email')} error={errors.email} autoComplete="email" />
      <SelectField id="service" label="Service of Interest" required value={values.service} onChange={setField('service')} onBlur={onBlur('service')} error={errors.service} placeholder="Select a service" options={[...serviceOptions, 'Not sure yet']} />
      <div className="form-row">
        <TextField id="preferredDate" label="Preferred Date" type="date" required value={values.preferredDate} onChange={setField('preferredDate')} onBlur={onBlur('preferredDate')} error={errors.preferredDate} min={todayISO()} />
        <SelectField id="preferredTime" label="Preferred Time" required value={values.preferredTime} onChange={setField('preferredTime')} onBlur={onBlur('preferredTime')} error={errors.preferredTime} placeholder="Select a time" options={TIME_OPTIONS} />
      </div>
      <TextArea id="message" label="Tell us what’s happening at home" value={values.message} onChange={setField('message')} onBlur={onBlur('message')} error={errors.message} placeholder="A few words about your loved one’s needs (optional)." />

      {status.state === 'error' && (
        <div className="form-status error" role="alert">{status.message}</div>
      )}

      <Button type="submit" variant="gold" className="mt-cta" disabled={status.state === 'submitting'} style={{ width: '100%', justifyContent: 'center' }}>
        {status.state === 'submitting' ? <><span className="spinner" /> Sending…</> : 'Request a Free Consultation'}
      </Button>
      <p className="lead" style={{ fontSize: '12.5px', marginTop: '14px', textAlign: 'center' }}>
        Or call us directly at <a href={business.phoneHref}><strong>{business.phone}</strong></a>. {business.paymentAcceptedText}.
      </p>
    </form>
  );
}

function SuccessPanel({ message }) {
  return (
    <div className="success-state" role="status">
      <div className="ok"><Icon name="check" size={34} /></div>
      <h3>Thank you — your request is in.</h3>
      <p className="lead">{message || 'We will call you back shortly to arrange your free consultation.'}</p>
      <Button href={business.phoneHref} variant="outline" className="mt-cta">Call {business.phone}</Button>
    </div>
  );
}
