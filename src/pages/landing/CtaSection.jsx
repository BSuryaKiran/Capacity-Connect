import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import './CtaSection.css';

/**
 * CtaSection — Final CTA + Footer combined.
 */
function CtaSection() {
  return (
    <>
      {/* CTA */}
      <section className="cta" id="contact" aria-labelledby="cta-heading">
        <div className="cta__inner">
          <span className="cta__eyebrow">Get Started Today</span>
          <h2 id="cta-heading" className="cta__heading">
            Ready to Build Stronger Capabilities?
          </h2>
          <p className="cta__desc">
            Join your organization on Capacity Connect and start your structured
            learning journey — develop skills, close gaps, and grow together.
          </p>
          <Link to="/login" className="cta__btn">
            Get Started
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="pub-footer" role="contentinfo">
        <div className="pub-footer__inner">
          <div className="pub-footer__brand">
            <div className="pub-footer__logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
                <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="16" cy="16" r="3" fill="white" />
              </svg>
              <span className="pub-footer__brand-name">Capacity Connect</span>
            </div>
            <p className="pub-footer__brand-desc">
              A centralized platform for organizational learning, training, competency
              development, and knowledge sharing.
            </p>
          </div>

          <div className="pub-footer__links-group">
            <h3 className="pub-footer__group-title">Platform</h3>
            <ul className="pub-footer__links">
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#about">About</a></li>
              <li><Link to="/login">Sign In</Link></li>
            </ul>
          </div>

          <div className="pub-footer__links-group">
            <h3 className="pub-footer__group-title">Modules</h3>
            <ul className="pub-footer__links">
              <li><Link to="/learning">Learning</Link></li>
              <li><Link to="/training">Training</Link></li>
              <li><Link to="/competency">Competency</Link></li>
              <li><Link to="/knowledge">Knowledge Hub</Link></li>
            </ul>
          </div>

          <div className="pub-footer__links-group">
            <h3 className="pub-footer__group-title">Help</h3>
            <ul className="pub-footer__links">
              <li><a href="#contact">Contact</a></li>
              <li><a href="#about">Documentation</a></li>
              <li><a href="#about">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="pub-footer__bottom">
          <p>© 2025 Capacity Connect · Smart India Hackathon · Built with React + Vite</p>
        </div>
      </footer>
    </>
  );
}

export default CtaSection;
