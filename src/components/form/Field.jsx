// Accessible form field primitives: text/email/tel/date input, select, textarea.
// Each shows an inline error and wires aria attributes for screen readers.

function Wrap({ id, label, required, error, children }) {
  const errId = `${id}-error`;
  return (
    <div className={error ? 'field-error' : undefined}>
      <label htmlFor={id}>
        {label} {required && <span className="req" aria-hidden="true">*</span>}
      </label>
      {children(errId)}
      {error && <p className="err-msg" id={errId} role="alert">{error}</p>}
    </div>
  );
}

export function TextField({ id, label, required, error, type = 'text', value, onChange, onBlur, ...rest }) {
  return (
    <Wrap id={id} label={label} required={required} error={error}>
      {(errId) => (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errId : undefined}
          {...rest}
        />
      )}
    </Wrap>
  );
}

export function SelectField({ id, label, required, error, value, onChange, onBlur, options, placeholder }) {
  return (
    <Wrap id={id} label={label} required={required} error={error}>
      {(errId) => (
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errId : undefined}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => {
            const val = typeof opt === 'string' ? opt : opt.value;
            const text = typeof opt === 'string' ? opt : opt.label;
            return <option key={val} value={val}>{text}</option>;
          })}
        </select>
      )}
    </Wrap>
  );
}

export function TextArea({ id, label, required, error, value, onChange, onBlur, ...rest }) {
  return (
    <Wrap id={id} label={label} required={required} error={error}>
      {(errId) => (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errId : undefined}
          {...rest}
        />
      )}
    </Wrap>
  );
}
