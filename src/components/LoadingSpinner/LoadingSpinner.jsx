import './LoadingSpinner.css';

/**
 * LoadingSpinner
 *
 * Props:
 *  - size:    'sm' | 'md' | 'lg' | 'xl'  (default: 'md')
 *  - variant: 'primary' | 'white' | 'muted'  (default: 'primary')
 *  - label:   string — accessible label (default: 'Loading…')
 *  - center:  boolean — wraps in a centering container
 *  - className
 */
function LoadingSpinner({
  size = 'md',
  variant = 'primary',
  label = 'Loading…',
  center = false,
  className = '',
  ...rest
}) {
  const classes = [
    'spinner',
    `spinner--${size}`,
    `spinner--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const spinner = (
    <span
      className={classes}
      role="status"
      aria-label={label}
      {...rest}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle
          cx="12" cy="12" r="10"
          stroke="currentColor"
          strokeWidth="3"
          strokeOpacity="0.2"
        />
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );

  if (center) {
    return <div className="spinner-center">{spinner}</div>;
  }

  return spinner;
}

export default LoadingSpinner;
