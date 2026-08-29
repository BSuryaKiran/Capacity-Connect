import { EmptyState, PageHeader, Button } from '../components';

function TrainingPage() {
  return (
    <div>
      <PageHeader
        title="Training"
        description="View your training schedule, enrollments, and attendance records."
        breadcrumb={[{ label: 'Training' }]}
        actions={<Button variant="primary" size="sm">Enroll Now</Button>}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="6" y="10" width="36" height="28" rx="3" />
            <path d="M16 10V6M32 10V6M6 20h36" />
          </svg>
        }
        title="Training module coming soon"
        description="Training calendar, enrollment management, and attendance tracking will be built here."
      />
    </div>
  );
}

export default TrainingPage;
