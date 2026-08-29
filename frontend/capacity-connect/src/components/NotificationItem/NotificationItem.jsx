import Icon from '../Icon/Icon';
import './NotificationItem.css';

const TYPE_ICONS = {
  training: 'training',
  learning: 'learning',
  assessment: 'assessment',
  system: 'settings',
  knowledge: 'knowledge',
};

const TYPE_LABELS = {
  training: 'Training',
  learning: 'Course Progress',
  assessment: 'Assessment',
  system: 'System Notification',
  knowledge: 'Knowledge Hub Update',
};

function NotificationItem({
  notification,
  onMarkRead,
  onClear,
  showActions = true,
}) {
  const { id, title, message, time, unread, type } = notification;

  const iconName = TYPE_ICONS[type] || 'bell';
  const typeLabel = TYPE_LABELS[type] || 'Notification';

  return (
    <div
      className={`notification-card ${unread ? 'notification-card--unread' : ''}`}
      role="listitem"
      aria-label={`${unread ? 'Unread' : 'Read'} notification: ${title}. ${message}. ${time}`}
    >
      {/* Icon Badge wrapper */}
      <div className={`notification-card__icon-wrapper notification-card__icon-wrapper--${type}`} aria-hidden="true">
        <Icon name={iconName} size={16} />
      </div>

      {/* Body Content */}
      <div className="notification-card__content">
        <div className="notification-card__meta">
          <span className="notification-card__type">{typeLabel}</span>
          <span className="notification-card__time">{time}</span>
        </div>
        <h4 className="notification-card__title">{title}</h4>
        <p className="notification-card__message">{message}</p>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="notification-card__actions">
          {unread && (
            <button
              type="button"
              className="notification-card__action-btn"
              onClick={() => onMarkRead?.(id)}
              title="Mark as read"
              aria-label={`Mark "${title}" as read`}
            >
              <Icon name="check" size={14} />
            </button>
          )}
          <button
            type="button"
            className="notification-card__action-btn notification-card__action-btn--delete"
            onClick={() => onClear?.(id)}
            title="Dismiss notification"
            aria-label={`Dismiss "${title}"`}
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

export default NotificationItem;
