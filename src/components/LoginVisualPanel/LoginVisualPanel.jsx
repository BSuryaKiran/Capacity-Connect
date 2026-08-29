import Icon from '../Icon/Icon';
import './LoginVisualPanel.css';

/**
 * LoginVisualPanel — Decorative right-side panel for the login page.
 * Reinforces the platform's purpose using CSS, icons, and cards.
 * Hidden on mobile (login form takes priority).
 */

const HIGHLIGHTS = [
  {
    icon: 'learning',
    color: 'blue',
    title: 'Structured Learning',
    desc: 'Curated paths aligned to your role',
  },
  {
    icon: 'training',
    color: 'violet',
    title: 'Training Programs',
    desc: 'Scheduled sessions and attendance',
  },
  {
    icon: 'competency',
    color: 'cyan',
    title: 'Competency Growth',
    desc: 'Track and close your skill gaps',
  },
  {
    icon: 'knowledge',
    color: 'emerald',
    title: 'Knowledge Hub',
    desc: 'Share insights across your organization',
  },
];

function LoginVisualPanel() {
  return (
    <div className="login-visual" aria-hidden="true">
      {/* Background gradient blob */}
      <div className="login-visual__bg" />

      {/* Header text */}
      <div className="login-visual__header">
        <span className="login-visual__tag">Welcome to</span>
        <h2 className="login-visual__title">
          Capacity<br />Connect
        </h2>
        <p className="login-visual__sub">
          One platform for learning, training, competency
          development, and organizational knowledge sharing.
        </p>
      </div>

      {/* Feature highlight cards */}
      <div className="login-visual__cards">
        {HIGHLIGHTS.map((h) => (
          <div key={h.title} className={`login-visual__card login-visual__card--${h.color}`}>
            <span className="login-visual__card-icon">
              <Icon name={h.icon} size={18} />
            </span>
            <div className="login-visual__card-text">
              <span className="login-visual__card-title">{h.title}</span>
              <span className="login-visual__card-desc">{h.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom badge */}
      <div className="login-visual__footer">
        <span className="login-visual__badge">
          Smart India Hackathon · Digital Capacity Building Portal
        </span>
      </div>
    </div>
  );
}

export default LoginVisualPanel;
