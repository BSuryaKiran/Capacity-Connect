/**
 * adminData.js — Mock data for the Admin Dashboard and Management modules.
 *
 * Structured for easy replacement with Spring Boot API responses.
 */

// ── Organization Overview ─────────────────────────────────────
export const orgStats = [
  { id: 'os1', label: 'Total Users',       value: 1248, change: '+32 this month', subtext: '94% Email Verified',       icon: 'users',      color: 'blue'    },
  { id: 'os2', label: 'Active Learners',   value: 894,  change: '71.6% of users', subtext: '+48 Active Today',         icon: 'learning',   color: 'emerald' },
  { id: 'os3', label: 'Certified Trainers',value: 28,   change: '4 departments',  subtext: '4.8 Avg Trainer Rating',    icon: 'training',   color: 'violet'  },
  { id: 'os4', label: 'Departments',       value: 14,   change: '100% Onboarded', subtext: 'All Active in Q3',         icon: 'briefcase',  color: 'amber'   },
  { id: 'os5', label: 'Active Courses',    value: 52,   change: '8 new this month',subtext: '34 Core · 18 Specialized',icon: 'assessment', color: 'cyan'    },
  { id: 'os6', label: 'Training Programs', value: 18,   change: 'Q3 2026 Cycle',  subtext: '92% Seat Utilization',      icon: 'target',     color: 'indigo'  },
];

// ── Learning Analytics ────────────────────────────────────────
export const learningAnalytics = {
  overallCompletionRate: 68,
  activeLearning: 432,
  completedThisMonth: 189,
  trainingParticipation: 74,
  capacityReadinessScore: 86,
  weeklyActive: [42, 55, 48, 61, 70, 65, 72],
  monthlyCompleted: [
    { month: 'Mar', count: 120, pct: 55 },
    { month: 'Apr', count: 145, pct: 64 },
    { month: 'May', count: 138, pct: 60 },
    { month: 'Jun', count: 162, pct: 72 },
    { month: 'Jul', count: 175, pct: 78 },
    { month: 'Aug', count: 189, pct: 84 },
  ],
  departmentBreakdown: [
    { dept: 'Digital Services Division',   completion: 91, learners: 240, color: 'var(--color-primary)' },
    { dept: 'Public Administration',       completion: 82, learners: 380, color: 'var(--color-success)' },
    { dept: 'Finance Division',             completion: 76, learners: 210, color: 'var(--color-secondary)' },
    { dept: 'Rural Development',           completion: 72, learners: 180, color: '#0891B2' },
    { dept: 'Urban Development',           completion: 68, learners: 155, color: 'var(--color-warning)' },
  ],
};

// ── Org Competency Levels ─────────────────────────────────────
export const orgCompetencies = [
  { name: 'Communication',      score: 78, target: 85, color: 'blue',    status: 'Near Target' },
  { name: 'Leadership',         score: 64, target: 80, color: 'violet',  status: 'Gap Identified' },
  { name: 'Project Management', score: 58, target: 75, color: 'emerald', status: 'Critical Gap' },
  { name: 'Data Analysis',      score: 61, target: 80, color: 'cyan',    status: 'Critical Gap' },
  { name: 'Problem Solving',    score: 72, target: 80, color: 'amber',   status: 'Near Target' },
  { name: 'Team Collaboration', score: 75, target: 85, color: 'indigo',  status: 'Near Target' },
];

// ── Skill Gaps ────────────────────────────────────────────────
export const skillGaps = [
  { competency: 'Data Analysis',      gap: 19, priority: 'High',   affectedUsers: 342, recommendedCourse: 'Data-Driven Decision Making', suggestedTrainer: 'Dr. Anita Desai' },
  { competency: 'Leadership',         gap: 16, priority: 'High',   affectedUsers: 298, recommendedCourse: 'Leadership Fundamentals', suggestedTrainer: 'Sarah Williams' },
  { competency: 'Project Management', gap: 17, priority: 'High',   affectedUsers: 275, recommendedCourse: 'Project Management Essentials', suggestedTrainer: 'Rajesh Kumar' },
  { competency: 'Digital Skills',     gap: 14, priority: 'Medium', affectedUsers: 215, recommendedCourse: 'Digital Transformation in Public Services', suggestedTrainer: 'Dr. Anita Desai' },
  { competency: 'Communication',      gap: 7,  priority: 'Low',    affectedUsers: 156, recommendedCourse: 'Effective Communication', suggestedTrainer: 'Sarah Williams' },
];

