/**
 * storageService.js — LocalStorage manager for custom users, courses, trainings, and assessments.
 *
 * Provides cross-account persistence between trainers and learners:
 *  - Custom Signups & Logins for Learner & Trainer (Admin excluded from signup).
 *  - Demo credentials continue to work seamlessly with pre-seeded data.
 *  - Newly created learners have 0 initial profile data until trainers add courses.
 *  - Courses, trainings, and assessments manually added by trainers immediately reflect
 *    in learners' accounts.
 */

import { mockStats, mockOverallProgress, mockContinueCourses, mockUpcomingTrainings } from '../data/dashboardData';
import { trainerCourses as initialTrainerCourses, upcomingTrainingSessions as initialTrainerSessions } from '../data/trainerData';
import { assessments as initialAssessments } from '../data/assessmentData';

const USERS_KEY       = 'cc_users';
const CURRENT_USER_KEY = 'cc_current_user';
const COURSES_KEY     = 'cc_courses';
const TRAININGS_KEY   = 'cc_trainings';
const ASSESSMENTS_KEY = 'cc_assessments';
const ENROLLMENTS_KEY = 'cc_learner_enrollments';

// ── Demo Credential Constants ─────────────────────────────────
export const DEMO_CREDENTIALS = {
  learner: {
    email: 'learner@capacityconnect.gov.in',
    password: 'demo12345',
    name: 'Alex Johnson',
    role: 'Learner',
    department: 'Public Administration & Governance',
    isDemo: true,
  },
  trainer: {
    email: 'trainer@capacityconnect.gov.in',
    password: 'demo12345',
    name: 'Sarah Williams',
    role: 'Trainer',
    department: 'Learning & Development Division',
    specialisation: 'Leadership & Strategic Communication',
    isDemo: true,
  },
  admin: {
    email: 'admin@capacityconnect.gov.in',
    password: 'demo12345',
    name: 'Kavya Reddy',
    role: 'Admin',
    department: 'IT Administration & Capacity Building',
    isDemo: true,
  },
};

// ── Helpers ───────────────────────────────────────────────────
function readJson(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
    return fallback;
  }
}

