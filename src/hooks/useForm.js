import { useState } from 'react';
import { runValidation } from '../utils/validation.js';

/**
 * Lightweight form state manager with field-level validation on blur and submit.
 *
 * @param {object} initial      initial field values
 * @param {object} rules        field -> [{ test, message }]
 * @param {function} onSubmit   async (values) => { success, message }
 */
export default function useForm(initial, rules, onSubmit) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' }); // idle | submitting | success | error

  const setField = (name) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      const fieldErrors = runValidation({ ...values, [name]: value }, { [name]: rules[name] || [] });
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const onBlur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    const fieldErrors = runValidation(values, { [name]: rules[name] || [] });
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allErrors = runValidation(values, rules);
    setErrors(allErrors);
    setTouched(Object.keys(rules).reduce((acc, k) => ({ ...acc, [k]: true }), {}));

    if (Object.keys(allErrors).length > 0) {
      setStatus({ state: 'error', message: 'Please correct the highlighted fields and try again.' });
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    const result = await onSubmit(values);
    if (result.success) {
      setStatus({ state: 'success', message: result.message });
      reset();
    } else {
      setStatus({ state: 'error', message: result.message });
    }
  };

  return { values, errors, status, setField, onBlur, handleSubmit, reset, setStatus };
}
