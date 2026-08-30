import { createContext, useState, useContext, useEffect } from 'react';
import { profileData } from '../data/profileData';
import {
  getCurrentSessionUser,
  setCurrentSessionUser,
  clearCurrentSession,
  registerUser as storageRegisterUser,
  authenticateUser as storageAuthenticateUser,
  DEMO_CREDENTIALS,
} from '../services/storageService';
import {
  loginUser as apiLoginUser,
  registerUser as apiRegisterUser,
} from '../services/authService';

const UserContext = createContext();

export const ROLE_PROFILES = {
  learner: {
    ...profileData,
    name: 'Alex Johnson',
    role: 'Learner',
    greeting: 'Good morning',
    subtitle: 'Continue building your skills and strengthening your capabilities.',
    department: 'Public Administration & Governance',
    email: DEMO_CREDENTIALS.learner.email,
    phone: '+91 98765 43210',
    avatarUrl: null,
    organization: 'Capacity Connect Organization',
    isDemo: true,
    isCustom: false,
  },
  trainer: {
    ...profileData,
    name: 'Sarah Williams',
    role: 'Trainer',
    greeting: 'Welcome back',
    subtitle: 'Manage your courses, track learner cohorts, and evaluate assessments.',
    department: 'Learning & Development Division',
    email: DEMO_CREDENTIALS.trainer.email,
    phone: '+91 98123 45678',
    avatarUrl: null,
    organization: 'Capacity Connect Training Institute',
    specialisation: 'Leadership & Communication',
    isDemo: true,
    isCustom: false,
  },
  admin: {
    ...profileData,
    name: 'Kavya Reddy',
    role: 'Admin',
    greeting: 'Welcome back',
    subtitle: 'Oversee capacity building programs, user management, and system analytics.',
    department: 'IT Administration & Capacity Building',
    email: DEMO_CREDENTIALS.admin.email,
    phone: '+91 99887 76655',
    avatarUrl: null,
    organization: 'National Capacity Building Commission',
    isDemo: true,
    isCustom: false,
  },
};

export function UserProvider({ children }) {
  // Initialize from session stored in localStorage, or fallback to default
  const [user, setUser] = useState(() => {
    const saved = getCurrentSessionUser();
    if (saved) return saved;
    return ROLE_PROFILES.learner;
  });

  const updateUser = (newDetails) => {
    setUser((prev) => {
      const updated = { ...prev, ...newDetails };
      setCurrentSessionUser(updated);
      return updated;
    });
  };

  /**
   * Switch active user role (used in role previews)
   */
  const switchRole = (roleName) => {
    const key = (roleName || 'learner').toLowerCase();
    const targetProfile = ROLE_PROFILES[key] || ROLE_PROFILES.learner;
    setUser(targetProfile);
    setCurrentSessionUser(targetProfile);

    if (key === 'trainer') return '/trainer';
    if (key === 'admin') return '/admin';
    return '/dashboard';
  };

  /**
   * Log in with custom or demo credentials via storageService
   */
  const loginWithCredentials = async ({ email, password, role }) => {
    // 1. Try backend API first
    try {
      const apiResult = await apiLoginUser({ email, password, role });
      if (apiResult.success && apiResult.user) {
        // Backend returned a real user — merge into local session
        const normalized = { ...apiResult.user, isCustom: true, isDemo: false };
        setUser(normalized);
        setCurrentSessionUser(normalized);
        const key = (normalized.role || 'learner').toLowerCase();
        if (key === 'trainer') return '/trainer';
        if (key === 'admin') return '/admin';
        return '/dashboard';
      }
    } catch (_) {
      // Backend offline — fall through to localStorage
    }

    // 2. Fallback: localStorage (demo credentials + previously registered users)
    const result = storageAuthenticateUser({ email, password, role });
    if (!result.success) {
      throw new Error(result.error || 'Authentication failed');
    }
    setUser(result.user);
    const key = (result.user.role || 'learner').toLowerCase();
    if (key === 'trainer') return '/trainer';
    if (key === 'admin') return '/admin';
    return '/dashboard';
  };

  /**
   * Register a new account (Learner or Trainer only — Admin excluded)
   */
  const registerNewAccount = async ({ name, email, password, role, department }) => {
    // 1. Try to register on the backend API
    try {
      const apiResult = await apiRegisterUser({ name, email, password, role, department });
      if (apiResult.success && apiResult.user) {
        // Successfully saved to MySQL — also save locally for offline use
        const normalized = { ...apiResult.user, isCustom: true, isDemo: false };
        await storageRegisterUser({ name, email, password, role, department });
        setUser(normalized);
        setCurrentSessionUser(normalized);
        const key = (normalized.role || 'learner').toLowerCase();
        if (key === 'trainer') return '/trainer';
        return '/dashboard';
      }
    } catch (_) {
      // Backend offline — fall through to localStorage-only registration
    }

    // 2. Fallback: localStorage only (backend is down)
    const registeredUser = await storageRegisterUser({ name, email, password, role, department });
    setUser(registeredUser);
    const key = (registeredUser.role || 'learner').toLowerCase();
    if (key === 'trainer') return '/trainer';
    return '/dashboard';
  };

  /**
   * Logout user and reset session
   */
  const logout = () => {
    clearCurrentSession();
    setUser(ROLE_PROFILES.learner);
    return '/login';
  };

  /**
   * Helper to get current role's dashboard path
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
        loginWithCredentials,
        registerNewAccount,
        logout,
        getRoleDashboard,
        ROLE_PROFILES,
        DEMO_CREDENTIALS,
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
