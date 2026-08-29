/**
 * authService.js — Authentication service stub
 *
 * This module isolates all login/auth logic from the UI layer.
 * When the Spring Boot backend is ready, only this file needs to be updated.
 *
 * DO NOT: store credentials, call real APIs, or use localStorage for auth.
 * This is a frontend development placeholder only.
 */

/**
 * Simulate a login attempt.
 * Returns a resolved promise so the form can handle async submission naturally.
 *
 * @param {{ email: string, password: string, role: string }} credentials
 * @returns {Promise<{ success: true, role: string }>}
 */
export async function loginUser({ email, password, role }) {
  // Simulate a short network delay so UI async states are exercised.
  await new Promise((resolve) => setTimeout(resolve, 900));

  // ─── Backend integration point ─────────────────────────────────────────────
  // Replace this block with a real fetch/axios call when the backend is ready:
  //
  //   const response = await fetch('/api/auth/login', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ email, password, role }),
  //   });
  //   if (!response.ok) throw new Error('Invalid credentials');
  //   return await response.json();   // { token, user, role }
  // ──────────────────────────────────────────────────────────────────────────

  // For now, always return a stub success response.
  return { success: true, role };
}

/**
 * Available roles for the role-selector UI.
 */
export const ROLES = [
  {
    id: 'learner',
    label: 'Learner',
    description: 'Access courses, training, and your learning progress.',
    icon: 'learning',
  },
  {
    id: 'trainer',
    label: 'Trainer',
    description: 'Manage training programs and participant records.',
    icon: 'training',
  },
  {
    id: 'admin',
    label: 'Administrator',
    description: 'Manage users, roles, and organizational settings.',
    icon: 'settings',
  },
];
