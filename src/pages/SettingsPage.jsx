import { EmptyState, PageHeader } from '../components';

function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        description="Configure your account preferences, notifications, and accessibility options."
        breadcrumb={[{ label: 'Settings' }]}
      />
      <EmptyState
        icon={
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="24" cy="24" r="6" />
            <path d="M38.8 30a2 2 0 0 0 .4 2.2l.1.1a2.4 2.4 0 0 1-3.4 3.4l-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V38a2.4 2.4 0 0 1-4.8 0v-.1a2 2 0 0 0-1.3-1.8 2 2 0 0 0-2.2.4l-.1.1a2.4 2.4 0 0 1-3.4-3.4l.1-.1a2 2 0 0 0 .4-2.2 2 2 0 0 0-1.8-1.2H10a2.4 2.4 0 0 1 0-4.8h.1a2 2 0 0 0 1.8-1.3 2 2 0 0 0-.4-2.2l-.1-.1a2.4 2.4 0 0 1 3.4-3.4l.1.1a2 2 0 0 0 2.2.4h.1a2 2 0 0 0 1.2-1.8V10a2.4 2.4 0 0 1 4.8 0v.1a2 2 0 0 0 1.2 1.8h.1a2 2 0 0 0 2.2-.4l.1-.1a2.4 2.4 0 0 1 3.4 3.4l-.1.1a2 2 0 0 0-.4 2.2v.1a2 2 0 0 0 1.8 1.2H38a2.4 2.4 0 0 1 0 4.8h-.1a2 2 0 0 0-1.9 1.2z" />
          </svg>
        }
        title="Settings coming soon"
        description="Account settings, notification preferences, and accessibility options will be configurable here."
      />
    </div>
  );
}

export default SettingsPage;
