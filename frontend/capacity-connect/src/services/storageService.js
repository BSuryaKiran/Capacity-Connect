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
import { assessments as initialAssessments, assessmentQuestions } from '../data/assessmentData';
import {
  apiGetAllCourses,
  apiCreateCourse,
  apiEnrollInCourse,
  apiGetAllTrainings,
  apiCreateTraining,
  apiRegisterForTraining,
  apiGetAllAssessments,
  apiGetAssessmentById,
  apiCreateAssessment,
  apiSubmitAssessment,
  apiGetAssessmentResults,
  apiRegisterUser,
  apiGetAllUsers,
  apiApproveUser,
  apiUpdateUserRole,
  apiGetAnnouncements,
  apiPublishAnnouncement,
  apiGetLibraryResources,
  apiAddLibraryResource,
  apiSubmitFeedback,
  apiGetAllFeedback,
  apiGetFeedbackForCourse,
  apiDeleteCourse,
  apiDeleteTraining,
  apiDeleteAssessment,
  apiDeleteAnnouncement,
  apiDeleteLibraryResource,
  apiDeleteUser,
} from './apiService';

const USERS_KEY       = 'cc_users';
const CURRENT_USER_KEY = 'cc_current_user';
const COURSES_KEY     = 'cc_courses';
const TRAININGS_KEY   = 'cc_trainings';
const ASSESSMENTS_KEY = 'cc_assessments';
const RESULTS_KEY     = 'cc_assessment_results';
const ENROLLMENTS_KEY = 'cc_learner_enrollments';
const FEEDBACK_KEY    = 'cc_course_feedback';
const LIBRARY_KEY     = 'cc_trainer_library';
const HOMEPAGE_ANNOUNCEMENTS_KEY = 'cc_homepage_announcements';

// Default initial quiz results visible across Learner, Trainer, and Admin
const INITIAL_ASSESSMENT_RESULTS = [
  {
    id: 'res-1',
    assessmentId: 'asmnt-1',
    assessmentTitle: 'Leadership Fundamentals Assessment',
    course: 'Leadership Fundamentals',
    learnerName: 'Alex Johnson',
    learnerEmail: 'learner@capacityconnect.gov.in',
    trainerName: 'Sarah Williams',
    score: 80,
    passingScore: 70,
    passed: true,
    totalQuestions: 5,
    correctCount: 4,
    submittedAt: 'Aug 29, 2026',
    questionDetails: [
      {
        question: 'Which leadership style is most effective for a team of highly skilled experts?',
        type: 'single',
        learnerSelected: ['Delegative — empower team members to make decisions'],
        correctAnswers: ['Delegative — empower team members to make decisions'],
        isCorrect: true,
      },
      {
        question: 'What is the primary purpose of a team vision statement?',
        type: 'single',
        learnerSelected: ['To align team members towards a shared future direction'],
        correctAnswers: ['To align team members towards a shared future direction'],
        isCorrect: true,
      },
      {
        question: 'Which key competencies support conflict resolution in public administration?',
        type: 'multiple',
        learnerSelected: ['Active empathetic listening', 'Impartial statutory mediation'],
        correctAnswers: ['Active empathetic listening', 'Impartial statutory mediation'],
        isCorrect: true,
      },
      {
        question: 'When managing a conflict between two team members, a leader should first:',
        type: 'single',
        learnerSelected: ['Listen to both parties separately before facilitating dialogue'],
        correctAnswers: ['Listen to both parties separately before facilitating dialogue'],
        isCorrect: true,
      },
      {
        question: 'Which document establishes civil service code of conduct guidelines?',
        type: 'single',
        learnerSelected: ['Internal departmental memorandum'],
        correctAnswers: ['Central Civil Services (Conduct) Rules'],
        isCorrect: false,
      },
    ],
  },
  {
    id: 'res-2',
    assessmentId: 'asmnt-5',
    assessmentTitle: 'Digital Governance Readiness Assessment',
    course: 'Digital Transformation in Public Services',
    learnerName: 'Priya Sharma',
    learnerEmail: 'priya.sharma@gov.in',
    trainerName: 'Priya Nair',
    score: 92,
    passingScore: 70,
    passed: true,
    totalQuestions: 5,
    correctCount: 5,
    submittedAt: 'Aug 28, 2026',
    questionDetails: [],
  },
  {
    id: 'res-3',
    assessmentId: 'asmnt-3',
    assessmentTitle: 'Project Management Competency Check',
    course: 'Project Management Essentials',
    learnerName: 'Rahul Verma',
    learnerEmail: 'rahul.verma@gov.in',
    trainerName: 'Sarah Williams',
    score: 65,
    passingScore: 70,
    passed: false,
    totalQuestions: 5,
    correctCount: 3,
    submittedAt: 'Aug 27, 2026',
    questionDetails: [],
  },
];

