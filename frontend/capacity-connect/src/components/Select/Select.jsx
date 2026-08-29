import './Select.css';

/**
 * Select
 *
 * Props:
 *  - id:         string (required for accessibility)
 *  - label:      string
 *  - options:    Array<{ value: string, label: string }>
 *  - helperText: string
 *  - error:      string
 *  - fullWidth:  boolean (default: true)
 *  - placeholder: string
 *  - className, ...rest — passed to <select>
 */
function Select({
  id,
  label,
  options = [],
  helperText,
  error,
  fullWidth = true,
  placeholder,
  className = '',
  ...rest
}) {
  const wrapperClasses = [
    'select-field',
    fullWidth ? 'select-field--full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const selectClasses = [
    'select-field__control',
    error ? 'select-field__control--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label className="select-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="select-field__wrapper">
        <select
          id={id}
          className={selectClasses}
          aria-describedby={
            error ? `${id}-error` : helperText ? `${id}-helper` : undefined
          }
          aria-invalid={!!error}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {/* Custom chevron arrow */}
        <span className="select-field__arrow" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      {error && (
        <p id={`${id}-error`} className="select-field__message select-field__message--error" role="alert">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={`${id}-helper`} className="select-field__message">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Select;
