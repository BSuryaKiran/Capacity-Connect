/**
 * trainerData.js — Mock data for the Trainer Dashboard module.
 *
 * Structured for easy replacement with Spring Boot API responses.
 */

export const trainerProfile = {
  name: 'Sarah Williams',
  role: 'Senior Trainer',
  department: 'Learning & Development Division',
  specialisation: 'Leadership & Communication',
  avatarUrl: null,
};

export const trainerStats = [
  {
    id: 'ts1',
    label: 'Active Courses',
    value: 4,
    change: '1 new this month',
    icon: 'learning',
    color: 'blue',
  },
  {
    id: 'ts2',
    label: 'Upcoming Training',
    value: 3,
    change: 'Next: Sep 12',
    icon: 'training',
    color: 'violet',
  },
  {
    id: 'ts3',
    label: 'Total Learners',
    value: 142,
    change: '+18 this month',
    icon: 'users',
    color: 'emerald',
  },
  {
    id: 'ts4',
    label: 'Completion Rate',
    value: '78%',
    change: '+5% vs last quarter',
    icon: 'chart',
    color: 'amber',
  },
];

export const trainerCourses = [
  {
    id: 'tc1',
    title: 'Leadership Fundamentals',
    category: 'Professional Development',
    learners: 38,
    enrolled: 42,
    progress: 75,
    status: 'Active',
    statusVariant: 'success',
    lastUpdated: '25 Aug 2026',
    completionRate: 62,
  },
  {
    id: 'tc2',
    title: 'Effective Communication for Professionals',
    category: 'Soft Skills',
    learners: 55,
    enrolled: 60,
    progress: 88,
    status: 'Active',
    statusVariant: 'success',
    lastUpdated: '20 Aug 2026',
    completionRate: 78,
  },
  {
    id: 'tc3',
    title: 'Stakeholder Engagement Strategies',
    category: 'Governance',
    learners: 32,
    enrolled: 35,
    progress: 45,
    status: 'Active',
    statusVariant: 'success',
    lastUpdated: '15 Aug 2026',
    completionRate: 40,
  },
  {
    id: 'tc4',
    title: 'Strategic Leadership & Change Management',
    category: 'Leadership',
    learners: 17,
    enrolled: 20,
    progress: 30,
    status: 'In Development',
    statusVariant: 'warning',
    lastUpdated: '10 Aug 2026',
    completionRate: 20,
  },
];

export const upcomingTrainingSessions = [
  {
    id: 'uts1',
    title: 'Leadership Development Workshop',
    date: '12 September 2026',
    time: '10:00 AM – 12:00 PM',
    participants: 28,
    maxParticipants: 30,
    status: 'Confirmed',
    statusVariant: 'success',
    mode: 'Online (MS Teams)',
  },
  {
    id: 'uts2',
    title: 'Advanced Communication Skills',
    date: '18 September 2026',
    time: '02:00 PM – 04:00 PM',
    participants: 22,
    maxParticipants: 25,
    status: 'Confirmed',
    statusVariant: 'success',
    mode: 'Hybrid — Auditorium A & Online',
  },
  {
    id: 'uts3',
    title: 'Mentoring & Coaching Techniques',
    date: '2 October 2026',
    time: '11:00 AM – 01:00 PM',
    participants: 15,
    maxParticipants: 20,
    status: 'Registration Open',
    statusVariant: 'primary',
    mode: 'In-Person — Training Room 3',
  },
];

export const learnerProgressSummary = [
  {
    id: 'lp1',
    name: 'Alex Johnson',
    course: 'Leadership Fundamentals',
    progress: 75,
    status: 'On Track',
    statusVariant: 'success',
    lastActive: '2 hours ago',
  },
  {
    id: 'lp2',
    name: 'Priya Sharma',
    course: 'Effective Communication',
    progress: 92,
    status: 'Ahead',
    statusVariant: 'success',
    lastActive: 'Yesterday',
  },
  {
    id: 'lp3',
    name: 'Mohammed Ali',
    course: 'Leadership Fundamentals',
    progress: 35,
    status: 'At Risk',
    statusVariant: 'danger',
    lastActive: '5 days ago',
  },
  {
    id: 'lp4',
    name: 'Sunita Rao',
    course: 'Stakeholder Engagement',
    progress: 60,
    status: 'On Track',
    statusVariant: 'success',
    lastActive: '1 day ago',
  },
  {
    id: 'lp5',
    name: 'Daniel Osei',
    course: 'Effective Communication',
    progress: 48,
    status: 'Needs Support',
    statusVariant: 'warning',
    lastActive: '3 days ago',
  },
];

export const assessmentSummary = {
  pending: 12,
  completed: 89,
  averageScore: 76,
  passRate: 84,
};