// Default initial resources in the Trainer Library
const INITIAL_LIBRARY_RESOURCES = [
  {
    id: 'lib-1',
    title: 'Recorded Masterclass: Principles of Digital Governance & AI',
    type: 'Recorded Lecture',
    format: 'Video (48 mins)',
    course: 'Digital Governance',
    trainerName: 'Sarah Williams',
    uploadedAt: '2 days ago',
    url: 'https://capacityconnect.gov.in/resources/video-lecture-dg-101.mp4',
    description: 'A deep-dive video lecture covering citizen-centric portal architectures, data privacy acts, and API integration standards.',
  },
  {
    id: 'lib-2',
    title: 'Presentation Slides: Administrative Ethics & Public Accountability',
    type: 'Presentation',
    format: 'PDF Deck (34 Slides)',
    course: 'Leadership Fundamentals',
    trainerName: 'Sarah Williams',
    uploadedAt: '3 days ago',
    url: 'https://capacityconnect.gov.in/resources/ethics-presentation.pdf',
    description: 'Executive presentation deck explaining conflict of interest resolutions, transparency guidelines, and case study frameworks.',
  },
  {
    id: 'lib-3',
    title: 'Comprehensive Study Guide: Public Procurement & Financial Audits',
    type: 'Study Material',
    format: 'Document (PDF, 42 pages)',
    course: 'Public Policy & Law',
    trainerName: 'Dr. Rajesh Varma',
    uploadedAt: '1 week ago',
    url: 'https://capacityconnect.gov.in/resources/procurement-guide.pdf',
    description: 'Detailed reading material on tender evaluation algorithms, statutory compliance, and vigilance compliance metrics.',
  },
];

