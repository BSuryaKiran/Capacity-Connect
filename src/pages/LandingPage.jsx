import { Link } from 'react-router-dom';
import './LandingPage.css';

/**
 * LandingPage — Public home page at "/"
 * This is a placeholder. Full implementation comes in a later step.
 */
function LandingPage() {
  return (
    <div className="landing">
      <header className="landing__header">
        <div className="landing__brand">
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
            <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3" fill="white" />
          </svg>
          <span className="landing__brand-name">Capacity Connect</span>
        </div>
        <nav aria-label="Landing page navigation">
          <Link to="/login" className="landing__cta-link">Sign In →</Link>
        </nav>
      </header>

      <main className="landing__main">
        <div className="landing__hero">
          <span className="landing__tag">Government Learning Management Portal</span>
          <h1 className="landing__title">
            Build Capacity.<br />
            Drive Excellence.
          </h1>
          <p className="landing__subtitle">
            Capacity Connect empowers government officers with structured learning paths,
            competency assessments, and knowledge-sharing tools — all in one place.
          </p>
          <div className="landing__actions">
            <Link to="/login" className="landing__btn landing__btn--primary">Get Started</Link>
            <Link to="/dashboard" className="landing__btn landing__btn--outline">Explore Portal</Link>
          </div>
        </div>

        <div className="landing__features">
          {FEATURES.map((f) => (
            <div key={f.title} className="landing__feature-card">
              <span className="landing__feature-icon">{f.icon}</span>
              <h3 className="landing__feature-title">{f.title}</h3>
              <p className="landing__feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="landing__footer">
        <p>© 2025 Capacity Connect · Smart India Hackathon Project</p>
      </footer>
    </div>
  );
}

const FEATURES = [
  {
    icon: '📚',
    title: 'Structured Learning',
    desc: 'Access curated learning paths aligned with your role and grade.',
  },
  {
    icon: '🎯',
    title: 'Competency Framework',
    desc: 'Track and develop core competencies with assessments and feedback.',
  },
  {
    icon: '🏋️',
    title: 'Training Calendar',
    desc: 'Enroll in scheduled training programs and track attendance.',
  },
  {
    icon: '💡',
    title: 'Knowledge Hub',
    desc: 'Share and discover insights, case studies, and best practices.',
  },
];

export default LandingPage;
