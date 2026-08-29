import { createContext, useState, useContext } from 'react';
import { profileData } from '../data/profileData';

const UserContext = createContext();

export const ROLE_PROFILES = {
  learner: {
    ...profileData,
    name: 'Alex Johnson',
    role: 'Learner',
    greeting: 'Good morning',
    subtitle: 'Continue building your skills and strengthening your capabilities.',
    department: 'Public Administration & Governance',
    email: 'alex.johnson@gov.in',
    phone: '+91 98765 43210',
    avatarUrl: null,
    organization: 'Capacity Connect Organization',
  },
  trainer: {
    ...profileData,
    name: 'Sarah Williams',
    role: 'Trainer',
    greeting: 'Welcome back',
    subtitle: 'Manage your courses, track learner cohorts, and evaluate assessments.',
    department: 'Learning & Development Division',
    email: 's.williams@gov.in',
    phone: '+91 98123 45678',
    avatarUrl: null,
    organization: 'Capacity Connect Training Institute',
    specialisation: 'Leadership & Communication',
  },
  admin: {
    ...profileData,
    name: 'Kavya Reddy',
    role: 'Admin',
    greeting: 'Welcome back',
    subtitle: 'Oversee capacity building programs, user management, and system analytics.',
    department: 'IT Administration & Capacity Building',
    email: 'kavya.reddy@gov.in',
    phone: '+91 99887 76655',
    avatarUrl: null,
    organization: 'National Capacity Building Commission',
  },
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(ROLE_PROFILES.learner);

  const updateUser = (newDetails) => {
    setUser((prev) => ({ ...prev, ...newDetails }));
  };

  /**
   * Switch the current active user role
   * @param {'learner' | 'trainer' | 'admin' | 'Learner' | 'Trainer' | 'Admin'} roleName
   * @returns {string} Target dashboard path
   */
  const switchRole = (roleName) => {
    const key = (roleName || 'learner').toLowerCase();
    const targetProfile = ROLE_PROFILES[key] || ROLE_PROFILES.learner;
    setUser(targetProfile);

    if (key === 'trainer') return '/trainer';
    if (key === 'admin') return '/admin';
    return '/dashboard';
  };

  /**
   * Log in with a specific role
   * @param {string} roleName
   * @param {string} [customEmail]
   * @returns {string} Target dashboard path
   */
  const loginWithRole = (roleName, customEmail) => {
    const key = (roleName || 'learner').toLowerCase();
    const baseProfile = ROLE_PROFILES[key] || ROLE_PROFILES.learner;
    const finalProfile = customEmail ? { ...baseProfile, email: customEmail } : baseProfile;
    setUser(finalProfile);

    if (key === 'trainer') return '/trainer';
    if (key === 'admin') return '/admin';
    return '/dashboard';
  };

  /**
   * Logout user and return redirection destination
   * @returns {string} Target path (/login)
   */
  const logout = () => {
    setUser(ROLE_PROFILES.learner);
    return '/login';
  };

  /**
   * Helper to get current role's dashboard path
   * @param {string} [roleName]
   * @returns {string}
   */
  const getRoleDashboard = (roleName) => {
    const key = (roleName || user?.role || 'learner').toLowerCase();
    if (key === 'trainer') return '/trainer';
    if (key === 'admin') return '/admin';
    return '/dashboard';
  };

  return (
    <UserContext.Provider
      value={{
        user,
        updateUser,
        switchRole,
        loginWithRole,
        logout,
        getRoleDashboard,
        ROLE_PROFILES,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
