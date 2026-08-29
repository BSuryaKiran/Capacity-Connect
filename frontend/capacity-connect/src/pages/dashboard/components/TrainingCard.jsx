import { Link } from 'react-router-dom';
import Badge from '../../../components/Badge/Badge';
import Icon from '../../../components/Icon/Icon';
import './TrainingCard.css';

/**
 * TrainingCard — Displays an upcoming training program item.
 */
function TrainingCard({ training }) {
  const title = training.title;
  const date = training.date;
  const time = training.time || '10:00 AM';
  const duration = training.duration || '2 hrs';
  const trainer = training.trainer || training.trainerName || 'Assigned Trainer';
  const location = training.location || training.mode || 'Online';
  const status = training.status || 'Confirmed';

  return (
    <div className="training-item">
      <div className="training-item__date-badge">
        <Icon name="training" size={18} />
        <span>{date}</span>
      </div>

      <div className="training-item__content">
        <div className="training-item__header">
          <h4 className="training-item__title">{title}</h4>
          <Badge
            variant={status === 'Confirmed' ? 'success' : status === 'Nominated' ? 'warning' : 'primary'}
            size="sm"
            dot
          >
            {status}
          </Badge>
        </div>

        <div className="training-item__meta">
          <span>🕒 {time} ({duration})</span>
          <span>👤 Trainer: <strong>{trainer}</strong></span>
          <span>📍 {location}</span>
        </div>
      </div>

      <Link to="/training" className="training-item__action">
        View Details
        <Icon name="arrowRight" size={14} />
      </Link>
    </div>
  );
}

export default TrainingCard;
