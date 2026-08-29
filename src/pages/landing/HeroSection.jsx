import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import Badge from '../../components/Badge/Badge';
import './HeroSection.css';

/**
 * HeroSection — Landing page hero with text and a CSS-built visual panel.
 */
function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner">
        {/* ── Left: text ───────────────────────────── */}
        <div className="hero__text">
          <span className="hero__tag">
            Digital Capacity Building Portal
          </span>
          <h1 id="hero-heading" className="hero__title">
            Build Skills.{' '}
            <span className="hero__title-accent">Grow Capabilities.</span>{' '}
            Share Knowledge.
          </h1>
          <p className="hero__desc">
            Capacity Connect is a centralized platform for organizational learning,
            structured training, competency development, and knowledge sharing —
            designed to drive measurable growth across teams.
          </p>

          <ul className="hero__bullets" aria-label="Platform highlights">
            {['Structured Learning Paths', 'Competency Tracking', 'Training Management', 'Knowledge Hub'].map((item) => (
              <li key={item} className="hero__bullet">
                <span className="hero__bullet-icon" aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="hero__actions">
            <Link to="/login" className="hero__btn hero__btn--primary">
              Get Started
              <Icon name="arrowRight" size={17} />
            </Link>
            <a href="#features" className="hero__btn hero__btn--outline">
              Explore Features
            </a>
          </div>
        </div>

        {/* ── Right: CSS visual panel ───────────────── */}
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-card hero__visual-card--main">
            <div className="hero__visual-card-header">
              <span className="hero__visual-dot hero__visual-dot--blue" />
              <span className="hero__visual-card-title">Learning Dashboard</span>
              <Badge variant="success" dot size="sm">Active</Badge>
            </div>

            <div className="hero__visual-progress-group">
              <ProgressBar value={78} label="Leadership &amp; Governance" showValue size="sm" />
              <ProgressBar value={55} label="Financial Management" showValue size="sm" variant="warning" />
              <ProgressBar value={92} label="Digital Skills" showValue size="sm" variant="success" />
              <ProgressBar value={34} label="Communication Skills" showValue size="sm" variant="primary" />
            </div>

            <div className="hero__visual-stats">
              <div className="hero__visual-stat">
                <span className="hero__visual-stat-num">12</span>
                <span className="hero__visual-stat-label">Courses</span>
              </div>
              <div className="hero__visual-stat">
                <span className="hero__visual-stat-num">4</span>
                <span className="hero__visual-stat-label">In Progress</span>
              </div>
              <div className="hero__visual-stat">
                <span className="hero__visual-stat-num">8</span>
                <span className="hero__visual-stat-label">Completed</span>
              </div>
            </div>
          </div>

          {/* Floating mini-cards */}
          <div className="hero__visual-card hero__visual-card--mini hero__visual-card--tl">
            <span className="hero__visual-mini-icon">
              <Icon name="competency" size={18} />
            </span>
            <div>
              <p className="hero__visual-mini-title">Competency Score</p>
              <p className="hero__visual-mini-val">82 / 100</p>
            </div>
          </div>

          <div className="hero__visual-card hero__visual-card--mini hero__visual-card--br">
            <span className="hero__visual-mini-icon hero__visual-mini-icon--green">
              <Icon name="assessment" size={18} />
            </span>
            <div>
              <p className="hero__visual-mini-title">Assessments</p>
              <p className="hero__visual-mini-val">3 Pending</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
