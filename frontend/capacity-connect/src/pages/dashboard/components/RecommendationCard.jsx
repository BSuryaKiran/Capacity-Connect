import { Link } from 'react-router-dom';
import Badge from '../../../components/Badge/Badge';
import Icon from '../../../components/Icon/Icon';
import './RecommendationCard.css';

/**
 * RecommendationCard — Displays a recommended course/learning module
 * with explicit rationale explaining why it is recommended.
 */
function RecommendationCard({ item }) {
  const { title, category, duration, reason, competencyGap, priority } = item;

  return (
    <div className="recommend-card">
      <div className="recommend-card__top">
        <Badge variant={priority === 'High Priority' ? 'danger' : 'primary'} size="sm">
          {priority}
        </Badge>
        <span className="recommend-card__duration">{duration}</span>
      </div>

      <h4 className="recommend-card__title">{title}</h4>

      <div className="recommend-card__reason">
        <span className="recommend-card__reason-icon" aria-hidden="true">
          <Icon name="lightbulb" size={14} />
        </span>
        <div className="recommend-card__reason-text">
          <span className="recommend-card__reason-label">Why Recommended:</span>
          <p className="recommend-card__reason-desc">{reason}</p>
        </div>
      </div>

      <div className="recommend-card__footer">
        <span className="recommend-card__tag">Target Gap: <strong>{competencyGap}</strong></span>
        <Link to="/learning" className="recommend-card__btn">
          Explore
          <Icon name="arrowRight" size={12} />
        </Link>
      </div>
    </div>
  );
}

export default RecommendationCard;
