/**
 * authService.js — Authentication service connected to Spring Boot backend REST API
 *
 * Integrates with http://localhost:8080/api/auth/login with seamless fallback to offline demo.
 */

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Login user via Spring Boot Backend API or fallback.
 *
 * @param {{ email: string, password: string, role: string }} credentials
 * @returns {Promise<{ success: boolean, role: string, token?: string, user?: object, error?: string }>}
 */
export async function loginUser({ email, password, role }) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role }),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        success: true,
        role: data.user ? data.user.role.toLowerCase() : role,
        token: data.token,
        user: data.user,
      };
    } else {
      const errData = await response.json().catch(() => ({}));
      // Return failure so caller can fallback to localStorage
      return { success: false, error: errData.message || 'Invalid credentials or role mismatch.' };
    }
  } catch (error) {
    // Network/offline error — return null so caller falls through to localStorage
    console.warn('Backend API offline (login), using localStorage fallback:', error.message);
    return null;
  }
}

/**
 * Register user via Spring Boot Backend API.
 */
export async function registerUser(registrationData) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationData),
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, user: data.user, token: data.token };
    } else {
      const errData = await response.json().catch(() => ({}));
      // Return failure (not throw) so caller can decide to use localStorage fallback
      return { success: false, error: errData.message || 'Registration failed.' };
    }
  } catch (error) {
    // Network/offline error — return null so caller falls through to localStorage
    console.warn('Backend API offline (register), using localStorage fallback:', error.message);
    return null;
  }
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
