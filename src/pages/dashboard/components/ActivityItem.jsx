import Icon from '../../../components/Icon/Icon';
import './ActivityItem.css';

/**
 * ActivityItem — Timeline item for Recent Activity section.
 */
function ActivityItem({ activity }) {
  const { icon, color = 'blue', description, timestamp } = activity;

  return (
    <div className="activity-item">
      <span className={`activity-item__icon activity-item__icon--${color}`} aria-hidden="true">
        <Icon name={icon} size={14} />
      </span>
      <div className="activity-item__body">
        <p className="activity-item__desc">{description}</p>
        <span className="activity-item__time">{timestamp}</span>
      </div>
    </div>
  );
}

export default ActivityItem;
