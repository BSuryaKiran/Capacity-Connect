import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import RoleSelector from '../components/RoleSelector/RoleSelector';
import LoginVisualPanel from '../components/LoginVisualPanel/LoginVisualPanel';
import LoadingSpinner from '../components/LoadingSpinner/LoadingSpinner';
import Icon from '../components/Icon/Icon';
import './LoginPage.css';

const SIGNUP_ROLES = [
  {
    id: 'learner',
    label: 'Learner',
    description: 'Access courses, validate competencies, and earn certificates.',
    icon: 'learning',
  },
  {
    id: 'trainer',
    label: 'Trainer',
    description: 'Create and publish courses, schedule workshops, and grade assessments.',
    icon: 'training',
  },
];

const SIGNIN_ROLES = [
  {
    id: 'learner',
    label: 'Learner',
    description: 'Access courses, training, and your learning progress.',
    icon: 'learning',
  },
  {
    id: 'trainer',
    label: 'Trainer',
    description: 'Manage training programs, learner cohorts, and grading.',
    icon: 'training',
  },
  {
    id: 'admin',
    label: 'Administrator',
    description: 'Manage users, roles, and institutional governance analytics.',
    icon: 'settings',
  },
];

/**
 * LoginPage — Authentication page with Custom Login & Signup for Learner/Trainer
 * (Admin excluded from signup; pre-seeded demo credentials fully supported)
 */