// ── Training Performance ──────────────────────────────────────
export const trainingPerformance = [
  {
    id: 'tp1',
    title: 'Leadership Development Workshop',
    trainer: 'Sarah Williams',
    participants: 285,
    completionRate: 88,
    rating: 4.7,
    status: 'Popular',
    statusVariant: 'success',
  },
  {
    id: 'tp2',
    title: 'Digital Transformation Bootcamp',
    trainer: 'Dr. Anita Desai',
    participants: 218,
    completionRate: 82,
    rating: 4.5,
    status: 'Popular',
    statusVariant: 'success',
  },
  {
    id: 'tp3',
    title: 'Public Financial Governance',
    trainer: 'Rajesh Kumar',
    participants: 145,
    completionRate: 91,
    rating: 4.8,
    status: 'High Completion',
    statusVariant: 'primary',
  },
  {
    id: 'tp4',
    title: 'Data Analytics for Policy',
    trainer: 'Dr. Anita Desai',
    participants: 112,
    completionRate: 75,
    rating: 4.3,
    status: 'Ongoing',
    statusVariant: 'warning',
  },
];

// ── Knowledge Hub Analytics ───────────────────────────────────
export const knowledgeAnalytics = {
  totalResources: 124,
  recentlyAdded: 8,
  totalViews: 15842,
  mostViewedCategory: 'Best Practices',
  categoryViews: [
    { category: 'Best Practices', views: 4890, count: 28, pct: 31 },
    { category: 'Articles',       views: 4250, count: 42, pct: 27 },
    { category: 'Guidelines',     views: 3180, count: 25, pct: 20 },
    { category: 'Case Studies',   views: 2140, count: 18, pct: 14 },
    { category: 'Documents',      views: 1382, count: 11, pct: 8  },
  ],
};

// ── System Audit Log / Event Feed ─────────────────────────────
export const systemAuditLog = [
  {
    id: 'log1',
    event: 'New Training Workshop Scheduled',
    actor: 'Sarah Williams (Trainer)',
    detail: 'Leadership Development Workshop published for 12 Sep 2026',
    time: '15 mins ago',
    type: 'training',
  },
  {
    id: 'log2',
    event: 'Batch Certification Awarded',
    actor: 'System Evaluation Engine',
    detail: '42 officers completed Digital Governance Readiness Assessment',
    time: '2 hours ago',
    type: 'certificate',
  },
  {
    id: 'log3',
    event: 'New Guideline Published',
    actor: 'Finance Division',
    detail: '"Public Financial Management Guidelines 2026" added to Knowledge Hub',
    time: 'Yesterday',
    type: 'knowledge',
  },
  {
    id: 'log4',
    event: 'Quarterly Competency Audit',
    actor: 'Kavya Reddy (Admin)',
    detail: 'Identified critical 19% gap in Data Analysis across 342 personnel',
    time: '2 days ago',
    type: 'competency',
  },
];

// ── User Management Table Data ────────────────────────────────
export const adminUsers = [
  { id: 'u1',  name: 'Alex Johnson',    email: 'alex.johnson@gov.in',    role: 'Learner',  department: 'Public Administration', status: 'Active',   joined: '15 Jan 2025' },
  { id: 'u2',  name: 'Priya Sharma',    email: 'priya.sharma@gov.in',    role: 'Learner',  department: 'Finance Division',      status: 'Active',   joined: '3 Feb 2025'  },
  { id: 'u3',  name: 'Rajesh Kumar',    email: 'rajesh.kumar@gov.in',    role: 'Trainer',  department: 'HR & Learning',         status: 'Active',   joined: '20 Mar 2024' },
  { id: 'u4',  name: 'Sarah Williams',  email: 's.williams@gov.in',      role: 'Trainer',  department: 'L&D Division',          status: 'Active',   joined: '10 Jun 2024' },
  { id: 'u5',  name: 'Dr. Anita Desai', email: 'a.desai@gov.in',         role: 'Trainer',  department: 'Digital Services',      status: 'Active',   joined: '1 Sep 2024'  },
  { id: 'u6',  name: 'Mohammed Ali',    email: 'm.ali@gov.in',            role: 'Learner',  department: 'Urban Development',     status: 'Active',   joined: '7 Apr 2025'  },
  { id: 'u7',  name: 'Sunita Rao',      email: 'sunita.rao@gov.in',      role: 'Learner',  department: 'Public Administration', status: 'Active',   joined: '14 May 2025' },
  { id: 'u8',  name: 'Daniel Osei',     email: 'd.osei@gov.in',           role: 'Learner',  department: 'Policy Research',       status: 'Inactive', joined: '2 Jan 2025'  },
  { id: 'u9',  name: 'Kavya Reddy',     email: 'kavya.reddy@gov.in',     role: 'Admin',    department: 'IT Administration',     status: 'Active',   joined: '15 Dec 2023' },
  { id: 'u10', name: 'Arjun Mehta',     email: 'arjun.mehta@gov.in',     role: 'Learner',  department: 'Finance Division',      status: 'Active',   joined: '10 Jul 2025' },
  { id: 'u11', name: 'Fatima Khan',     email: 'fatima.khan@gov.in',     role: 'Learner',  department: 'Rural Development',     status: 'Active',   joined: '22 Jun 2025' },
  { id: 'u12', name: 'Robert Nair',     email: 'r.nair@gov.in',           role: 'Trainer',  department: 'Compliance',            status: 'Inactive', joined: '5 Mar 2024'  },
];

