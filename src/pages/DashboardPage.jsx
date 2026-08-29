import { EmptyState, PageHeader, Button } from '../components';

function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back, Arjun. Here's your learning overview."
        breadcrumb={[{ label: 'Dashboard' }]}
        actions={<Button variant="primary" size="sm">View Report</Button>}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="4" y="4" width="17" height="17" rx="2" />
            <rect x="27" y="4" width="17" height="17" rx="2" />
            <rect x="4" y="27" width="17" height="17" rx="2" />
            <rect x="27" y="27" width="17" height="17" rx="2" />
          </svg>
        }
        title="Dashboard coming soon"
        description="The dashboard will display your learning progress, upcoming trainings, and competency scores. This will be built in the next step."
      />
    </div>
  );
}

export default DashboardPage;
