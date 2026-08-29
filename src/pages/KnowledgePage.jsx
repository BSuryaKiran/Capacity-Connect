import { EmptyState, PageHeader, Button } from '../components';

function KnowledgePage() {
  return (
    <div>
      <PageHeader
        title="Knowledge Hub"
        description="Share knowledge, best practices, and insights with your organization."
        breadcrumb={[{ label: 'Knowledge Hub' }]}
        actions={<Button variant="primary" size="sm">New Article</Button>}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 39A5 5 0 0 1 13 34H40" />
            <path d="M13 4H40v40H13A5 5 0 0 1 8 39V9A5 5 0 0 1 13 4z" />
            <path d="M18 16h14M18 22h14M18 28h8" />
          </svg>
        }
        title="Knowledge Hub coming soon"
        description="Articles, case studies, Q&A, and collaborative knowledge-sharing features will be built here."
      />
    </div>
  );
}

export default KnowledgePage;
