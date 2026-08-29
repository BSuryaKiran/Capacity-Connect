import { mockUser, mockStats, mockCompetencies } from './dashboardData';

/**
 * profileData.js — Profile page mock data.
 * Reuses core information from dashboardData to maintain consistency across the app.
 */
export const profileData = {
  ...mockUser,
  organization: 'Capacity Connect Organization',
  email: 'alex.johnson@example.com',
  phone: '+91 98765 43210',
  skills: mockCompetencies,
  stats: mockStats,
  certificates: [
    {
      id: 'cert1',
      title: 'Leadership Fundamentals',
      completedDate: '10 September 2026',
      credentialId: 'CC-LF-9821'
    },
    {
      id: 'cert2',
      title: 'Effective Communication',
      completedDate: '05 September 2026',
      credentialId: 'CC-EC-4412'
    }
  ]
};
