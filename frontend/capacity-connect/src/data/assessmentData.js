/**
 * assessmentData.js — Mock data for the Assessments module.
 *
 * Contains assessment list and full question sets with answer keys.
 * Replace with Spring Boot API responses when integrating backend.
 */

export const assessments = [
  {
    id: 'asmnt-1',
    title: 'Leadership Fundamentals Assessment',
    course: 'Leadership Fundamentals',
    courseId: 'c1',
    description:
      'Test your understanding of core leadership principles, decision-making frameworks, and team management techniques.',
    questions: 10,
    duration: 20,
    status: 'available',
    score: null,
    passingScore: 70,
    competency: 'Leadership',
    difficulty: 'Intermediate',
  },
  {
    id: 'asmnt-2',
    title: 'Communication Skills Assessment',
    course: 'Effective Communication',
    courseId: 'c2',
    description:
      'Assess your proficiency in stakeholder communication, active listening, and professional writing.',
    questions: 8,
    duration: 16,
    status: 'completed',
    score: 87,
    passingScore: 70,
    competency: 'Communication',
    difficulty: 'Beginner',
  },
  {
    id: 'asmnt-3',
    title: 'Project Management Competency Check',
    course: 'Project Management Essentials',
    courseId: 'c3',
    description:
      'Evaluate your knowledge of project lifecycle, risk management, and resource planning methods.',
    questions: 12,
    duration: 25,
    status: 'available',
    score: null,
    passingScore: 70,
    competency: 'Project Management',
    difficulty: 'Intermediate',
  },
  {
    id: 'asmnt-4',
    title: 'Data Analysis Fundamentals Quiz',
    course: 'Data-Driven Decision Making',
    courseId: 'c4',
    description:
      'Test knowledge of data interpretation, statistical concepts, and evidence-based decision making.',
    questions: 10,
    duration: 20,
    status: 'available',
    score: null,
    passingScore: 70,
    competency: 'Data Analysis',
    difficulty: 'Advanced',
  },
  {
    id: 'asmnt-5',
    title: 'Digital Governance Readiness Assessment',
    course: 'Digital Transformation in Public Services',
    courseId: 'c5',
    description:
      'Measure readiness for digital governance initiatives including e-services, data management, and citizen engagement.',
    questions: 10,
    duration: 20,
    status: 'completed',
    score: 92,
    passingScore: 70,
    competency: 'Digital Skills',
    difficulty: 'Intermediate',
  },
];

/**
 * Full question sets for each assessment
 */
