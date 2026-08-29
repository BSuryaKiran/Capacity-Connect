/**
 * dashboardData.js — Mock data for the Learner Dashboard.
 *
 * All mock data for the learner dashboard is centralized here.
 * When backend APIs are integrated, this data can easily be replaced by API responses.
 */

export const mockUser = {
  name: 'Alex Johnson',
  role: 'Learner',
  avatarUrl: null, // null will trigger initials "AJ" in Avatar component
  greeting: 'Good morning',
  subtitle: 'Continue building your skills and strengthening your capabilities.',
  department: 'Public Administration & Governance',
};

export const mockStats = [
  {
    id: 'enrolled',
    label: 'Enrolled Courses',
    value: 8,
    unit: '',
    change: '+2 this month',
    icon: 'learning',
    color: 'blue',
  },
  {
    id: 'completed',
    label: 'Courses Completed',
    value: 5,
    unit: '',
    change: '62% completion rate',
    icon: 'check',
    color: 'emerald',
  },
  {
    id: 'progress',
    label: 'Overall Progress',
    value: 72,
    unit: '%',
    change: '+8% vs last week',
    icon: 'chart',
    color: 'violet',
  },
  {
    id: 'certificates',
    label: 'Certificates Earned',
    value: 3,
    unit: '',
    change: 'Latest: Digital Governance',
    icon: 'assessment',
    color: 'amber',
  },
];

export const mockOverallProgress = {
  percentage: 72,
  completedModules: 24,
  totalModules: 33,
  hoursLearned: 46.5,
  message: "You're making great progress. Keep learning to reach your next milestone.",
};

export const mockContinueCourses = [
  {
    id: 'c1',
    title: 'Leadership Fundamentals',
    category: 'Professional Development',
    description: 'Master core leadership principles, decision-making, and team coordination in public sector organizations.',
    progress: 75,
    completedLessons: 12,
    totalLessons: 16,
    duration: '6 hrs remaining',
    level: 'Intermediate',
  },
  {
    id: 'c2',
    title: 'Effective Communication',
    category: 'Soft Skills & Governance',
    description: 'Learn persuasive communication, stakeholder engagement, and clear reporting techniques.',
    progress: 60,
    completedLessons: 6,
    totalLessons: 10,
    duration: '3 hrs remaining',
    level: 'Beginner',
  },
  {
    id: 'c3',
    title: 'Project Management Essentials',
    category: 'Management',
    description: 'Understand project lifecycles, risk management, resource allocation, and milestone tracking.',
    progress: 40,
    completedLessons: 4,
    totalLessons: 10,
    duration: '5 hrs remaining',
    level: 'Intermediate',
  },
  {
    id: 'c4',
    title: 'Data-Driven Decision Making',
    category: 'Analytics & Tech',
    description: 'Utilize data analytics, metrics, and evidence-based strategies for policy and program evaluation.',
    progress: 20,
    completedLessons: 2,
    totalLessons: 10,
    duration: '8 hrs remaining',
    level: 'Advanced',
  },
];

export const mockUpcomingTrainings = [
  {
    id: 't1',
    title: 'Leadership Development Workshop',
    date: '12 September 2026',
    time: '10:00 AM – 12:00 PM',
    duration: '2 hours',
    trainer: 'Sarah Williams',
    location: 'Online (MS Teams)',
    status: 'Confirmed',
    seatsLeft: 5,
  },
  {
    id: 't2',
    title: 'Public Financial Governance & Auditing',
    date: '18 September 2026',
    time: '02:00 PM – 04:30 PM',
    duration: '2.5 hours',
    trainer: 'Rajesh Kumar',
    location: 'Main Auditorium / Hybrid',
    status: 'Nominated',
    seatsLeft: 12,
  },
  {
    id: 't3',
    title: 'Digital Transformation in Public Services',
    date: '25 September 2026',
    time: '11:00 AM – 01:00 PM',
    duration: '2 hours',
    trainer: 'Dr. Anita Desai',
    location: 'Online (Webinar)',
    status: 'Upcoming',
    seatsLeft: 8,
  },
];

