import './Badge.css';

/**
 * Badge
 *
 * Props:
 *  - variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'
 *             (default: 'neutral')
 *  - size:    'sm' | 'md'   (default: 'md')
 *  - dot:     boolean — shows a colored dot before label
 *  - className, children
 */
function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
  ...rest
}) {
  const classes = [
    'badge',
    `badge--${variant}`,
    `badge--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...rest}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export default Badge;