export const assessmentQuestions = {
  'asmnt-1': [
    {
      id: 'q1',
      question: 'Which leadership style is most effective for a team of highly skilled experts?',
      options: [
        'A. Autocratic — direct and control all decisions',
        'B. Delegative — empower team members to make decisions',
        'C. Transactional — reward performance based on targets',
        'D. Coercive — enforce compliance through authority',
      ],
      correctIndex: 1,
    },
    {
      id: 'q2',
      question: 'What is the primary purpose of a team vision statement?',
      options: [
        'A. To define individual KPIs for each team member',
        'B. To align team members towards a shared future direction',
        'C. To document the team\'s budget requirements',
        'D. To outline the project scope',
      ],
      correctIndex: 1,
    },
    {
      id: 'q3',
      question: 'When managing a conflict between two team members, a leader should first:',
      options: [
        'A. Take the side of the more senior team member',
        'B. Ignore the conflict and let it resolve naturally',
        'C. Listen to both parties separately before facilitating dialogue',
        'D. Escalate immediately to HR',
      ],
      correctIndex: 2,
    },
    {
      id: 'q4',
      question: 'Situational leadership theory suggests leaders should:',
      options: [
        'A. Always use the same leadership style regardless of context',
        'B. Adapt their style based on the team member\'s competence and commitment',
        'C. Focus only on results and not team relationships',
        'D. Delegate all decisions to the team',
      ],
      correctIndex: 1,
    },
    {
      id: 'q5',
      question: 'Which of the following best describes "servant leadership"?',
      options: [
        'A. A leader who prioritises their own advancement',
        'B. A leader who focuses on supporting and developing team members',
        'C. A leader who uses authority to enforce compliance',
        'D. A leader who avoids making decisions',
      ],
      correctIndex: 1,
    },
    {
      id: 'q6',
      question: 'Psychological safety in a team context means:',
      options: [
        'A. Physical safety measures in the workplace',
        'B. Team members feel safe to take risks and speak up without fear of punishment',
        'C. Mental health support programs',
        'D. Safety protocols for data management',
      ],
      correctIndex: 1,
    },
    {
      id: 'q7',
      question: 'Which approach improves team collaboration most effectively?',
      options: [
        'A. Assigning all work to the highest performer',
        'B. Establishing clear roles, responsibilities, and open communication channels',
        'C. Holding frequent top-down meetings',
        'D. Limiting cross-team interaction',
      ],
      correctIndex: 1,
    },
    {
      id: 'q8',
      question: 'An effective performance feedback session should be:',
      options: [
        'A. Annual, negative-focused, and one-directional',
        'B. Specific, timely, balanced, and two-way',
        'C. Brief and informal, avoiding difficult topics',
        'D. Focused only on what went wrong',
      ],
      correctIndex: 1,
    },
    {
      id: 'q9',
      question: 'Change resistance in organisations is primarily caused by:',
      options: [
        'A. Employees being inherently lazy',
        'B. Lack of communication, unclear benefits, and fear of the unknown',
        'C. Poor technical infrastructure',
        'D. Insufficient budget',
      ],
      correctIndex: 1,
    },
    {
      id: 'q10',
      question: 'Delegating effectively requires a leader to:',
      options: [
        'A. Hand off work and never follow up',
        'B. Retain control of all tasks to ensure quality',
        'C. Match tasks to team members\' skills and provide appropriate support',
        'D. Delegate only administrative tasks',
      ],
      correctIndex: 2,
    },
  ],

  'asmnt-3': [
    {
      id: 'q1',
      question: 'The Project Management lifecycle typically includes which phases?',
      options: [
        'A. Plan, Execute, Repeat',
        'B. Initiation, Planning, Execution, Monitoring & Control, Closure',
        'C. Scope, Budget, Timeline',
        'D. Design, Build, Test',
      ],
      correctIndex: 1,
    },
    {
      id: 'q2',
      question: 'A Work Breakdown Structure (WBS) is used to:',
      options: [
        'A. Track employee attendance',
        'B. Break down the project scope into manageable deliverables',
        'C. Calculate project costs',
        'D. Assign team members to departments',
      ],
      correctIndex: 1,
    },
    {
      id: 'q3',
      question: 'Which risk response strategy involves accepting a risk without taking any action?',
      options: [
        'A. Mitigation',
        'B. Transfer',
        'C. Avoidance',
        'D. Acceptance',
      ],
      correctIndex: 3,
    },
    {
      id: 'q4',
      question: 'A Gantt chart is used for:',
      options: [
        'A. Calculating project budgets',
        'B. Visualising project schedules and timelines',
        'C. Risk assessment',
        'D. Stakeholder mapping',
      ],
      correctIndex: 1,
    },
    {
      id: 'q5',
      question: 'Critical Path Method (CPM) helps project managers to:',
      options: [
        'A. Identify the longest sequence of tasks that determines project duration',
        'B. Calculate team salaries',
        'C. Monitor risk registers',
        'D. Create communication plans',
      ],
      correctIndex: 0,
    },
    {
      id: 'q6',
      question: 'Scope creep refers to:',
      options: [
        'A. Project costs exceeding the approved budget',
        'B. Uncontrolled changes or expansions to the project scope',
        'C. Team members overstepping their roles',
        'D. Delays in project milestones',
      ],
      correctIndex: 1,
    },
    {
      id: 'q7',
      question: 'What is the primary purpose of a project charter?',
      options: [
        'A. To track daily tasks',
        'B. To formally authorise the project and outline its objectives and stakeholders',
        'C. To document technical requirements',
        'D. To assign work packages',
      ],
      correctIndex: 1,
    },
    {
      id: 'q8',
      question: 'Earned Value Management (EVM) combines:',
      options: [
        'A. Scope, quality, and satisfaction metrics',
        'B. Scope, schedule, and cost measurements',
        'C. Risk, communication, and resources',
        'D. Budget, timeline, and team size',
      ],
      correctIndex: 1,
    },
    {
      id: 'q9',
      question: 'A lessons learned document is typically created during which phase?',
      options: [
        'A. Initiation',
        'B. Planning',
        'C. Execution',
        'D. Project Closure',
      ],
      correctIndex: 3,
    },
    {
      id: 'q10',
      question: 'Resource levelling aims to:',
      options: [
        'A. Increase the number of project resources',
        'B. Resolve resource conflicts and balance workloads over time',
        'C. Reduce project scope to match budget',
        'D. Prioritise high-value deliverables',
      ],
      correctIndex: 1,
    },
    {
      id: 'q11',
      question: 'A RACI matrix defines:',
      options: [
        'A. Project risk levels',
        'B. Roles and responsibilities — Responsible, Accountable, Consulted, Informed',
        'C. Resource allocation percentages',
        'D. Revenue, Assets, Costs, and Income',
      ],
      correctIndex: 1,
    },
    {
      id: 'q12',
      question: 'The triple constraint in project management refers to:',
      options: [
        'A. Team, Technology, and Time',
        'B. Scope, Schedule, and Cost',
        'C. Quality, Risk, and Communication',
        'D. Deliverables, Milestones, and Dependencies',
      ],
      correctIndex: 1,
    },
  ],

  'asmnt-4': [
    {
      id: 'q1',
      question: 'Which type of data analysis focuses on understanding why something happened?',
      options: [
        'A. Descriptive Analytics',
        'B. Predictive Analytics',
        'C. Diagnostic Analytics',
        'D. Prescriptive Analytics',
      ],
      correctIndex: 2,
    },
    {
      id: 'q2',
      question: 'A bar chart is most suitable for:',
      options: [
        'A. Showing trends over time',
        'B. Comparing categorical values',
        'C. Displaying proportions of a whole',
        'D. Showing correlation between variables',
      ],
      correctIndex: 1,
    },
    {
      id: 'q3',
      question: 'The mean of the dataset {4, 6, 8, 10, 12} is:',
      options: [
        'A. 8',
        'B. 9',
        'C. 10',
        'D. 6',
      ],
      correctIndex: 0,
    },
    {
      id: 'q4',
      question: 'Data cleaning involves:',
      options: [
        'A. Securing data against unauthorised access',
        'B. Removing or correcting inaccurate, incomplete, or inconsistent data',
        'C. Visualising datasets using charts',
        'D. Compressing data for storage efficiency',
      ],
      correctIndex: 1,
    },
    {
      id: 'q5',
      question: 'In a government reporting context, a KPI should be:',
      options: [
        'A. Vague and high-level',
        'B. Specific, measurable, achievable, relevant, and time-bound (SMART)',
        'C. Based on historical data only',
        'D. Reviewed once every five years',
      ],
      correctIndex: 1,
    },
    {
      id: 'q6',
      question: 'Which of the following best describes "data governance"?',
      options: [
        'A. The process of collecting data from citizens',
        'B. A framework for managing data availability, usability, integrity, and security',
        'C. A tool for data visualisation',
        'D. The training of data scientists',
      ],
      correctIndex: 1,
    },
    {
      id: 'q7',
      question: 'A scatter plot is used to show:',
      options: [
        'A. Proportions in a dataset',
        'B. Trends over a continuous timeline',
        'C. Relationship or correlation between two variables',
        'D. Ranked comparison of categories',
      ],
      correctIndex: 2,
    },
    {
      id: 'q8',
      question: 'Outliers in a dataset should be:',
      options: [
        'A. Always removed from the analysis',
        'B. Investigated to determine whether they are errors or genuine anomalies',
        'C. Replaced with the mean value',
        'D. Ignored in all cases',
      ],
      correctIndex: 1,
    },
    {
      id: 'q9',
      question: 'Which level of measurement allows for a meaningful "zero" point?',
      options: [
        'A. Nominal',
        'B. Ordinal',
        'C. Interval',
        'D. Ratio',
      ],
      correctIndex: 3,
    },
    {
      id: 'q10',
      question: 'Evidence-based policy making requires:',
      options: [
        'A. Relying exclusively on expert opinion',
        'B. Using empirical data and research to inform policy decisions',
        'C. Implementing policies that have worked in other countries without adaptation',
        'D. Avoiding public consultation',
      ],
      correctIndex: 1,
    },
  ],
};
