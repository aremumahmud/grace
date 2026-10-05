import { TextField, SelectField, TextArea } from './Field.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import useForm from '../../hooks/useForm.js';
import { submitForm } from '../../utils/submitForm.js';
import { isRequired, isValidEmail, isValidPhone } from '../../utils/validation.js';
import { business } from '../../data/business.js';

const POSITIONS = [
  'Caregiver / Personal Care Aide',
  'Companion Caregiver',
  'Dementia Care Specialist',
  'Overnight / Live-in Caregiver',
  'Weekend Caregiver',
  'Not sure — open to roles',
];

const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4MB — safe for serverless JSON payloads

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
  position: [{ test: isRequired, message: 'Please choose a position.' }],
  message: [{ test: isRequired, message: 'Please tell us a little about yourself.' }],
};

const initial = { name: '', email: '', phone: '', position: '', message: '', company: '' };

export default function CareerForm() {
  const { values, errors, status, setField, onBlur, handleSubmit, setStatus } = useForm(
    initial,
    rules,
    async (v) => {
      // Read optional résumé into a base64 payload (serverless-safe, no disk).
      const fileInput = document.getElementById('resume');
      const file = fileInput?.files?.[0];
      let resume = null;
      if (file) {
        if (file.size > MAX_RESUME_BYTES) {
          return { success: false, message: 'Your résumé is larger than 4MB. Please attach a smaller file.' };
        }
        resume = await readFileAsBase64(file);
      }
      return submitForm('career', { ...v, resume });
    }
  );

  if (status.state === 'success') {
    return (
      <div className="success-state" role="status">
        <div className="ok"><Icon name="check" size={34} /></div>
        <h3>Thank you for applying.</h3>
        <p className="lead">{status.message}</p>
        <Button href={business.phoneHref} variant="outline" className="mt-cta">Call {business.phone}</Button>
      </div>
    );
  }

  return (
    <form className="card-form" onSubmit={handleSubmit} noValidate aria-label="Apply to join our team">
      <input className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={values.company} onChange={setField('company')} />

      <div className="form-row">
        <TextField id="name" label="Your Name" required value={values.name} onChange={setField('name')} onBlur={onBlur('name')} error={errors.name} autoComplete="name" />
        <TextField id="phone" label="Phone" type="tel" required value={values.phone} onChange={setField('phone')} onBlur={onBlur('phone')} error={errors.phone} autoComplete="tel" />
      </div>
      <TextField id="email" label="Email" type="email" required value={values.email} onChange={setField('email')} onBlur={onBlur('email')} error={errors.email} autoComplete="email" />
      <SelectField id="position" label="Position" required value={values.position} onChange={setField('position')} onBlur={onBlur('position')} error={errors.position} placeholder="Select a position" options={POSITIONS} />

      <label htmlFor="resume">Résumé (PDF or Word, optional)</label>
      <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" onChange={() => setStatus({ state: 'idle', message: '' })} />

      <TextArea id="message" label="Why does this work appeal to you?" required value={values.message} onChange={setField('message')} onBlur={onBlur('message')} error={errors.message} placeholder="A short note about your experience and why you want to care for seniors." />

      {status.state === 'error' && <div className="form-status error" role="alert">{status.message}</div>}

      <Button type="submit" variant="gold" className="mt-cta" disabled={status.state === 'submitting'} style={{ width: '100%', justifyContent: 'center' }}>
        {status.state === 'submitting' ? <><span className="spinner" /> Submitting…</> : 'Submit Application'}
      </Button>
    </form>
  );
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve({ filename: file.name, contentType: file.type || 'application/octet-stream', base64 });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
