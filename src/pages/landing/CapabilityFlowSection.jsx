import Icon from '../../components/Icon/Icon';
import './CapabilityFlowSection.css';

const FLOW = [
  { icon: 'learning',    label: 'Learning',    desc: 'Courses & resources', color: 'blue' },
  { icon: 'training',    label: 'Training',    desc: 'Structured programs', color: 'violet' },
  { icon: 'assessment',  label: 'Assessment',  desc: 'Skill evaluation',    color: 'amber' },
  { icon: 'competency',  label: 'Competency',  desc: 'Framework mapping',   color: 'cyan' },
  { icon: 'gap',         label: 'Gap Analysis',desc: 'Identify needs',      color: 'rose' },
  { icon: 'chart',       label: 'Growth',      desc: 'Improved capacity',   color: 'emerald' },
];

/**
 * CapabilityFlowSection — "From Learning to Organizational Growth" connected flow.
 */
function CapabilityFlowSection() {
  return (
    <section className="capflow" aria-labelledby="capflow-heading">
      <div className="capflow__inner">
        <div className="capflow__header">
          <span className="section-tag">The Journey</span>
          <h2 id="capflow-heading" className="section-heading">
            From Learning to Organizational Growth
          </h2>
          <p className="section-subheading">
            Capacity Connect maps a clear path from individual learning
            to measurable improvement in organizational capability.
          </p>
        </div>

        <div className="capflow__flow">
          {FLOW.map((step, index) => (
            <div key={step.label} className="capflow__item">
              <div className={`capflow__node capflow__node--${step.color}`}>
                <span aria-hidden="true">
                  <Icon name={step.icon} size={26} />
                </span>
              </div>
              <div className="capflow__item-text">
                <span className="capflow__item-label">{step.label}</span>
                <span className="capflow__item-desc">{step.desc}</span>
              </div>
              {index < FLOW.length - 1 && (
                <span className="capflow__arrow" aria-hidden="true">
                  <Icon name="arrowRight" size={18} />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CapabilityFlowSection;