function writeJson(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage`, e);
  }
}

// ── Initialize Default Storage If Empty ───────────────────────
export function initStorage() {
  if (!localStorage.getItem(COURSES_KEY)) {
    writeJson(COURSES_KEY, initialTrainerCourses);
  }
  if (!localStorage.getItem(TRAININGS_KEY)) {
    writeJson(TRAININGS_KEY, initialTrainerSessions);
  }
  if (!localStorage.getItem(ASSESSMENTS_KEY)) {
    writeJson(ASSESSMENTS_KEY, initialAssessments);
  }
  if (!localStorage.getItem(USERS_KEY)) {
    writeJson(USERS_KEY, []);
  }
  if (!localStorage.getItem(ENROLLMENTS_KEY)) {
    writeJson(ENROLLMENTS_KEY, {});
  }
}

// Ensure storage is initialized on script load
initStorage();

// ── User Profile Normalizer (Prevents Blank Screen crashes) ──
export function normalizeUserProfile(rawUser) {
  if (!rawUser) return null;
  const isTrainer = (rawUser.role || '').toLowerCase() === 'trainer';
  return {
    phone: rawUser.phone || '+91 98765 00000',
    organization: rawUser.organization || 'Capacity Connect Portal',
    avatarUrl: rawUser.avatarUrl || null,
    greeting: rawUser.greeting || 'Welcome',
    subtitle: rawUser.subtitle || (isTrainer
      ? 'Manage your custom courses, monitor cohorts, and evaluate assignments.'
      : 'Explore courses published by your trainers to build your skills.'),
    ...rawUser,
    skills: Array.isArray(rawUser.skills)
      ? rawUser.skills
      : (isTrainer
        ? [
            { id: 'sk-1', name: 'Curriculum Design & Pedagogy', score: 92, level: 'Advanced' },
            { id: 'sk-2', name: 'Public Sector Governance', score: 88, level: 'Advanced' },
            { id: 'sk-3', name: 'Interactive Mentorship', score: 85, level: 'Intermediate' },
          ]
        : []),
    certificates: Array.isArray(rawUser.certificates) ? rawUser.certificates : [],
    stats: Array.isArray(rawUser.stats) ? rawUser.stats : [],
  };
}

// ── User Authentication & Registration ────────────────────────
export function getUsers() {
  const users = readJson(USERS_KEY, []);
  return users.map(normalizeUserProfile);
}

/**
 * Register a new custom user (Learner or Trainer only — Admin cannot sign up)
 */
export function registerUser({ name, email, password, role, department }) {
  initStorage();
  const normalizedEmail = (email || '').trim().toLowerCase();
  const normalizedRole  = (role || 'learner').toLowerCase();

  // Admin cannot be registered via public signup
  if (normalizedRole === 'admin') {
    throw new Error('Administrator accounts cannot be created via public sign up.');
  }

  // Check demo collisions
  for (const key of Object.keys(DEMO_CREDENTIALS)) {
    if (DEMO_CREDENTIALS[key].email.toLowerCase() === normalizedEmail) {
      throw new Error('This email address is reserved for demo credentials. Please use another email.');
    }
  }

  const existingUsers = getUsers();
  const duplicate = existingUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
  if (duplicate) {
    throw new Error('An account with this email address already exists. Please sign in instead.');
  }

  const isTrainer = normalizedRole === 'trainer';
  const newUser = normalizeUserProfile({
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    password: password, // Frontend prototype storage
    role: isTrainer ? 'Trainer' : 'Learner',
    department: department ? department.trim() : 'Public Administration',
    organization: 'Capacity Connect Portal',
    greeting: 'Welcome',
    subtitle: isTrainer
      ? 'Manage your custom courses, monitor cohorts, and evaluate assignments.'
      : 'Explore courses published by your trainers to build your skills.',
    avatarUrl: null,
    phone: '+91 98765 00000',
    skills: isTrainer ? [
      { id: 'sk-1', name: 'Curriculum Design & Pedagogy', score: 92, level: 'Advanced' },
      { id: 'sk-2', name: 'Public Sector Governance', score: 88, level: 'Advanced' },
      { id: 'sk-3', name: 'Interactive Mentorship', score: 85, level: 'Intermediate' },
    ] : [],
    certificates: [],
    isCustom: true,
    createdAt: new Date().toISOString(),
  });

  const updatedUsers = [newUser, ...existingUsers];
  writeJson(USERS_KEY, updatedUsers);

  // Set as current user
  setCurrentSessionUser(newUser);
  return newUser;
}

/**
 * Authenticate login (Demo credentials or LocalStorage custom users)
 */
export function authenticateUser({ email, password, role }) {
  initStorage();
  const normalizedEmail = (email || '').trim().toLowerCase();
  const normalizedRole  = (role || 'learner').toLowerCase();

  // 1. Check Demo Credentials first
  const demoCandidate = DEMO_CREDENTIALS[normalizedRole];
  if (demoCandidate && demoCandidate.email.toLowerCase() === normalizedEmail) {
    if (password === demoCandidate.password) {
      const demoUser = normalizeUserProfile({
        ...demoCandidate,
        avatarUrl: null,
        greeting: 'Good morning',
        subtitle: normalizedRole === 'trainer'
          ? 'Track your learners, schedule sessions, and evaluate assessments.'
          : normalizedRole === 'admin'
          ? 'Oversee capacity building programs, user management, and system analytics.'
          : 'Continue building your skills and strengthening your capabilities.',
        organization: 'Capacity Connect Organization',
        isDemo: true,
        isCustom: false,
      });
      setCurrentSessionUser(demoUser);
      return { success: true, user: demoUser, isDemo: true };
    }
  }

  // 2. Check Custom Registered Users from localStorage
  const users = getUsers();
  const foundUser = users.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail &&
      u.role.toLowerCase() === normalizedRole
  );

  if (foundUser) {
    if (foundUser.password === password) {
      const normalized = normalizeUserProfile(foundUser);
      setCurrentSessionUser(normalized);
      return { success: true, user: normalized, isCustom: true };
    } else {
      return { success: false, error: 'Incorrect password for this account.' };
    }
  }

  return {
    success: false,
    error: `No ${normalizedRole} account found with that email. Please check your credentials or create an account.`,
  };
}

export function getCurrentSessionUser() {
  const raw = readJson(CURRENT_USER_KEY, null);
  return normalizeUserProfile(raw);
}

export function setCurrentSessionUser(user) {
  const normalized = normalizeUserProfile(user);
  writeJson(CURRENT_USER_KEY, normalized);
}

export function clearCurrentSession() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// ── Courses Management (Cross-Account Reflection) ─────────────
export function getAllCourses() {
  initStorage();
  return readJson(COURSES_KEY, initialTrainerCourses);
}

/**
 * Add a new course created by a trainer with complete info & named modules
 */
export function addCourse(courseData, trainerUser) {
  initStorage();
  const all = getAllCourses();

  // Normalize module list given by the trainer
  const rawModules = Array.isArray(courseData.modules) && courseData.modules.length > 0
    ? courseData.modules
    : [
        { id: `m-${Date.now()}-1`, title: 'Module 1: Foundations & Frameworks', duration: '2.5 hrs', completedBy: 0, topics: 'Core concepts and principles' },
        { id: `m-${Date.now()}-2`, title: 'Module 2: Practical Case Analysis', duration: '3.0 hrs', completedBy: 0, topics: 'Case studies and scenario evaluation' },
      ];

  const modules = rawModules.map((m, idx) => ({
    id: m.id || `mod-${Date.now()}-${idx + 1}`,
    title: (m.title || '').trim() || `Module ${idx + 1}: Core Study Topic`,
    duration: (m.duration || '').trim() || '2.5 hrs',
    topics: (m.topics || '').trim() || 'Lecture slides, exercises, and interactive evaluation.',
    completedBy: 0,
  }));

  const newCourse = {
    id: `course-${Date.now()}`,
    title: courseData.title.trim(),
    category: courseData.category || 'Professional Development',
    level: courseData.level || 'Intermediate',
    targetCompetency: courseData.targetCompetency || 'Leadership & Governance',
    description: (courseData.description || '').trim() || 'A comprehensive training curriculum designed by certified instructors to enhance practical competencies.',
    prerequisites: (courseData.prerequisites || '').trim() || 'Open to all registered learners across departments.',
    duration: courseData.duration || `${modules.length * 3} hours`,
    modulesCount: modules.length,
    modules: modules,
    trainerName: trainerUser?.name || 'Assigned Trainer',
    trainerEmail: trainerUser?.email || '',
    learners: 0,
    enrolled: Number(courseData.maxEnrolled) || 30,
    progress: 0,
    completionRate: 0,
    status: 'Active',
    statusVariant: 'success',
    lastUpdated: 'Just now',
    createdAt: new Date().toISOString(),
    isTrainerAdded: true,
  };

  const updated = [newCourse, ...all];
  writeJson(COURSES_KEY, updated);
  return newCourse;
}

/**
 * Get courses for Trainer Dashboard view
 */
export function getTrainerCourses(trainerUser) {
  const all = getAllCourses();
  if (trainerUser?.isCustom) {
    // Custom trainer: show courses created by this trainer (or all custom created courses)
    const custom = all.filter((c) => c.trainerEmail === trainerUser.email || c.isTrainerAdded);
    return custom;
  }
  // Demo trainer: show pre-seeded courses + any newly created courses
  return all;
}

/**
 * Get courses for Learner view (Dashboard & Learning Catalog)
 *
 * Rule:
 *  - In newly created learner accounts, there must NOT be any courses unless added by a trainer!
 *  - For demo learner (Alex Johnson), show demo courses + trainer added courses.
 */
export function getLearnerCourses(learnerUser) {
  const all = getAllCourses();
  const enrollments = readJson(ENROLLMENTS_KEY, {});
  const userEnrollments = learnerUser?.email ? enrollments[learnerUser.email] || {} : {};

  if (learnerUser?.isCustom) {
    // Custom learner: ONLY show courses created by trainers
    const trainerAdded = all.filter((c) => c.isTrainerAdded);
    return trainerAdded.map((c) => ({
      ...c,
      isEnrolled: !!userEnrollments[c.id],
      progress: userEnrollments[c.id]?.progress || 0,
      completedLessons: userEnrollments[c.id]?.completedLessons || 0,
      totalLessons: c.modulesCount || 4,
    }));
  }

  // Demo learner: show mock demo courses + any trainer added courses
  return all.map((c) => ({
    ...c,
    progress: c.progress !== undefined ? c.progress : 45,
    completedLessons: 3,
    totalLessons: c.modulesCount || 5,
  }));
}

/**
 * Enroll a learner into a course
 */
export function enrollLearner(learnerEmail, courseId) {
  if (!learnerEmail || !courseId) return;
  const enrollments = readJson(ENROLLMENTS_KEY, {});
  const userEnrollments = enrollments[learnerEmail] || {};
  userEnrollments[courseId] = {
    enrolledAt: new Date().toISOString(),
    progress: 10,
    completedLessons: 1,
  };
  enrollments[learnerEmail] = userEnrollments;
  writeJson(ENROLLMENTS_KEY, enrollments);

  // Update learner count on course
  const courses = getAllCourses();
  const updated = courses.map((c) => {
    if (c.id === courseId) {
      return { ...c, learners: (c.learners || 0) + 1 };
    }
    return c;
  });
  writeJson(COURSES_KEY, updated);
}

// ── Training Sessions (Workshops) ─────────────────────────────
export function getAllTrainings() {
  initStorage();
  return readJson(TRAININGS_KEY, initialTrainerSessions);
}

export function addTraining(sessionData, trainerUser) {
  initStorage();
  const all = getAllTrainings();

  const newSession = {
    id: `uts-${Date.now()}`,
    title: sessionData.title.trim(),
    date: sessionData.date,
    time: sessionData.time || '10:00 AM - 12:00 PM',
    mode: sessionData.mode || 'Online (MS Teams)',
    location: sessionData.location || 'Virtual Conference Room 1',
    participants: 0,
    maxParticipants: Number(sessionData.maxParticipants) || 30,
    status: 'Confirmed',
    statusVariant: 'success',
    trainerName: trainerUser?.name || 'Lead Trainer',
    trainerEmail: trainerUser?.email || '',
    agenda: sessionData.agenda || 'Interactive workshop session.',
    attendees: [],
    isTrainerAdded: true,
    createdAt: new Date().toISOString(),
  };

  const updated = [newSession, ...all];
  writeJson(TRAININGS_KEY, updated);
  return newSession;
}

export function getLearnerTrainings(learnerUser) {
  const all = getAllTrainings();
  if (learnerUser?.isCustom) {
    // Custom learner: only shows sessions scheduled by trainers
    return all.filter((t) => t.isTrainerAdded);
  }
  // Demo learner: show all sessions
  return all;
}

// ── Assessments & Assignments ─────────────────────────────────
export function getAllAssessments() {
  initStorage();
  return readJson(ASSESSMENTS_KEY, initialAssessments);
}

export function addAssessment(assessmentData, trainerUser) {
  initStorage();
  const all = getAllAssessments();

  const newAssessment = {
    id: `asmnt-${Date.now()}`,
    title: assessmentData.title.trim(),
    course: assessmentData.course || 'Core Skills',
    questions: Number(assessmentData.questions) || 10,
    duration: Number(assessmentData.duration) || 20,
    passingScore: Number(assessmentData.passingScore) || 70,
    difficulty: assessmentData.difficulty || 'Intermediate',
    status: 'available',
    competency: assessmentData.competency || 'Leadership & Strategy',
    description: assessmentData.description || 'Validates core competencies and practical application.',
    trainerName: trainerUser?.name || 'Course Instructor',
    trainerEmail: trainerUser?.email || '',
    isTrainerAdded: true,
    createdAt: new Date().toISOString(),
  };

  const updated = [newAssessment, ...all];
  writeJson(ASSESSMENTS_KEY, updated);
  return newAssessment;
}

export function getLearnerAssessments(learnerUser) {
  const all = getAllAssessments();
  if (learnerUser?.isCustom) {
    // Custom learner: show assessments created by trainers (or if none, empty array)
    return all.filter((a) => a.isTrainerAdded);
  }
  // Demo learner: show all initial demo assessments + trainer added assessments
  return all;
}

// ── Learner Dashboard Dynamic Stats ───────────────────────────
export function getLearnerDashboardData(learnerUser) {
  if (learnerUser?.isCustom) {
    const availableCourses = getLearnerCourses(learnerUser);
    const enrolledCourses  = availableCourses.filter((c) => c.isEnrolled);

    const stats = [
      {
        id: 'enrolled',
        label: 'Enrolled Courses',
        value: enrolledCourses.length,
        unit: '',
        change: enrolledCourses.length > 0 ? `${enrolledCourses.length} active` : 'No courses yet',
        icon: 'learning',
        color: 'blue',
      },
      {
        id: 'completed',
        label: 'Courses Completed',
        value: 0,
        unit: '',
        change: '0% completion',
        icon: 'check',
        color: 'emerald',
      },
      {
        id: 'progress',
        label: 'Overall Progress',
        value: enrolledCourses.length > 0 ? 10 : 0,
        unit: '%',
        change: enrolledCourses.length > 0 ? 'Just started' : 'Pending enrollment',
        icon: 'chart',
        color: 'violet',
      },
      {
        id: 'certificates',
        label: 'Certificates Earned',
        value: 0,
        unit: '',
        change: 'Complete courses to earn',
        icon: 'assessment',
        color: 'amber',
      },
    ];

    const overallProgress = {
      percentage: enrolledCourses.length > 0 ? 10 : 0,
      completedModules: 0,
      totalModules: enrolledCourses.reduce((acc, c) => acc + (c.modulesCount || 4), 0),
      hoursLearned: 0,
      message: availableCourses.length > 0
        ? 'Your trainers have added courses! Enroll in a course below to begin.'
        : 'Welcome! Your dashboard will activate when your trainers publish courses.',
    };

    return {
      stats,
      overallProgress,
      courses: availableCourses,
      trainings: getLearnerTrainings(learnerUser),
    };
  }

  // Demo user: return rich pre-seeded data
  return {
    stats: mockStats,
    overallProgress: mockOverallProgress,
    courses: mockContinueCourses,
    trainings: mockUpcomingTrainings,
  };
}
