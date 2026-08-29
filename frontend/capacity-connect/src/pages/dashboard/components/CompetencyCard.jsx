import ProgressBar from '../../../components/ProgressBar/ProgressBar';
import Badge from '../../../components/Badge/Badge';
import './CompetencyCard.css';

/**
 * CompetencyCard — Compact competency snapshot card showing score vs target.
 */
function CompetencyCard({ competency }) {
  const { name, score, target, level, status } = competency;

  return (
    <div className="competency-item">
      <div className="competency-item__header">
        <span className="competency-item__name">{name}</span>
        <Badge
          variant={status === 'On Track' ? 'success' : status === 'Needs Growth' ? 'warning' : 'danger'}
          size="sm"
        >
          {status}
        </Badge>
      </div>

      <div className="competency-item__bar">
        <ProgressBar
          value={score}
          size="sm"
          variant={score >= 75 ? 'success' : score >= 60 ? 'primary' : 'warning'}
        />
      </div>

      <div className="competency-item__footer">
        <span className="competency-item__level">Level: {level}</span>
        <span className="competency-item__score">
          Score: <strong>{score}%</strong> / Target: {target}%
        </span>
      </div>
    </div>
  );
}

export default CompetencyCard;
