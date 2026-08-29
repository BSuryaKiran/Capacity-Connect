import { Link } from 'react-router-dom';
import './LoginPage.css';

/**
 * LoginPage — Public login page at "/login"
 * Placeholder only. Authentication will be implemented in a later step.
 */
function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-page__card">
        {/* Brand */}
        <div className="login-page__brand">
          <svg width="44" height="44" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
            <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="3" fill="white" />
          </svg>
          <div>
            <p className="login-page__brand-tag">Government Learning Portal</p>
            <h1 className="login-page__brand-name">Capacity Connect</h1>
          </div>
        </div>

        <h2 className="login-page__heading">Sign in to your account</h2>
        <p className="login-page__sub">
          Use your official credentials to access the portal.
        </p>

        {/* Placeholder form — not connected yet */}
        <form className="login-page__form" onSubmit={(e) => e.preventDefault()}>
          <div className="login-page__field">
            <label htmlFor="login-email" className="login-page__label">Official Email</label>
            <input
              id="login-email"
              type="email"
              className="login-page__input"
              placeholder="name@gov.in"
              autoComplete="email"
            />
          </div>
          <div className="login-page__field">
            <label htmlFor="login-password" className="login-page__label">Password</label>
            <input
              id="login-password"
              type="password"
              className="login-page__input"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          <Link to="/dashboard" className="login-page__submit">
            Sign In (Placeholder)
          </Link>
        </form>

        <p className="login-page__note">
          Authentication will be connected to the backend in a later step.
        </p>

        <Link to="/" className="login-page__back">← Back to Home</Link>
      </div>
    </div>
  );
}

export default LoginPage;
