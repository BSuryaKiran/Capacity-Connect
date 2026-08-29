import { EmptyState, PageHeader, Avatar } from '../components';

function ProfilePage() {
  return (
    <div>
      <PageHeader
        title="My Profile"
        description="View and manage your personal information and preferences."
        breadcrumb={[{ label: 'Profile' }]}
      />
      <EmptyState
        icon={<Avatar size="xl" name="Arjun Mehta" />}
        title="Arjun Mehta"
        description="Profile management, including personal details, department info, and learning history, will be available here."
      />
    </div>
  );
}

export default ProfilePage;
