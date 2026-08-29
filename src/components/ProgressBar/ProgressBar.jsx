import './ProgressBar.css';

/**
 * ProgressBar
 *
 * Props:
 *  - value:      number  0–100   (required)
 *  - variant:   'primary' | 'success' | 'warning' | 'danger'  (default: 'primary')
 *  - size:      'sm' | 'md' | 'lg'   (default: 'md')
 *  - label:     string — accessible label / visible label above bar
 *  - showValue: boolean — show percentage next to label (default: false)
 *  - animated:  boolean — stripe animation (default: false)
 *  - className
 */
function ProgressBar({
  value = 0,
  variant = 'primary',
  size = 'md',
  label,
  showValue = false,
  animated = false,
  className = '',
  ...rest
}) {
  const clampedValue = Math.min(100, Math.max(0, value));

  const classes = [
    'progress',
    `progress--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const fillClasses = [
    'progress__fill',
    `progress__fill--${variant}`,
    animated ? 'progress__fill--animated' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="progress-wrapper" {...rest}>
      {(label || showValue) && (
        <div className="progress__meta">
          {label && <span className="progress__label">{label}</span>}
          {showValue && (
            <span className="progress__value">{clampedValue}%</span>
          )}
        </div>
      )}
      <div
        className={classes}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || `${clampedValue}% complete`}
      >
        <div
          className={fillClasses}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
