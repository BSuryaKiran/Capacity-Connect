import Icon from '../../components/Icon/Icon';
import './AboutSection.css';

const CHALLENGES = [
  { icon: 'gap',        text: 'Unidentified skill gaps across teams' },
  { icon: 'users',      text: 'No central platform for employee learning' },
  { icon: 'briefcase',  text: 'Disconnected training programs' },
  { icon: 'lightbulb',  text: 'Knowledge trapped in silos' },
  { icon: 'target',     text: 'No clear competency benchmarks' },
  { icon: 'chart',      text: 'Limited visibility into capability progress' },
];

/**
 * AboutSection — Problem statement + platform introduction.
 */
function AboutSection() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="about__inner">
        {/* Left: challenges grid */}
        <div className="about__challenges" aria-label="Organizational challenges addressed">
          <div className="about__challenges-header">
            <span className="about__challenges-tag">The Challenge</span>
            <p className="about__challenges-sub">
              Organizations today struggle with fragmented learning systems,
              unclear competency expectations, and no unified way to track
              capability development.
            </p>
          </div>
          <div className="about__challenges-grid">
            {CHALLENGES.map((c) => (
              <div key={c.text} className="about__challenge-item">
                <span className="about__challenge-icon" aria-hidden="true">
                  <Icon name={c.icon} size={18} />
                </span>
                <span className="about__challenge-text">{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: solution */}
        <div className="about__solution">
          <span className="section-tag">The Solution</span>
          <h2 id="about-heading" className="about__heading">
            One Platform. Complete Capability Development.
          </h2>
          <p className="about__desc">
            Capacity Connect brings together every aspect of organizational learning
            and development into a single, coherent platform.
          </p>
          <p className="about__desc">
            Whether you're managing training calendars, tracking individual competency
            growth, or building a culture of knowledge-sharing — Capacity Connect
            provides the tools to make it happen systematically.
          </p>
          <ul className="about__solution-list">
            {[
              'Centralized repository for learning content',
              'Structured training program management',
              'Competency framework with gap analysis',
              'Collaborative knowledge sharing hub',
              'Progress analytics and reporting',
            ].map((item) => (
              <li key={item} className="about__solution-item">
                <span className="about__check" aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