// ── Course Management Table Data ──────────────────────────────
export const adminCourses = [
  { id: 'ac1',  title: 'Leadership Fundamentals',          category: 'Leadership',    trainer: 'Sarah Williams',  learners: 38,  completionRate: 62, status: 'Active',      statusVariant: 'success' },
  { id: 'ac2',  title: 'Effective Communication',          category: 'Soft Skills',   trainer: 'Sarah Williams',  learners: 55,  completionRate: 78, status: 'Active',      statusVariant: 'success' },
  { id: 'ac3',  title: 'Project Management Essentials',    category: 'Management',    trainer: 'Rajesh Kumar',    learners: 42,  completionRate: 55, status: 'Active',      statusVariant: 'success' },
  { id: 'ac4',  title: 'Data-Driven Decision Making',      category: 'Analytics',     trainer: 'Dr. Anita Desai', learners: 31,  completionRate: 40, status: 'Active',      statusVariant: 'success' },
  { id: 'ac5',  title: 'Digital Transformation Services',  category: 'Digital',       trainer: 'Dr. Anita Desai', learners: 68,  completionRate: 82, status: 'Active',      statusVariant: 'success' },
  { id: 'ac6',  title: 'Public Financial Governance',      category: 'Finance',       trainer: 'Rajesh Kumar',    learners: 29,  completionRate: 71, status: 'Active',      statusVariant: 'success' },
  { id: 'ac7',  title: 'Strategic Leadership',             category: 'Leadership',    trainer: 'Sarah Williams',  learners: 17,  completionRate: 20, status: 'Draft',       statusVariant: 'neutral'  },
  { id: 'ac8',  title: 'Inclusive Workplace Practices',    category: 'HR',            trainer: 'Rajesh Kumar',    learners: 0,   completionRate: 0,  status: 'Draft',       statusVariant: 'neutral'  },
  { id: 'ac9',  title: 'Policy Writing & Analysis',        category: 'Governance',    trainer: 'Robert Nair',     learners: 24,  completionRate: 90, status: 'Completed',   statusVariant: 'primary'  },
  { id: 'ac10', title: 'Team Collaboration Essentials',    category: 'Soft Skills',   trainer: 'Sarah Williams',  learners: 48,  completionRate: 68, status: 'Active',      statusVariant: 'success' },
];

// ── Training Management Table Data ────────────────────────────
export const adminTrainings = [
  { id: 'at1', title: 'Leadership Development Workshop',      trainer: 'Sarah Williams',  date: '12 Sep 2026', participants: 28, maxParticipants: 30, status: 'Confirmed',         statusVariant: 'success' },
  { id: 'at2', title: 'Public Financial Governance & Audit', trainer: 'Rajesh Kumar',    date: '18 Sep 2026', participants: 22, maxParticipants: 40, status: 'Registration Open', statusVariant: 'primary' },
  { id: 'at3', title: 'Digital Transformation Bootcamp',      trainer: 'Dr. Anita Desai', date: '25 Sep 2026', participants: 35, maxParticipants: 50, status: 'Registration Open', statusVariant: 'primary' },
  { id: 'at4', title: 'Mentoring & Coaching Techniques',      trainer: 'Sarah Williams',  date: '2 Oct 2026',  participants: 15, maxParticipants: 20, status: 'Draft',             statusVariant: 'neutral'  },
  { id: 'at5', title: 'Data Analytics for Policy Makers',     trainer: 'Dr. Anita Desai', date: '10 Oct 2026', participants: 0,  maxParticipants: 35, status: 'Draft',             statusVariant: 'neutral'  },
  { id: 'at6', title: 'Stakeholder Engagement Workshop',      trainer: 'Robert Nair',     date: '28 Jul 2026', participants: 32, maxParticipants: 32, status: 'Completed',         statusVariant: 'success' },
  { id: 'at7', title: 'Change Management for Leaders',        trainer: 'Sarah Williams',  date: '15 Jun 2026', participants: 25, maxParticipants: 30, status: 'Completed',         statusVariant: 'success' },
];
