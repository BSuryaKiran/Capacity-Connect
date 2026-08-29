import { Link, useNavigate } from 'react-router-dom';
import { useLoginForm } from '../hooks/useLoginForm';
import { useUser } from '../context/UserContext';
import RoleSelector from '../components/RoleSelector/RoleSelector';
import LoginVisualPanel from '../components/LoginVisualPanel/LoginVisualPanel';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Icon from '../components/Icon/Icon';
import './LoginPage.css';

/**
 * LoginPage — Polished login page at "/login"
 */
function LoginPage() {
  const navigate = useNavigate();
  const { loginWithRole } = useUser();
  const {
    email, setEmail,
    password, setPassword,
    role, setRole,
    showPassword, setShowPassword,
    errors,
    submitting,
    submitStatus,
    submitMessage,
    handleSubmit: handleFormSubmit,
    clearError,
    fillDemoCredentials,
    roles,
  } = useLoginForm();

  const getRoleDestination = (roleId) => {
    switch (roleId) {
      case 'trainer':
        return '/trainer';
      case 'admin':
        return '/admin';
      case 'learner':
      default:
        return '/dashboard';
    }
  };

  const getRoleDisplayName = (roleId) => {
    switch (roleId) {
      case 'trainer':
        return 'Trainer Dashboard';
      case 'admin':
        return 'Admin Dashboard';
      case 'learner':
      default:
        return 'Learner Dashboard';
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const success = await handleFormSubmit(e);
    if (success !== false) {
      const destination = loginWithRole(role, email);
      setTimeout(() => {
        navigate(destination || getRoleDestination(role));
      }, 700);
    }
  };

  return (
    <div className="login-layout">
      {/* ── Left: Login form panel ─────────────────────── */}
      <div className="login-panel">
        <div className="login-panel__inner">

          {/* Back to home */}
          <Link to="/" className="login-panel__back" aria-label="Back to home page">
            <Icon name="chevronRight" size={16} className="login-panel__back-arrow" />
            Back to Home
          </Link>

          {/* Brand */}
          <div className="login-panel__brand">
            <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
              <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="white" />
            </svg>
            <div className="login-panel__brand-text">
              <span className="login-panel__brand-tag">Digital Capacity Building Portal</span>
              <span className="login-panel__brand-name">Capacity Connect</span>
            </div>
          </div>

          {/* Heading */}
          <div className="login-panel__heading-group">
            <h1 className="login-panel__heading">Welcome Back</h1>
            <p className="login-panel__sub">Sign in to continue your learning journey.</p>
          </div>

          {/* ── Success state ─────────────────────────────── */}
          {submitStatus === 'success' && (
            <div className="login-success" role="status" aria-live="polite">
              <span className="login-success__icon" aria-hidden="true">
                <Icon name="check" size={20} />
              </span>
              <div className="login-success__content">
                <p className="login-success__title">Authentication Successful!</p>
                <p className="login-success__msg">
                  Redirecting to {getRoleDisplayName(role)}…
                </p>
                <button
                  type="button"
                  className="login-success__btn"
                  onClick={() => {
                    const destination = loginWithRole(role, email);
                    navigate(destination || getRoleDestination(role));
                  }}
                >
                  Go to {getRoleDisplayName(role)} →
                </button>
              </div>
            </div>
          )}

          {/* ── Form ─────────────────────────────────────── */}
          {submitStatus !== 'success' && (
            <form
              className="login-form"
              onSubmit={onSubmit}
              noValidate
              aria-label="Sign in form"
            >
              {/* ── Role selector ──────────────────────────── */}
              <fieldset className="login-form__fieldset">
                <legend className="login-form__legend">Sign in as</legend>
                <RoleSelector
                  roles={roles}
                  selected={role}
                  onChange={setRole}
                />
              </fieldset>

              {/* ── Email / Username ──────────────────────── */}
              <div className="login-form__field">
                <label htmlFor="login-email" className="login-form__label">
                  Email or Username
                  <span className="login-form__required" aria-hidden="true"> *</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="profile" size={16} />
                  </span>
                  <input
                    id="login-email"
                    type="text"
                    inputMode="email"
                    className={`login-form__input ${errors.email ? 'login-form__input--error' : ''}`}
                    placeholder="name@gov.in or username"
                    autoComplete="username email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    disabled={submitting}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="login-form__error" role="alert">
                    <Icon name="close" size={13} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* ── Password ──────────────────────────────── */}
              <div className="login-form__field">
                <div className="login-form__label-row">
                  <label htmlFor="login-password" className="login-form__label">
                    Password
                    <span className="login-form__required" aria-hidden="true"> *</span>
                  </label>
                  <button
                    type="button"
                    className="login-form__forgot"
                    onClick={() =>
                      alert(
                        'Password recovery will be available after backend authentication integration.'
                      )
                    }
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="settings" size={16} />
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`login-form__input ${errors.password ? 'login-form__input--error' : ''}`}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearError('password'); }}
                    aria-required="true"
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    disabled={submitting}
                  />
                  <button
                    type="button"
                    className="login-form__eye-btn"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex={0}
                  >
                    {showPassword ? (
                      /* Eye-off icon */
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      /* Eye icon */
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p id="password-error" className="login-form__error" role="alert">
                    <Icon name="close" size={13} />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* ── Demo Credentials Quick Fill ──────────────────────────── */}
              <div className="login-demo-box">
                <div className="login-demo-box__header">
                  <span className="login-demo-box__title">⚡ Quick Fill Demo Credentials</span>
                </div>
                <div className="login-demo-box__chips">
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemoCredentials('learner')}
                  >
                    Learner Demo
                  </button>
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemoCredentials('trainer')}
                  >
                    Trainer Demo
                  </button>
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemoCredentials('admin')}
                  >
                    Admin Demo
                  </button>
                </div>
              </div>

              {/* ── Submit ────────────────────────────────── */}
              <button
                type="submit"
                className="login-form__submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? (
                  <>
                    <LoadingSpinner size="sm" variant="white" label="Signing in…" />
                    Signing in…
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          )}

          {/* ── Footer note ───────────────────────────────── */}
          <p className="login-panel__dev-note">
            💡 <strong>Note for evaluators:</strong> Any valid email/username and password will work in this demo phase. Real authentication will connect to Spring Boot in a future step.
          </p>
        </div>
      </div>

      {/* ── Right: Visual panel (desktop only) ────────── */}
      <LoginVisualPanel />
    </div>
  );
}

export default LoginPage;
