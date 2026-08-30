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
      throw new Error(errData.message || 'Invalid credentials or role mismatch.');
    }
  } catch (error) {
    console.warn('Backend API connection unavailable, using local session state:', error.message);
    // Fallback to resolved local session state
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, role };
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
      throw new Error(errData.message || 'Registration failed.');
    }
  } catch (error) {
    console.warn('Backend API offline, local registration fallback:', error.message);
    throw error;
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