function LoginPage() {
  const navigate = useNavigate();
  const { loginWithCredentials, registerNewAccount, DEMO_CREDENTIALS } = useUser();

  // Mode: 'signin' | 'signup'
  const [authMode, setAuthMode] = useState('signin');

  // Sign In Form State
  const [signInRole, setSignInRole] = useState('learner');
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Sign Up Form State (Learner or Trainer only)
  const [signUpRole, setSignUpRole] = useState('learner');
  const [signUpName, setSignUpName] = useState('');
  const [signUpDepartment, setSignUpDepartment] = useState('Public Administration');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  // Status & Errors
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState(null); // { message, destination, roleLabel }

  // Quick fill demo credentials
  const fillDemo = (roleId) => {
    setAuthMode('signin');
    setSignInRole(roleId);
    const demo = DEMO_CREDENTIALS[roleId];
    if (demo) {
      setSignInEmail(demo.email);
      setSignInPassword(demo.password);
    }
    setErrorMessage('');
  };

  // ── Handle Sign In ──────────────────────────────────────────
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!signInEmail.trim()) {
      setErrorMessage('Please enter your email or username.');
      return;
    }
    if (!signInPassword) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const destination = await loginWithCredentials({
        email: signInEmail,
        password: signInPassword,
        role: signInRole,
      });

      const roleLabel = signInRole === 'trainer' ? 'Trainer' : signInRole === 'admin' ? 'Administrator' : 'Learner';
      setSuccessInfo({
        message: `Welcome back! Redirecting to ${roleLabel} Dashboard…`,
        destination,
        roleLabel,
      });

      setTimeout(() => {
        navigate(destination);
      }, 700);
    } catch (err) {
      setErrorMessage(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Handle Sign Up ──────────────────────────────────────────
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!signUpName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!signUpEmail.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!signUpPassword || signUpPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (signUpPassword !== signUpConfirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }

    setSubmitting(true);
    try {
      const destination = await registerNewAccount({
        name: signUpName,
        email: signUpEmail,
        password: signUpPassword,
        role: signUpRole,
        department: signUpDepartment,
      });

      const roleLabel = signUpRole === 'trainer' ? 'Trainer' : 'Learner';
      setSuccessInfo({
        message: `Account created successfully! Redirecting to ${roleLabel} Dashboard…`,
        destination,
        roleLabel,
      });

      setTimeout(() => {
        navigate(destination);
      }, 700);
    } catch (err) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-layout">
      {/* ── Left: Authentication Form Panel ────────────── */}
      <div className="login-panel">
        <div className="login-panel__inner">
          {/* Back link */}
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
            <h1 className="login-panel__heading">
              {authMode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="login-panel__sub">
              {authMode === 'signin'
                ? 'Sign in to access your dashboard and capacity building resources.'
                : 'Join the portal as a Learner or Trainer to begin.'}
            </p>
          </div>

          {/* ── Mode Switcher Tabs ──────────────────────── */}
          <div className="login-mode-tabs" role="tablist" aria-label="Authentication Mode">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signin'}
              className={`login-mode-tab ${authMode === 'signin' ? 'login-mode-tab--active' : ''}`}
              onClick={() => { setAuthMode('signin'); setErrorMessage(''); setSuccessInfo(null); }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'signup'}
              className={`login-mode-tab ${authMode === 'signup' ? 'login-mode-tab--active' : ''}`}
              onClick={() => { setAuthMode('signup'); setErrorMessage(''); setSuccessInfo(null); }}
            >
              Create Account
            </button>
          </div>

          {/* ── Error Banner ────────────────────────────── */}
          {errorMessage && (
            <div className="login-form__alert-error" role="alert">
              <Icon name="close" size={16} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* ── Success Banner ──────────────────────────── */}
          {successInfo && (
            <div className="login-success" role="status" aria-live="polite">
              <span className="login-success__icon" aria-hidden="true">
                <Icon name="check" size={20} />
              </span>
              <div className="login-success__content">
                <p className="login-success__title">Authentication Successful!</p>
                <p className="login-success__msg">{successInfo.message}</p>
                <button
                  type="button"
                  className="login-success__btn"
                  onClick={() => navigate(successInfo.destination)}
                >
                  Go to {successInfo.roleLabel} Dashboard →
                </button>
              </div>
            </div>
          )}

          {/* ── SIGN IN FORM ────────────────────────────── */}
          {!successInfo && authMode === 'signin' && (
            <form className="login-form" onSubmit={handleSignInSubmit} noValidate aria-label="Sign in form">
              {/* Role selector (Learner, Trainer, Admin) */}
              <fieldset className="login-form__fieldset">
                <legend className="login-form__legend">Sign in as</legend>
                <RoleSelector
                  roles={SIGNIN_ROLES}
                  selected={signInRole}
                  onChange={setSignInRole}
                />
              </fieldset>

              {/* Email / Username */}
              <div className="login-form__field">
                <label htmlFor="login-email" className="login-form__label">
                  Email or Username <span className="login-form__required">*</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="profile" size={16} />
                  </span>
                  <input
                    id="login-email"
                    type="text"
                    className="login-form__input"
                    placeholder="name@gov.in or username"
                    value={signInEmail}
                    onChange={(e) => { setSignInEmail(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-form__field">
                <div className="login-form__label-row">
                  <label htmlFor="login-password" className="login-form__label">
                    Password <span className="login-form__required">*</span>
                  </label>
                </div>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="settings" size={16} />
                  </span>
                  <input
                    id="login-password"
                    type={showSignInPassword ? 'text' : 'password'}
                    className="login-form__input"
                    placeholder="Enter your password"
                    value={signInPassword}
                    onChange={(e) => { setSignInPassword(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                  <button
                    type="button"
                    className="login-form__eye-btn"
                    onClick={() => setShowSignInPassword((v) => !v)}
                    aria-label={showSignInPassword ? 'Hide password' : 'Show password'}
                  >
                    <Icon name={showSignInPassword ? 'close' : 'settings'} size={14} />
                  </button>
                </div>
              </div>

              {/* Quick Fill Demo Credentials */}
              <div className="login-demo-box">
                <div className="login-demo-box__header">
                  <span className="login-demo-box__title">⚡ Quick Fill Demo Credentials</span>
                </div>
                <div className="login-demo-box__chips">
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemo('learner')}
                  >
                    Learner Demo
                  </button>
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemo('trainer')}
                  >
                    Trainer Demo
                  </button>
                  <button
                    type="button"
                    className="login-demo-box__chip"
                    onClick={() => fillDemo('admin')}
                  >
                    Admin Demo
                  </button>
                </div>
              </div>

              {/* Submit button */}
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

          {/* ── SIGN UP FORM (Learner or Trainer ONLY) ─── */}
          {!successInfo && authMode === 'signup' && (
            <form className="login-form" onSubmit={handleSignUpSubmit} noValidate aria-label="Sign up form">
              {/* Role selector (Learner or Trainer ONLY) */}
              <fieldset className="login-form__fieldset">
                <legend className="login-form__legend">Register account as</legend>
                <RoleSelector
                  roles={SIGNUP_ROLES}
                  selected={signUpRole}
                  onChange={setSignUpRole}
                />
              </fieldset>

              <div className="login-admin-notice">
                <span>🛡️</span>
                <span>Administrator accounts are provisioned centrally and cannot be registered publicly.</span>
              </div>

              {/* Full Name */}
              <div className="login-form__field">
                <label htmlFor="signup-name" className="login-form__label">
                  Full Name <span className="login-form__required">*</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="profile" size={16} />
                  </span>
                  <input
                    id="signup-name"
                    type="text"
                    className="login-form__input"
                    placeholder="e.g. Ramesh Kumar"
                    value={signUpName}
                    onChange={(e) => { setSignUpName(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Department */}
              <div className="login-form__field">
                <label htmlFor="signup-dept" className="login-form__label">
                  Department / Ministry
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="briefcase" size={16} />
                  </span>
                  <select
                    id="signup-dept"
                    className="login-form__input"
                    value={signUpDepartment}
                    onChange={(e) => setSignUpDepartment(e.target.value)}
                    disabled={submitting}
                    style={{ background: 'transparent', cursor: 'pointer' }}
                  >
                    <option>Public Administration</option>
                    <option>Digital Services Division</option>
                    <option>Finance Division</option>
                    <option>Urban Development Mission</option>
                    <option>Rural Development Authority</option>
                    <option>Policy & Governance</option>
                  </select>
                </div>
              </div>

              {/* Email */}
              <div className="login-form__field">
                <label htmlFor="signup-email" className="login-form__label">
                  Email Address <span className="login-form__required">*</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="profile" size={16} />
                  </span>
                  <input
                    id="signup-email"
                    type="email"
                    className="login-form__input"
                    placeholder="name@gov.in or user@example.com"
                    value={signUpEmail}
                    onChange={(e) => { setSignUpEmail(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="login-form__field">
                <label htmlFor="signup-password" className="login-form__label">
                  Password (min 6 chars) <span className="login-form__required">*</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="settings" size={16} />
                  </span>
                  <input
                    id="signup-password"
                    type={showSignUpPassword ? 'text' : 'password'}
                    className="login-form__input"
                    placeholder="Create a strong password"
                    value={signUpPassword}
                    onChange={(e) => { setSignUpPassword(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                  <button
                    type="button"
                    className="login-form__eye-btn"
                    onClick={() => setShowSignUpPassword((v) => !v)}
                    aria-label={showSignUpPassword ? 'Hide password' : 'Show password'}
                  >
                    <Icon name={showSignUpPassword ? 'close' : 'settings'} size={14} />
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="login-form__field">
                <label htmlFor="signup-confirm-password" className="login-form__label">
                  Confirm Password <span className="login-form__required">*</span>
                </label>
                <div className="login-form__input-wrap">
                  <span className="login-form__input-icon" aria-hidden="true">
                    <Icon name="settings" size={16} />
                  </span>
                  <input
                    id="signup-confirm-password"
                    type={showSignUpPassword ? 'text' : 'password'}
                    className="login-form__input"
                    placeholder="Re-enter your password"
                    value={signUpConfirmPassword}
                    onChange={(e) => { setSignUpConfirmPassword(e.target.value); setErrorMessage(''); }}
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="login-form__submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? (
                  <>
                    <LoadingSpinner size="sm" variant="white" label="Creating account…" />
                    Creating account…
                  </>
                ) : (
                  `Register as ${signUpRole === 'trainer' ? 'Trainer' : 'Learner'}`
                )}
              </button>
            </form>
          )}

          {/* Footer note */}
          <p className="login-panel__dev-note">
            💾 Custom accounts and manual additions are stored securely in browser <strong>LocalStorage</strong> for instant persistence and cross-account synchronization.
          </p>
        </div>
      </div>

      {/* ── Right: Visual Panel ────────────────────────── */}
      <LoginVisualPanel />
    </div>
  );
}

export default LoginPage;
