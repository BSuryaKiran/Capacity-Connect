/**
 * notificationData.js — Initial mock notifications.
 */
export const initialNotifications = [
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
  {
    id: 'n4',
    title: 'System Update Completed',
    message: 'Capacity Connect system version 2.1 is now live with enhanced dashboard metrics.',
    time: '2 days ago',
    unread: false,
    type: 'system',
  },
  {
    id: 'n5',
    title: 'Course Enrolled Successfully',
    message: 'You have been enrolled in "Data-Driven Decision Making". Start learning today!',
    time: '3 days ago',
    unread: false,
    type: 'learning',
  }
];
