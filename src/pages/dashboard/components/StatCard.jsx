import Icon from '../../../components/Icon/Icon';
import './StatCard.css';

/**
 * StatCard — Metric card for summary statistics.
 *
 * Props:
 *  - label: string
 *  - value: string | number
 *  - unit: string
 *  - change: string
 *  - icon: string
 *  - color: string
 */
function StatCard({ label, value, unit, change, icon, color = 'blue' }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__top">
        <span className="stat-card__icon" aria-hidden="true">
          <Icon name={icon} size={22} />
        </span>
        {change && <span className="stat-card__change">{change}</span>}
      </div>
      <div className="stat-card__body">
        <span className="stat-card__value">
          {value}
          {unit && <span className="stat-card__unit">{unit}</span>}
        </span>
        <span className="stat-card__label">{label}</span>
      </div>
    </div>
  );
}

export default StatCard;
