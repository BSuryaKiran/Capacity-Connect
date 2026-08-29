import './HowItWorksSection.css';

const STEPS = [
  {
    num: '01',
    title: 'Learn',
    desc: 'Access structured courses, curated resources, and personalized learning paths aligned to your role.',
    icon: '📚',
  },
  {
    num: '02',
    title: 'Train',
    desc: 'Participate in scheduled training programs, workshops, and development sessions.',
    icon: '🏋️',
  },
  {
    num: '03',
    title: 'Assess',
    desc: 'Evaluate your knowledge, measure competency levels, and receive targeted feedback.',
    icon: '📝',
  },
  {
    num: '04',
    title: 'Grow',
    desc: 'Track your progress, close capability gaps, and strengthen organizational performance.',
    icon: '📈',
  },
];

/**
 * HowItWorksSection — 4-step numbered process layout.
 */
function HowItWorksSection() {
  return (
    <section className="hiw" id="how-it-works" aria-labelledby="hiw-heading">
      <div className="hiw__inner">
        <div className="hiw__header">
          <span className="section-tag">Simple Process</span>
          <h2 id="hiw-heading" className="section-heading">How It Works</h2>
          <p className="section-subheading">
            Four clear stages that take individuals from structured learning
            through to measurable organizational growth.
          </p>
        </div>

        <div className="hiw__steps">
          {STEPS.map((step, index) => (
            <div key={step.num} className="hiw__step">
              <div className="hiw__step-num-wrap">
                <span className="hiw__step-num">{step.num}</span>
                {index < STEPS.length - 1 && (
                  <span className="hiw__connector" aria-hidden="true" />
                )}
              </div>
              <div className="hiw__step-icon" aria-hidden="true">{step.icon}</div>
              <h3 className="hiw__step-title">{step.title}</h3>
              <p className="hiw__step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
