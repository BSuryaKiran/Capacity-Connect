import './Card.css';

/**
 * Card
 *
 * Props:
 *  - padding:   'none' | 'sm' | 'md' | 'lg'  (default: 'md')
 *  - hoverable: boolean — adds lift-on-hover effect
 *  - bordered:  boolean — adds explicit border (default: true)
 *  - header:    ReactNode — optional header slot
 *  - footer:    ReactNode — optional footer slot
 *  - className, children, onClick, ...rest
 */
function Card({
  children,
  padding = 'md',
  hoverable = false,
  bordered = true,
  header,
  footer,
  className = '',
  onClick,
  ...rest
}) {
  const classes = [
    'card',
    `card--pad-${padding}`,
    hoverable ? 'card--hoverable' : '',
    bordered ? 'card--bordered' : '',
    onClick ? 'card--clickable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick(e) : undefined}
      {...rest}
    >
      {header && <div className="card__header">{header}</div>}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
}

export default Card;
