import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './PublicNavbar.css';

/**
 * PublicNavbar — Top navigation for public-facing pages (Landing, Login).
 * Has no sidebar. Collapses to a hamburger menu on mobile.
 */
function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((v) => !v);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="pub-nav" role="banner">
      <div className="pub-nav__inner">
        {/* Brand */}
        <Link to="/" className="pub-nav__brand" onClick={closeMenu} aria-label="Capacity Connect — Home">
          <span className="pub-nav__logo" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
              <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="white" />
            </svg>
          </span>
          <span className="pub-nav__brand-text">
            <span className="pub-nav__brand-cap">Capacity</span>
            <span className="pub-nav__brand-connect">Connect</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="pub-nav__links" aria-label="Main navigation">
          <NavLink to="/" className="pub-nav__link" end>Home</NavLink>
          <a href="#about" className="pub-nav__link">About</a>
          <a href="#features" className="pub-nav__link">Features</a>
          <a href="#how-it-works" className="pub-nav__link">How It Works</a>
          <a href="#contact" className="pub-nav__link">Help</a>
        </nav>

        {/* Desktop CTA buttons */}
        <div className="pub-nav__actions">
          <Link to="/login" className="pub-nav__btn pub-nav__btn--ghost">Sign In</Link>
          <Link to="/login" className="pub-nav__btn pub-nav__btn--primary">Get Started</Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="pub-nav__toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="pub-nav-mobile"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <nav
          id="pub-nav-mobile"
          className="pub-nav__mobile"
          aria-label="Mobile navigation"
        >
          <NavLink to="/" className="pub-nav__mobile-link" end onClick={closeMenu}>Home</NavLink>
          <a href="#about" className="pub-nav__mobile-link" onClick={closeMenu}>About</a>
          <a href="#features" className="pub-nav__mobile-link" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" className="pub-nav__mobile-link" onClick={closeMenu}>How It Works</a>
          <a href="#contact" className="pub-nav__mobile-link" onClick={closeMenu}>Help</a>
          <div className="pub-nav__mobile-actions">
            <Link to="/login" className="pub-nav__btn pub-nav__btn--ghost" onClick={closeMenu}>Sign In</Link>
            <Link to="/login" className="pub-nav__btn pub-nav__btn--primary" onClick={closeMenu}>Get Started</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export default PublicNavbar;
