import { useState } from 'react';
import { loginUser, ROLES } from '../services/authService';

/**
 * useLoginForm — Custom hook for the login page.
 *
 * Manages:
 *  - Form state (email, password, role)
 *  - Validation errors
 *  - Password visibility toggle
 *  - Submission status
 *  - Dev-mode success state (replaced by real navigation when backend is ready)
 */
export function useLoginForm() {
  // ── Form field state ──────────────────────────────────────────────────────
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole]         = useState(ROLES[0].id);   // default: learner

  // ── UI state ──────────────────────────────────────────────────────────────
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors]             = useState({});
  const [submitting, setSubmitting]     = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [submitMessage, setSubmitMessage] = useState('');

  // ── Validation ────────────────────────────────────────────────────────────
  function validate() {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email or username is required.';
    } else if (
      email.includes('@') &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 3) {
      newErrors.password = 'Password must be at least 3 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ── Clear a specific field error when the user starts typing ─────────────
  function clearError(field) {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  // ── Submit handler ────────────────────────────────────────────────────────
  async function handleSubmit(e) {
    if (e) e.preventDefault();
    setSubmitStatus(null);

    if (!validate()) return false;

    setSubmitting(true);
    try {
      const result = await loginUser({ email, password, role });
      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage(
          `Login interface ready for backend integration. Role selected: ${role}.`
        );
        return true;
      }
      return false;
    } catch {
      setSubmitStatus('error');
      setSubmitMessage('An error occurred. Backend integration required.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  // ── Quick Fill Demo Credentials ───────────────────────────────────────────
  function fillDemoCredentials(roleId = 'learner') {
    const roleEmailMap = {
      learner: 'learner@capacityconnect.gov.in',
      trainer: 'trainer@capacityconnect.gov.in',
      admin: 'admin@capacityconnect.gov.in',
    };

    setRole(roleId);
    setEmail(roleEmailMap[roleId] || 'officer@gov.in');
    setPassword('demo12345');
    setErrors({});
    setSubmitStatus(null);
  }

  return {
    // Field values
    email, setEmail,
    password, setPassword,
    role, setRole,
    // UI state
    showPassword, setShowPassword,
    errors,
    submitting,
    submitStatus,
    submitMessage,
    // Handlers
    handleSubmit,
    clearError,
    fillDemoCredentials,
    // Constants
    roles: ROLES,
  };
}
