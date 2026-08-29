import { useEffect, useRef } from 'react';
import './Modal.css';

/**
 * Modal
 *
 * Props:
 *  - isOpen:    boolean  (required)
 *  - onClose:   function (required)
 *  - title:     string
 *  - size:      'sm' | 'md' | 'lg' | 'xl'  (default: 'md')
 *  - hideClose: boolean — hides the × button
 *  - footer:    ReactNode — optional footer slot
 *  - className, children
 */
function Modal({
  isOpen,
  onClose,
  title,
  size = 'md',
  hideClose = false,
  footer,
  className = '',
  children,
}) {
  const dialogRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Move focus into dialog when opened
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const dialogClasses = [
    'modal__dialog',
    `modal__dialog--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="modal__overlay" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        className={dialogClasses}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || !hideClose) && (
          <div className="modal__header">
            {title && (
              <h2 id="modal-title" className="modal__title">
                {title}
              </h2>
            )}
            {!hideClose && (
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label="Close dialog"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="modal__body">{children}</div>

        {/* Footer */}
        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>
  );
}

export default Modal;