// Default Homepage Announcements
const INITIAL_HOMEPAGE_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: 'National Digital Capacity Building Initiative 2026 Live',
    content: 'All central and state government department officers can now enroll in verified competency programs and receive accredited digital certificates.',
    priority: 'High',
    date: 'August 28, 2026',
    author: 'Administrator Office',
  },
  {
    id: 'ann-2',
    title: 'New Executive Leadership Cohort Announced',
    content: 'Registrations are now open for the Q4 Strategic Leadership & Public Policy cohort. Mentored by accredited institutional trainers.',
    priority: 'Medium',
    date: 'August 26, 2026',
    author: 'National Capacity Building Commission',
  },
];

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
  if (!localStorage.getItem(LIBRARY_KEY)) {
    writeJson(LIBRARY_KEY, INITIAL_LIBRARY_RESOURCES);
  }
  if (!localStorage.getItem(FEEDBACK_KEY)) {
    writeJson(FEEDBACK_KEY, []);
  }
  if (!localStorage.getItem(HOMEPAGE_ANNOUNCEMENTS_KEY)) {
    writeJson(HOMEPAGE_ANNOUNCEMENTS_KEY, INITIAL_HOMEPAGE_ANNOUNCEMENTS);
  }
  if (!localStorage.getItem(RESULTS_KEY)) {
    writeJson(RESULTS_KEY, INITIAL_ASSESSMENT_RESULTS);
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
    qualifications: rawUser.qualifications || (isTrainer
      ? 'Ph.D. in Public Administration, National Governance Institute'
      : 'Bachelor of Arts in Political Science & Governance, Delhi University'),
    workExperience: rawUser.workExperience || (isTrainer
      ? '8 years Senior Training Consultant, Civil Services Capacity Academy'
      : '3 years Assistant Administrative Officer, Ministry of Personnel'),
    interests: rawUser.interests || (isTrainer
      ? 'Executive Leadership, Strategic Communication, Policy Analysis'
      : 'Digital Governance, Public Policy, Data-Driven Decision Making'),
    status: rawUser.status || 'Active',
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
 * Register a new custom user (Learner/Trainee or Trainer only — Admin cannot sign up)
 */
export async function registerUser({ name, email, password, role, department, qualifications, workExperience, interests }) {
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
    qualifications: qualifications || (isTrainer ? 'M.A. in Public Policy' : 'B.A. in Public Administration'),
    workExperience: workExperience || (isTrainer ? '5+ years Training Specialist' : '2 years Civil Service Analyst'),
    interests: interests || 'Digital Governance, Public Administration, Leadership',
    status: 'Active',
    skills: isTrainer ? [
      { id: 'sk-1', name: 'Curriculum Design & Pedagogy', score: 92, level: 'Advanced' },
      { id: 'sk-2', name: 'Public Sector Governance', score: 88, level: 'Advanced' },
      { id: 'sk-3', name: 'Interactive Mentorship', score: 85, level: 'Intermediate' },
    ] : [],
    certificates: [],
    isCustom: true,
    createdAt: new Date().toISOString(),
  });

  // Backend API sync
  try {
    await apiRegisterUser({
      name: name.trim(),
      email: normalizedEmail,
      password: password,
      role: isTrainer ? 'Trainer' : 'Learner',
      department: department ? department.trim() : 'Public Administration',
      qualifications,
      workExperience,
      interests,
    });
  } catch (err) {
    console.warn('[registerUser] Backend error, stored locally:', err);
  }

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
export async function addCourse(courseData, trainerUser) {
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

  try {
    const apiCourse = await apiCreateCourse(courseData, trainerUser?.email);
    if (apiCourse) {
      const merged = { ...newCourse, ...apiCourse, isTrainerAdded: true };
      writeJson(COURSES_KEY, [merged, ...all]);
      return merged;
    }
  } catch (err) {
    console.warn('[addCourse] Backend error, using local storage:', err);
  }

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

export async function addTraining(sessionData, trainerUser) {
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

  try {
    const apiSession = await apiCreateTraining(sessionData, trainerUser?.email);
    if (apiSession) {
      const merged = { ...newSession, ...apiSession, isTrainerAdded: true };
      writeJson(TRAININGS_KEY, [merged, ...all]);
      return merged;
    }
  } catch (err) {
    console.warn('[addTraining] Backend error, using local storage:', err);
  }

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
  const all = readJson(ASSESSMENTS_KEY, initialAssessments);
  return all.map((a) => {
    const questionsList = Array.isArray(a.questions) && a.questions.length > 0
      ? a.questions
      : (assessmentQuestions[a.id] || []);
    const count = questionsList.length || (typeof a.questions === 'number' ? a.questions : (a.questionsCount || 10));
    return {
      ...a,
      questionsCount: count,
      questions: questionsList,
    };
  });
}

export function getAssessmentById(id) {
  const all = getAllAssessments();
  const found = all.find((a) => String(a.id) === String(id));
  if (!found) return null;

  // Retrieve and normalize question set
  const rawQuestions = (found.questions && found.questions.length > 0)
    ? found.questions
    : (assessmentQuestions[id] || assessmentQuestions[String(id)] || []);

  const normalizedQuestions = rawQuestions.map((q, idx) => {
    const isMulti = q.type === 'multiple' || (Array.isArray(q.correctIndices) && q.correctIndices.length > 1);
    const correctIndices = Array.isArray(q.correctIndices)
      ? q.correctIndices
      : (q.correctIndex !== undefined ? [Number(q.correctIndex)] : [0]);

    return {
      id: q.id || `q-${idx + 1}`,
      question: q.question || q.text || `Question ${idx + 1}`,
      type: isMulti ? 'multiple' : 'single',
      options: (q.options || []).map((opt) => (typeof opt === 'string' ? opt : opt.text)),
      correctIndices,
      explanation: q.explanation || '',
    };
  });

  return {
    ...found,
    questions: normalizedQuestions,
    questionsCount: normalizedQuestions.length,
  };
}

export async function addAssessment(assessmentData, trainerUser) {
  initStorage();
  const all = getAllAssessments();

  // Normalize questions & options created by trainer
  const customQuestions = (assessmentData.questions || []).map((q, idx) => {
    const isMulti = q.type === 'multiple' || (Array.isArray(q.correctIndices) && q.correctIndices.length > 1);
    const options = (q.options || []).map((opt) => (typeof opt === 'string' ? opt.trim() : (opt.text || '').trim()));
    const correctIndices = Array.isArray(q.correctIndices)
      ? q.correctIndices.map(Number)
      : (q.correctIndex !== undefined ? [Number(q.correctIndex)] : [0]);

    return {
      id: q.id || `q-${Date.now()}-${idx + 1}`,
      question: (q.question || q.text || '').trim(),
      type: isMulti ? 'multiple' : 'single',
      options: options.length > 0 ? options : ['Option A', 'Option B'],
      correctIndices: correctIndices.length > 0 ? correctIndices : [0],
      explanation: (q.explanation || '').trim(),
    };
  });

  const newAssessment = {
    id: `asmnt-${Date.now()}`,
    title: assessmentData.title.trim(),
    course: assessmentData.course || 'Core Skills',
    questionsCount: customQuestions.length || 1,
    questions: customQuestions,
    duration: Number(assessmentData.duration) || 20,
    passingScore: Number(assessmentData.passingScore) || 70,
    difficulty: assessmentData.difficulty || 'Intermediate',
    status: 'available',
    competency: assessmentData.competency || 'Leadership & Strategy',
    description: (assessmentData.description || '').trim() || 'Evaluates competencies and practical application.',
    dueDate: assessmentData.dueDate || '2026-09-15',
    format: assessmentData.format || 'MCQ Questionnaire',
    trainerName: trainerUser?.name || 'Course Instructor',
    trainerEmail: trainerUser?.email || '',
    isTrainerAdded: true,
    createdAt: new Date().toISOString(),
  };

  // Try backend API first
  try {
    const apiAsmnt = await apiCreateAssessment({
      ...assessmentData,
      questions: customQuestions,
    }, trainerUser?.email);
    if (apiAsmnt) {
      const merged = { ...newAssessment, ...apiAsmnt, isTrainerAdded: true };
      if (!merged.questions || merged.questions.length === 0) {
        merged.questions = customQuestions;
      }
      writeJson(ASSESSMENTS_KEY, [merged, ...all]);
      return merged;
    }
  } catch (_) { /* fall through */ }

  const updated = [newAssessment, ...all];
  writeJson(ASSESSMENTS_KEY, updated);
  return newAssessment;
}

export function getLearnerAssessments(learnerUser) {
  const all = getAllAssessments();
  if (learnerUser?.isCustom) {
    return all.filter((a) => a.isTrainerAdded);
  }
  return all;
}

// ── Assessment Results Storage (Learner, Trainer, Admin) ───────
export function getAllAssessmentResults() {
  initStorage();
  return readJson(RESULTS_KEY, INITIAL_ASSESSMENT_RESULTS);
}

export function getLearnerAssessmentResults(learnerEmail) {
  const all = getAllAssessmentResults();
  if (!learnerEmail) return all;
  return all.filter((r) => (r.learnerEmail || '').toLowerCase() === learnerEmail.toLowerCase());
}

export function getTrainerAssessmentResults(trainerUser) {
  const all = getAllAssessmentResults();
  if (!trainerUser) return all;
  const trainerName = (trainerUser.name || '').toLowerCase();
  const trainerEmail = (trainerUser.email || '').toLowerCase();
  return all.filter((r) =>
    (r.trainerName && r.trainerName.toLowerCase().includes(trainerName)) ||
    (r.trainerEmail && r.trainerEmail.toLowerCase().includes(trainerEmail)) ||
    r.trainerName === 'Sarah Williams' // demo fallback
  );
}

export async function saveAssessmentResult(resultData) {
  initStorage();
  const all = getAllAssessmentResults();
  const score = Number(resultData.score) || 0;
  const passingScore = Number(resultData.passingScore) || 70;
  const passed = score >= passingScore;

  const newResult = {
    id: `res-${Date.now()}`,
    assessmentId: resultData.assessmentId,
    assessmentTitle: resultData.assessmentTitle,
    course: resultData.course || 'Public Service Skills',
    learnerName: resultData.learnerName || 'Alex Johnson',
    learnerEmail: resultData.learnerEmail || 'learner@capacityconnect.gov.in',
    trainerName: resultData.trainerName || 'Sarah Williams',
    trainerEmail: resultData.trainerEmail || '',
    score,
    passingScore,
    passed,
    totalQuestions: Number(resultData.totalQuestions) || 1,
    correctCount: Number(resultData.correctCount) || 0,
    submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    questionDetails: resultData.questionDetails || [],
  };

  // Try backend API
  try {
    await apiSubmitAssessment({
      assessmentId: resultData.assessmentId,
      assessmentTitle: resultData.assessmentTitle,
      course: resultData.course || 'Public Service Skills',
      learnerEmail: resultData.learnerEmail,
      learnerName: resultData.learnerName,
      trainerName: resultData.trainerName,
      trainerEmail: resultData.trainerEmail,
      score,
      passingScore,
      passed,
      totalQuestions: Number(resultData.totalQuestions) || 1,
      correctCount: Number(resultData.correctCount) || 0,
      answers: resultData.answers || {},
    });
  } catch (_) { /* offline fallback */ }

  const updatedResults = [newResult, ...all];
  writeJson(RESULTS_KEY, updatedResults);

  // Update status in assessments list
  const allAssessments = readJson(ASSESSMENTS_KEY, initialAssessments);
  const updatedAssessments = allAssessments.map((a) => {
    if (String(a.id) === String(resultData.assessmentId)) {
      return { ...a, status: 'completed', score };
    }
    return a;
  });
  writeJson(ASSESSMENTS_KEY, updatedAssessments);

  return newResult;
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

// ── Course & Training Feedback (Trainee Requirement) ──────────
export function getAllFeedback() {
  initStorage();
  return readJson(FEEDBACK_KEY, []);
}

export async function submitCourseFeedback({ courseId, courseTitle, learnerName, rating, feedbackText, contentRelevance }) {
  initStorage();
  const all = getAllFeedback();
  const newFeedback = {
    id: `fb-${Date.now()}`,
    courseId,
    courseTitle: courseTitle || 'Course Feedback',
    learnerName: learnerName || 'Anonymous Trainee',
    rating: Number(rating) || 5,
    contentRelevance: contentRelevance || 'Extremely Relevant',
    feedbackText: (feedbackText || '').trim(),
    submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  };

  try {
    const apiFb = await apiSubmitFeedback({ courseId, courseTitle, learnerName, rating, feedbackText, contentRelevance });
    if (apiFb) {
      const merged = { ...newFeedback, ...apiFb };
      writeJson(FEEDBACK_KEY, [merged, ...all]);
      return merged;
    }
  } catch (err) {
    console.warn('[submitCourseFeedback] Backend error, using local storage:', err);
  }

  writeJson(FEEDBACK_KEY, [newFeedback, ...all]);
  return newFeedback;
}

export function getCourseFeedback(courseId) {
  const all = getAllFeedback();
  return courseId ? all.filter((f) => f.courseId === courseId) : all;
}

// ── Trainer Resource Library (Trainer Upload & Trainee Access) ─
export function getTrainerLibrary() {
  initStorage();
  return readJson(LIBRARY_KEY, INITIAL_LIBRARY_RESOURCES);
}

export async function addTrainerLibraryResource(resourceData, trainerUser) {
  initStorage();
  const all = getTrainerLibrary();
  const newResource = {
    id: `lib-${Date.now()}`,
    title: resourceData.title.trim(),
    type: resourceData.type || 'Recorded Lecture',
    format: resourceData.format || 'Video (MP4)',
    course: resourceData.course || 'Core Skills',
    trainerName: trainerUser?.name || 'Lead Trainer',
    uploadedAt: 'Just now',
    url: resourceData.url || 'https://capacityconnect.gov.in/resources/sample.pdf',
    description: (resourceData.description || '').trim() || 'Instructional material uploaded by course trainer for trainee reference.',
  };

  try {
    const apiRes = await apiAddLibraryResource(resourceData, trainerUser?.email);
    if (apiRes) {
      const merged = { ...newResource, ...apiRes };
      writeJson(LIBRARY_KEY, [merged, ...all]);
      return merged;
    }
  } catch (err) {
    console.warn('[addTrainerLibraryResource] Backend error, using local storage:', err);
  }

  writeJson(LIBRARY_KEY, [newResource, ...all]);
  return newResource;
}

// ── Homepage Announcements (Admin Publishing) ─────────────────
export function getHomepageAnnouncements() {
  initStorage();
  return readJson(HOMEPAGE_ANNOUNCEMENTS_KEY, INITIAL_HOMEPAGE_ANNOUNCEMENTS);
}

export async function publishHomepageAnnouncement({ title, content, priority, author }) {
  initStorage();
  const all = getHomepageAnnouncements();
  const newAnn = {
    id: `ann-${Date.now()}`,
    title: title.trim(),
    content: (content || title).trim(),
    priority: priority || 'Medium',
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    author: author || 'Platform Administrator',
  };

  // Try backend API first
  try {
    const apiAnn = await apiPublishAnnouncement({ title, content: content || title, priority, author });
    if (apiAnn) {
      const merged = { ...newAnn, ...apiAnn };
      writeJson(HOMEPAGE_ANNOUNCEMENTS_KEY, [merged, ...all]);
      return merged;
    }
  } catch (_) { /* fall through */ }

  writeJson(HOMEPAGE_ANNOUNCEMENTS_KEY, [newAnn, ...all]);
  return newAnn;
}

// ── User Approval & Role Management (Admin Requirement) ────────
export function getPlatformUsers() {
  initStorage();
  const customUsers = getUsers();
  // Return custom users and demo users
  return customUsers;
}

export function approveUser(userId) {
  const users = getUsers();
  const updated = users.map((u) => (u.id === userId ? { ...u, status: 'Active' } : u));
  writeJson(USERS_KEY, updated);
}

export function updateUserRole(userId, newRole) {
  const users = getUsers();
  const updated = users.map((u) => (u.id === userId ? { ...u, role: newRole } : u));
  writeJson(USERS_KEY, updated);
}

// ── Competency Mapping for Suitable Trainer Identification ─────
export const TRAINER_COMPETENCY_MAPPING = [
  {
    subject: 'Leadership & Strategic Governance',
    trainers: [
      { name: 'Sarah Williams', rating: 4.9, experience: '8 yrs', department: 'Leadership Academy', available: true },
      { name: 'Dr. Rajesh Varma', rating: 4.8, experience: '12 yrs', department: 'Public Policy', available: true },
    ],
  },
  {
    subject: 'Digital Transformation & AI in Public Service',
    trainers: [
      { name: 'Priya Nair', rating: 4.9, experience: '6 yrs', department: 'Digital India Mission', available: true },
      { name: 'Ananya Sharma', rating: 4.7, experience: '7 yrs', department: 'Urban Digital Lab', available: false },
    ],
  },
  {
    subject: 'Public Financial Management & Budget Audits',
    trainers: [
      { name: 'Dr. Rajesh Varma', rating: 4.9, experience: '12 yrs', department: 'Finance Division', available: true },
      { name: 'Vikram Mehta', rating: 4.6, experience: '5 yrs', department: 'Audit Bureau', available: true },
    ],
  },
  {
    subject: 'Citizen Stakeholder Communication & Reporting',
    trainers: [
      { name: 'Sarah Williams', rating: 4.9, experience: '8 yrs', department: 'Public Relations', available: true },
      { name: 'Priya Nair', rating: 4.7, experience: '6 yrs', department: 'Citizen Outreach', available: true },
    ],
  },
];

export function getSuitableTrainersForCompetency(competencyName) {
  const match = TRAINER_COMPETENCY_MAPPING.find(
    (m) => m.subject.toLowerCase().includes((competencyName || '').toLowerCase()) ||
           (competencyName || '').toLowerCase().includes(m.subject.toLowerCase())
  );
  return match ? match.trainers : TRAINER_COMPETENCY_MAPPING[0].trainers;
}

// ── DELETE Operations (Backend-first + localStorage cleanup) ──────

export async function deleteCourse(courseId) {
  try { await apiDeleteCourse(courseId); } catch (_) { /* offline fallback */ }
  const courses = getAllCourses();
  writeJson(COURSES_KEY, courses.filter((c) => String(c.id) !== String(courseId)));
}

export async function deleteTraining(trainingId) {
  try { await apiDeleteTraining(trainingId); } catch (_) { /* offline fallback */ }
  const trainings = getAllTrainings();
  writeJson(TRAININGS_KEY, trainings.filter((t) => String(t.id) !== String(trainingId)));
}

export async function deleteAssessment(assessmentId) {
  try { await apiDeleteAssessment(assessmentId); } catch (_) { /* offline fallback */ }
  const all = readJson(ASSESSMENTS_KEY, initialAssessments);
  writeJson(ASSESSMENTS_KEY, all.filter((a) => String(a.id) !== String(assessmentId)));
}

export async function deleteAnnouncement(announcementId) {
  try { await apiDeleteAnnouncement(announcementId); } catch (_) { /* offline fallback */ }
  const all = getHomepageAnnouncements();
  writeJson(HOMEPAGE_ANNOUNCEMENTS_KEY, all.filter((a) => String(a.id) !== String(announcementId)));
}

export async function deleteLibraryResource(resourceId) {
  try { await apiDeleteLibraryResource(resourceId); } catch (_) { /* offline fallback */ }
  const all = getTrainerLibrary();
  writeJson(LIBRARY_KEY, all.filter((r) => String(r.id) !== String(resourceId)));
}

// ── Backend-first SYNC helpers (call on component mount) ─────────
// Each syncs the localStorage cache with live MySQL data.

export async function syncCoursesFromBackend() {
  try {
    const data = await apiGetAllCourses();
    if (Array.isArray(data) && data.length > 0) {
      writeJson(COURSES_KEY, data.map((c) => ({ ...c, isTrainerAdded: true })));
      return data;
    }
  } catch (_) { /* offline */ }
  return getAllCourses();
}

export async function syncTrainingsFromBackend() {
  try {
    const data = await apiGetAllTrainings();
    if (Array.isArray(data) && data.length > 0) {
      writeJson(TRAININGS_KEY, data.map((t) => ({ ...t, isTrainerAdded: true })));
      return data;
    }
  } catch (_) { /* offline */ }
  return getAllTrainings();
}

export async function syncAssessmentsFromBackend() {
  try {
    const data = await apiGetAllAssessments();
    if (Array.isArray(data) && data.length > 0) {
      const existing = readJson(ASSESSMENTS_KEY, initialAssessments);
      const existingMap = new Map(existing.map((a) => [String(a.id), a]));
      
      const mergedBackend = data.map((a) => {
        const localMatch = existingMap.get(String(a.id));
        return {
          ...localMatch,
          ...a,
          isTrainerAdded: true,
          questions: (a.questions && a.questions.length > 0) ? a.questions : (localMatch?.questions || []),
        };
      });

      const backendIds = new Set(data.map((a) => String(a.id)));
      const localOnly = existing.filter((a) => !backendIds.has(String(a.id)));
      const finalAssessments = [...mergedBackend, ...localOnly];
      
      writeJson(ASSESSMENTS_KEY, finalAssessments);
      return finalAssessments;
    }
  } catch (_) { /* offline */ }
  return getAllAssessments();
}

export async function syncAnnouncementsFromBackend() {
  try {
    const data = await apiGetAnnouncements();
    if (Array.isArray(data) && data.length > 0) {
      writeJson(HOMEPAGE_ANNOUNCEMENTS_KEY, data);
      return data;
    }
  } catch (_) { /* offline */ }
  return getHomepageAnnouncements();
}

export async function syncLibraryFromBackend() {
  try {
    const data = await apiGetLibraryResources();
    if (Array.isArray(data) && data.length > 0) {
      writeJson(LIBRARY_KEY, data);
      return data;
    }
  } catch (_) { /* offline */ }
  return getTrainerLibrary();
}

export async function syncFeedbackFromBackend() {
  try {
    const data = await apiGetAllFeedback();
    if (Array.isArray(data) && data.length > 0) {
      writeJson(FEEDBACK_KEY, data);
      return data;
    }
  } catch (_) { /* offline */ }
  return getAllFeedback();
}

export async function syncAssessmentResultsFromBackend(learnerEmail, trainerEmail) {
  try {
    const data = await apiGetAssessmentResults({ learnerEmail, trainerEmail });
    if (Array.isArray(data) && data.length > 0) {
      writeJson(RESULTS_KEY, data);
      return data;
    }
  } catch (_) { /* offline */ }
  return getAllAssessmentResults();
}

