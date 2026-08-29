import { EmptyState, PageHeader, Button } from '../components';

function CompetencyPage() {
  return (
    <div>
      <PageHeader
        title="Competency"
        description="Assess, track, and develop your professional competencies."
        breadcrumb={[{ label: 'Competency' }]}
        actions={<Button variant="primary" size="sm">Take Assessment</Button>}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M24 4l5.8 12.5L44 18.5l-10 9.7 2.4 13.8L24 35.5l-12.4 6.5 2.4-13.8L4 18.5l14.2-2L24 4z" />
          </svg>
        }
        title="Competency module coming soon"
        description="Competency framework, self-assessment, and 360° feedback tools will be available here."
      />
    </div>
  );
}

export default CompetencyPage;
