import { EmptyState, PageHeader, Button } from '../components';

function LearningPage() {
  return (
    <div>
      <PageHeader
        title="Learning"
        description="Explore your assigned courses, learning paths, and resources."
        breadcrumb={[{ label: 'Learning' }]}
        actions={<Button variant="primary" size="sm">Browse Catalog</Button>}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M24 6L4 16l20 10 20-10-20-10z" />
            <path d="M4 26l20 10 20-10" />
            <path d="M4 36l20 10 20-10" />
          </svg>
        }
        title="Learning module coming soon"
        description="Course catalog, learning paths, and progress tracking will be available here."
      />
    </div>
  );
}

export default LearningPage;
