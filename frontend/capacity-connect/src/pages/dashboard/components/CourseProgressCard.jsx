import { Link } from 'react-router-dom';
import ProgressBar from '../../../components/ProgressBar/ProgressBar';
import Badge from '../../../components/Badge/Badge';
import Icon from '../../../components/Icon/Icon';
import './CourseProgressCard.css';

/**
 * CourseProgressCard — Card displaying ongoing course progress for "Continue Learning".
 */
function CourseProgressCard({ course }) {
  const title = course.title;
  const category = course.category || 'Professional Development';
  const description = course.description || 'Curriculum module developed by institutional trainers.';
  const progress = course.progress !== undefined ? course.progress : 0;
  const completedLessons = course.completedLessons || 0;
  const totalLessons = course.totalLessons || course.modulesCount || 4;
  const duration = course.duration || '10 hours';
  const level = course.level || (course.isTrainerAdded ? 'Trainer Course' : 'Intermediate');

  return (
    <div className="course-card">
      <div className="course-card__header">
        <Badge variant="primary" size="sm">{category}</Badge>
        <span className="course-card__level">{level}</span>
      </div>

      <h3 className="course-card__title">{title}</h3>
      <p className="course-card__desc">{description}</p>

      <div className="course-card__progress-wrap">
        <div className="course-card__progress-info">
          <span className="course-card__progress-text">
            {completedLessons} of {totalLessons} lessons completed
          </span>
          <span className="course-card__progress-percent">{progress}%</span>
        </div>
        <ProgressBar
          value={progress}
          size="sm"
          variant={progress >= 70 ? 'success' : progress >= 40 ? 'primary' : 'warning'}
        />
      </div>

      <div className="course-card__footer">
        <span className="course-card__duration">
          <Icon name="history" size={14} />
          {duration}
        </span>
        <Link to="/learning" className="course-card__btn">
          Continue
          <Icon name="arrowRight" size={14} />
        </Link>
      </div>
    </div>
  );
}

export default CourseProgressCard;