export const mockRecommendations = [
  {
    id: 'r1',
    title: 'Advanced Project Management',
    category: 'Management',
    duration: '12 hours • 8 modules',
    reason: 'Your Project Management competency is currently below the target level (55%).',
    competencyGap: 'Project Management',
    priority: 'High Priority',
  },
  {
    id: 'r2',
    title: 'Public Sector Data Governance',
    category: 'Digital & Policy',
    duration: '8 hours • 5 modules',
    reason: 'Recommended based on your recent enrollment in Data-Driven Decision Making.',
    competencyGap: 'Data Analysis',
    priority: 'Recommended',
  },
  {
    id: 'r3',
    title: 'Strategic Leadership & Change Management',
    category: 'Leadership',
    duration: '10 hours • 6 modules',
    reason: 'Aligned with your department goal for senior administrative readiness.',
    competencyGap: 'Leadership',
    priority: 'Career Growth',
  },
];

export const mockCompetencies = [
  {
    id: 'comp1',
    name: 'Communication Skills',
    score: 80,
    target: 85,
    level: 'Advanced',
    status: 'On Track',
  },
  {
    id: 'comp2',
    name: 'Leadership & Governance',
    score: 65,
    target: 80,
    level: 'Intermediate',
    status: 'Needs Growth',
  },
  {
    id: 'comp3',
    name: 'Project Management',
    score: 55,
    target: 75,
    level: 'Developing',
    status: 'Gap Identified',
  },
  {
    id: 'comp4',
    name: 'Data Analysis & Metrics',
    score: 70,
    target: 80,
    level: 'Intermediate',
    status: 'On Track',
  },
];

export const mockActivities = [
  {
    id: 'a1',
    icon: 'check',
    color: 'emerald',
    description: 'Completed course module "Communication Basics & Active Listening"',
    timestamp: '2 hours ago',
  },
  {
    id: 'a2',
    icon: 'learning',
    color: 'blue',
    description: 'Started new course "Leadership Fundamentals"',
    timestamp: 'Yesterday',
  },
  {
    id: 'a3',
    icon: 'assessment',
    color: 'amber',
    description: 'Earned Certificate of Excellence in "Digital Governance Readiness"',
    timestamp: '3 days ago',
  },
  {
    id: 'a4',
    icon: 'training',
    color: 'violet',
    description: 'Attended live workshop "Stakeholder Engagement & Policy Writing"',
    timestamp: '5 days ago',
  },
  {
    id: 'a5',
    icon: 'gap',
    color: 'cyan',
    description: 'Completed quarterly Competency Assessment in Project Management',
    timestamp: '1 week ago',
  },
];

export const mockNotifications = [
  {
    id: 'n1',
    title: 'New Training Assigned',
    message: 'You have been nominated for "Leadership Development Workshop".',
    time: '1 hour ago',
    unread: true,
    type: 'training',
  },
  {
    id: 'n2',
    title: 'Assessment Due Tomorrow',
    message: 'Module 3 assessment for "Effective Communication" is due on Sep 13.',
    time: '4 hours ago',
    unread: true,
    type: 'assessment',
  },
  {
    id: 'n3',
    title: 'New Learning Resource Available',
    message: 'A new guide on "Public Sector Financial Guidelines" was added to Knowledge Hub.',
    time: '1 day ago',
    unread: false,
    type: 'knowledge',
  },
];

export const mockQuickActions = [
  {
    id: 'qa1',
    label: 'Browse Learning',
    description: 'Explore courses & modules',
    path: '/learning',
    icon: 'learning',
    variant: 'primary',
  },
  {
    id: 'qa2',
    label: 'Upcoming Training',
    description: 'View training calendar',
    path: '/training',
    icon: 'training',
    variant: 'secondary',
  },
  {
    id: 'qa3',
    label: 'View Competencies',
    description: 'Check skill gap matrix',
    path: '/competency',
    icon: 'competency',
    variant: 'secondary',
  },
  {
    id: 'qa4',
    label: 'Knowledge Hub',
    description: 'Access docs & guides',
    path: '/knowledge',
    icon: 'knowledge',
    variant: 'secondary',
  },
];
