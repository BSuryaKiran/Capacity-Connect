import Icon from '../../components/Icon/Icon';
import './FeaturesSection.css';

const FEATURES = [
  {
    icon: 'learning',
    title: 'Learning Management',
    desc: 'Organize and deliver courses, lessons, and learning materials. Track individual progress across structured learning paths.',
    color: 'blue',
  },
  {
    icon: 'training',
    title: 'Training Management',
    desc: 'Schedule and manage training programs, sessions, nominations, and attendance records in one place.',
    color: 'violet',
  },
  {
    icon: 'competency',
    title: 'Competency Development',
    desc: 'Define competency frameworks, track skill levels, and identify development gaps across your organization.',
    color: 'cyan',
  },
  {
    icon: 'knowledge',
    title: 'Knowledge Hub',
    desc: 'Centralize articles, guidelines, best practices, and documents for easy discovery and collaboration.',
    color: 'emerald',
  },
  {
    icon: 'assessment',
    title: 'Assessments',
    desc: 'Evaluate learning outcomes, measure competency levels, and generate actionable reports.',
    color: 'amber',
  },
  {
    icon: 'chart',
    title: 'Analytics & Insights',
    desc: 'Understand learning trends, competency progress, and capability development across your teams.',
    color: 'rose',
  },
];

/**
 * FeaturesSection — 6-card grid showcasing the platform's core modules.
 */
function FeaturesSection() {
  return (
    <section className="features" id="features" aria-labelledby="features-heading">
      <div className="features__inner">
        <div className="features__header">
          <span className="section-tag">Core Capabilities</span>
          <h2 id="features-heading" className="section-heading">
            Everything You Need to Build<br className="br-desktop" /> Organizational Capability
          </h2>
          <p className="section-subheading">
            An integrated suite of tools that work together to close skill gaps,
            improve performance, and grow your team's capacity.
          </p>
        </div>

        <div className="features__grid">
          {FEATURES.map((f) => (
            <div key={f.title} className={`feature-card feature-card--${f.color}`}>
              <span className="feature-card__icon" aria-hidden="true">
                <Icon name={f.icon} size={24} />
              </span>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
