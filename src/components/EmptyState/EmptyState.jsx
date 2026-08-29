import './EmptyState.css';

/**
 * EmptyState
 *
 * Props:
 *  - icon:        ReactNode — illustration or SVG icon
 *  - title:       string  (required)
 *  - description: string
 *  - action:      ReactNode — e.g. a <Button>
 *  - className
 */
function EmptyState({ icon, title, description, action, className = '', ...rest }) {
  const classes = ['empty-state', className].filter(Boolean).join(' ');

  return (
    <div className={classes} {...rest}>
      {icon && <div className="empty-state__icon" aria-hidden="true">{icon}</div>}
      <h3 className="empty-state__title">{title}</h3>
      {description && <p className="empty-state__description">{description}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}

export default EmptyState;
