import './Button.css';

/**
 * Button
 *
 * Props:
 *  - variant:  'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'  (default: 'primary')
 *  - size:     'sm' | 'md' | 'lg'   (default: 'md')
 *  - type:     HTML button type     (default: 'button')
 *  - loading:  boolean              (shows spinner, disables interaction)
 *  - disabled: boolean
 *  - fullWidth: boolean             (stretches to 100% width)
 *  - leftIcon: ReactNode
 *  - rightIcon: ReactNode
 *  - onClick, className, children, ...rest
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  onClick,
  ...rest
}) {
  const isDisabled = disabled || loading;

  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    loading ? 'btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      onClick={onClick}
      aria-busy={loading}
      {...rest}
    >
      {loading && (
        <span className="btn__spinner" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
            <path d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        </span>
      )}
      {!loading && leftIcon && (
        <span className="btn__icon btn__icon--left" aria-hidden="true">{leftIcon}</span>
      )}
      <span className="btn__label">{children}</span>
      {!loading && rightIcon && (
        <span className="btn__icon btn__icon--right" aria-hidden="true">{rightIcon}</span>
      )}
    </button>
  );
}

export default Button;
