import './Input.css';

/**
 * Input
 *
 * Props:
 *  - id:          string (required for accessibility)
 *  - label:       string
 *  - helperText:  string
 *  - error:       string — shows error message and red border
 *  - leftIcon:    ReactNode
 *  - rightIcon:   ReactNode
 *  - fullWidth:   boolean (default: true)
 *  - className, ...rest — passed to <input>
 */
function Input({
  id,
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  fullWidth = true,
  className = '',
  ...rest
}) {
  const wrapperClasses = [
    'input-field',
    fullWidth ? 'input-field--full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inputClasses = [
    'input-field__control',
    leftIcon ? 'input-field__control--left-icon' : '',
    rightIcon ? 'input-field__control--right-icon' : '',
    error ? 'input-field__control--error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label className="input-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="input-field__wrapper">
        {leftIcon && (
          <span className="input-field__icon input-field__icon--left" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          className={inputClasses}
          aria-describedby={
            error ? `${id}-error` : helperText ? `${id}-helper` : undefined
          }
          aria-invalid={!!error}
          {...rest}
        />
        {rightIcon && (
          <span className="input-field__icon input-field__icon--right" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="input-field__message input-field__message--error" role="alert">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={`${id}-helper`} className="input-field__message">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Input;
