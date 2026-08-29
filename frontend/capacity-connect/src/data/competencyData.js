/**
 * competencyData.js — Mock data for the Competency Management module.
 *
 * Centralized here so backend integration only requires swapping
 * this data for API responses from the Spring Boot service layer.
 */

export const competencyOverview = {
  overallScore: 69,
  totalCompetencies: 6,
  atTargetLevel: 2,
  needingImprovement: 4,
};

/**
 * Competency levels (ordered)
 */
export const LEVELS = ['Beginner', 'Developing', 'Intermediate', 'Advanced', 'Expert'];

export const getLevelIndex = (level) => LEVELS.indexOf(level);

export const competencies = [
  {
    id: 'comp-1',
    name: 'Communication',
    icon: 'lightbulb',
    color: 'blue',
    currentLevel: 'Advanced',
    targetLevel: 'Expert',
    currentScore: 80,
    targetScore: 95,
    progress: 80,
    status: 'Developing',
    statusVariant: 'warning',
    description:
      'Ability to convey ideas clearly and concisely across multiple stakeholders, both verbally and in writing. Includes active listening, stakeholder engagement, presentation skills, and clear reporting.',
    skills: [
      { name: 'Verbal Communication', score: 85 },
      { name: 'Written Reports', score: 80 },
      { name: 'Presentation Skills', score: 75 },
      { name: 'Active Listening', score: 82 },
    ],
    relatedCourses: [
      { id: 'rc1', title: 'Effective Communication for Professionals', duration: '4 hrs' },
      { id: 'rc2', title: 'Stakeholder Engagement & Policy Writing', duration: '3 hrs' },
    ],
    recommendedTraining: [
      { id: 'rt1', title: 'Advanced Communication Workshop', date: '15 Sep 2026' },
    ],
  },
  {
    id: 'comp-2',
    name: 'Leadership',
    icon: 'target',
    color: 'violet',
    currentLevel: 'Intermediate',
    targetLevel: 'Advanced',
    currentScore: 65,
    targetScore: 80,
    progress: 65,
    status: 'Needs Development',
    statusVariant: 'danger',
    description:
      'Capacity to inspire, guide, and develop teams towards organizational objectives. Includes decision-making, conflict resolution, mentoring, change management, and strategic planning.',
    skills: [
      { name: 'Team Management', score: 70 },
      { name: 'Decision Making', score: 60 },
      { name: 'Conflict Resolution', score: 65 },
      { name: 'Strategic Planning', score: 55 },
    ],
    relatedCourses: [
      { id: 'rc3', title: 'Leadership Fundamentals', duration: '6 hrs' },
      { id: 'rc4', title: 'Strategic Leadership & Change Management', duration: '10 hrs' },
    ],
    recommendedTraining: [
      { id: 'rt2', title: 'Leadership Development Workshop', date: '12 Sep 2026' },
    ],
  },
  {
    id: 'comp-3',
    name: 'Project Management',
    icon: 'chart',
    color: 'emerald',
    currentLevel: 'Developing',
    targetLevel: 'Advanced',
    currentScore: 55,
    targetScore: 80,
    progress: 55,
    status: 'Needs Development',
    statusVariant: 'danger',
    description:
      'Skills in planning, executing, and closing projects on time and within budget. Covers project lifecycle, risk management, resource allocation, milestone tracking, and stakeholder reporting.',
    skills: [
      { name: 'Project Planning', score: 60 },
      { name: 'Risk Management', score: 50 },
      { name: 'Resource Allocation', score: 55 },
      { name: 'Milestone Tracking', score: 58 },
    ],
    relatedCourses: [
      { id: 'rc5', title: 'Project Management Essentials', duration: '5 hrs' },
      { id: 'rc6', title: 'Advanced Project Management', duration: '12 hrs' },
    ],
    recommendedTraining: [
      { id: 'rt3', title: 'Project Management Certification Prep', date: '22 Sep 2026' },
    ],
  },
  {
    id: 'comp-4',
    name: 'Data Analysis',
    icon: 'chart',
    color: 'cyan',
    currentLevel: 'Intermediate',
    targetLevel: 'Advanced',
    currentScore: 70,
    targetScore: 85,
    progress: 70,
    status: 'Developing',
    statusVariant: 'warning',
    description:
      'Proficiency in collecting, processing, and interpreting data to support evidence-based decisions. Includes data visualization, statistical analysis, metrics design, and policy evaluation.',
    skills: [
      { name: 'Data Interpretation', score: 75 },
      { name: 'Statistical Analysis', score: 65 },
      { name: 'Data Visualization', score: 70 },
      { name: 'Metrics Design', score: 68 },
    ],
    relatedCourses: [
      { id: 'rc7', title: 'Data-Driven Decision Making', duration: '8 hrs' },
      { id: 'rc8', title: 'Public Sector Data Governance', duration: '8 hrs' },
    ],
    recommendedTraining: [
      { id: 'rt4', title: 'Data Analytics Workshop', date: '5 Oct 2026' },
    ],
  },
  {
    id: 'comp-5',
    name: 'Problem Solving',
    icon: 'lightbulb',
    color: 'amber',
    currentLevel: 'Advanced',
    targetLevel: 'Advanced',
    currentScore: 85,
    targetScore: 85,
    progress: 85,
    status: 'At Target',
    statusVariant: 'success',
    description:
      'Ability to identify root causes, generate solutions, and implement effective responses to complex organizational challenges. Includes critical thinking, systems thinking, and innovation.',
    skills: [
      { name: 'Critical Thinking', score: 88 },
      { name: 'Root Cause Analysis', score: 82 },
      { name: 'Innovation', score: 85 },
      { name: 'Systems Thinking', score: 83 },
    ],
    relatedCourses: [
      { id: 'rc9', title: 'Creative Problem Solving', duration: '3 hrs' },
    ],
    recommendedTraining: [],
  },
  {
    id: 'comp-6',
    name: 'Team Collaboration',
    icon: 'users',
    color: 'indigo',
    currentLevel: 'Advanced',
    targetLevel: 'Expert',
    currentScore: 78,
    targetScore: 95,
    progress: 78,
    status: 'At Target',
    statusVariant: 'success',
    description:
      'Effectiveness in working within diverse teams to achieve shared goals. Covers cross-functional collaboration, knowledge sharing, peer mentoring, and building inclusive team cultures.',
    skills: [
      { name: 'Cross-team Coordination', score: 80 },
      { name: 'Knowledge Sharing', score: 75 },
      { name: 'Peer Mentoring', score: 78 },
      { name: 'Inclusive Practices', score: 77 },
    ],
    relatedCourses: [
      { id: 'rc10', title: 'Team Dynamics & Collaboration', duration: '4 hrs' },
    ],
    recommendedTraining: [
      { id: 'rt5', title: 'Advanced Collaboration Skills Workshop', date: '18 Oct 2026' },
    ],
  },
];

export const FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'strong', label: 'At Target' },
  { value: 'developing', label: 'Developing' },
  { value: 'needs-improvement', label: 'Needs Development' },
];

export const filterCompetencies = (comps, filter) => {
  if (filter === 'all') return comps;
  if (filter === 'strong') return comps.filter((c) => c.statusVariant === 'success');
  if (filter === 'developing') return comps.filter((c) => c.statusVariant === 'warning');
  if (filter === 'needs-improvement') return comps.filter((c) => c.statusVariant === 'danger');
  return comps;
};
