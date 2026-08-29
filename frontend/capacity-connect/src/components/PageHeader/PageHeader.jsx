import './PageHeader.css';

/**
 * PageHeader
 *
 * Props:
 *  - title:       string  (required)
 *  - description: string
 *  - breadcrumb:  Array<{ label: string, href?: string }>
 *  - actions:     ReactNode
 *  - className
 */
function PageHeader({ title, description, breadcrumb, actions, className = '', ...rest }) {
  const classes = ['page-header', className].filter(Boolean).join(' ');

  return (
    <header className={classes} {...rest}>
      {breadcrumb && breadcrumb.length > 0 && (
        <nav className="page-header__breadcrumb" aria-label="Breadcrumb">
          <ol>
            {breadcrumb.map((crumb, index) => (
              <li key={index}>
                {index < breadcrumb.length - 1 ? (
                  <>
                    {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span>{crumb.label}</span>}
                    <span className="page-header__breadcrumb-sep" aria-hidden="true">/</span>
                  </>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="page-header__content">
        <div className="page-header__text">
          <h1 className="page-header__title">{title}</h1>
          {description && <p className="page-header__description">{description}</p>}
        </div>
        {actions && <div className="page-header__actions">{actions}</div>}
      </div>
    </header>
  );
}

export default PageHeader;
