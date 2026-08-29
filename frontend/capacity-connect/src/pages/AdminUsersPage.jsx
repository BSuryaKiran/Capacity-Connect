import { useState, useMemo } from 'react';
import { adminUsers as initialStaticUsers } from '../data/adminData';
import { getUsers, approveUser as storageApproveUser, updateUserRole as storageUpdateUserRole } from '../services/storageService';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminManagement.css';

const ROLES    = ['All Roles', 'Admin', 'Trainer', 'Learner'];
const STATUSES = ['All Status', 'Active', 'Pending Approval', 'Inactive'];

// Pre-seeded pending users for immediate demonstration
const INITIAL_DEMO_USERS = [
  ...initialStaticUsers.map((u, idx) => ({
    ...u,
    status: idx === 1 ? 'Pending Approval' : u.status || 'Active',
    qualifications: 'Master of Public Administration',
    workExperience: '4 years Department Officer',
  })),
];

function AdminUsersPage() {
  const [usersList, setUsersList] = useState(() => {
    const custom = getUsers();
    return [...custom, ...INITIAL_DEMO_USERS];
  });
  const [search, setSearch]     = useState('');
  const [role, setRole]         = useState('All Roles');
  const [status, setStatus]     = useState('All Status');
  const [selectedUser, setSelectedUser] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'pending'

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleApprove = (userId, userName) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: 'Active' } : u))
    );
    storageApproveUser(userId);
    showToast(`Trainee "${userName}" has been officially approved!`);
  };

  const handleReject = (userId, userName) => {
    setUsersList((prev) => prev.filter((u) => u.id !== userId));
    showToast(`User registration for "${userName}" was declined.`);
  };

  const handleRoleChange = (userId, newRole, userName) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
    storageUpdateUserRole(userId, newRole);
    if (selectedUser?.id === userId) {
      setSelectedUser((prev) => ({ ...prev, role: newRole }));
    }
    showToast(`User "${userName}" role changed to ${newRole}!`);
  };

  const pendingCount = usersList.filter((u) => u.status === 'Pending Approval').length;

  const filtered = useMemo(() => {
    let result = usersList;
    if (activeTab === 'pending') {
      result = result.filter((u) => u.status === 'Pending Approval');
    }
    if (search) result = result.filter((u) => (u.name || '').toLowerCase().includes(search.toLowerCase()) || (u.email || '').toLowerCase().includes(search.toLowerCase()));
    if (role !== 'All Roles') result = result.filter((u) => u.role === role);
    if (status !== 'All Status') result = result.filter((u) => u.status === status);
    return result;
  }, [usersList, activeTab, search, role, status]);

  const roleVariant = { Admin: 'danger', Trainer: 'secondary', Learner: 'primary' };

  return (
    <div className="mgmt-page">
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: 'var(--space-6)',
          right: 'var(--space-6)',
          background: 'var(--color-gray-900)',
          color: '#fff',
          padding: 'var(--space-3) var(--space-5)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          zIndex: 9999,
        }}>
          <Icon name="check" size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      <PageHeader
        title="User & Role Governance"
        description="Verify registrations, approve pending trainee accounts, and manage role permissions."
        breadcrumb={[{ label: 'Administration', href: '/admin' }, { label: 'Users & Roles' }]}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <Button
              variant={activeTab === 'pending' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab(activeTab === 'pending' ? 'all' : 'pending')}
            >
              ⏳ Pending Approvals ({pendingCount})
            </Button>
          </div>
        }
      />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Total Users',       val: usersList.length,                                      color: '#EFF6FF', iconColor: 'var(--color-primary)',   icon: 'users'    },
          { label: 'Pending Approvals', val: pendingCount,                                          color: '#FEF3C7', iconColor: 'var(--color-warning)',   icon: 'target'   },
          { label: 'Trainers',          val: usersList.filter(u=>u.role==='Trainer').length,        color: '#F5F3FF', iconColor: 'var(--color-secondary)', icon: 'training' },
          { label: 'Learners',          val: usersList.filter(u=>u.role==='Learner').length,        color: '#ECFDF5', iconColor: 'var(--color-success)',   icon: 'learning' },
        ].map((s)=>(
          <div key={s.label} style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5) var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', boxShadow: 'var(--shadow-xs)' }}>
            <span style={{ width:40,height:40,borderRadius:'var(--radius-md)',display:'flex',alignItems:'center',justifyContent:'center',background:s.color,color:s.iconColor,flexShrink:0 }}><Icon name={s.icon} size={18}/></span>
            <div>
              <div style={{ fontSize:'var(--font-size-xl)',fontWeight:800,lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:'var(--font-size-sm)',color:'var(--color-text-secondary)',marginTop:2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* View Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', borderBottom: '1px solid var(--color-border)', marginTop: 'var(--space-2)' }}>
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          style={{
            padding: 'var(--space-3) var(--space-4)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'all' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeTab === 'all' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          }}
        >
          All Users ({usersList.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pending')}
          style={{
            padding: 'var(--space-3) var(--space-4)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'pending' ? '2px solid var(--color-warning)' : '2px solid transparent',
            color: activeTab === 'pending' ? 'var(--color-warning)' : 'var(--color-text-secondary)',
          }}
        >
          Pending User Approvals ({pendingCount})
        </button>
      </div>

      {/* Toolbar */}
      <div className="mgmt-toolbar">
        <div className="mgmt-search">
          <Icon name="knowledge" size={16} />
          <input
            type="search"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="user-search"
            aria-label="Search users"
          />
        </div>
        <select className="mgmt-select" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select className="mgmt-select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span style={{ marginLeft: 'auto', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="mgmt-table-wrapper">
        <div className="mgmt-table-scroll">
          <table className="mgmt-table" aria-label="User management table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Qualifications & Experience</th>
                <th>Role & Approval Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="mgmt-table__name">{u.name}</div>
                  </td>
                  <td><span className="mgmt-table__email">{u.email}</span></td>
                  <td><Badge variant={roleVariant[u.role] || 'neutral'} size="sm">{u.role}</Badge></td>
                  <td>{u.department}</td>
                  <td>
                    <Badge variant={u.status === 'Active' ? 'success' : u.status === 'Pending Approval' ? 'warning' : 'neutral'} size="sm" dot>
                      {u.status}
                    </Badge>
                  </td>
                  <td style={{ fontSize: 'var(--font-size-xs)', maxWidth: 220 }}>
                    <div style={{ fontWeight: 600 }}>{u.qualifications || 'Graduate in Administration'}</div>
                    <div style={{ color: 'var(--color-text-muted)' }}>{u.workExperience || 'Civil Services Member'}</div>
                  </td>
                  <td>
                    <div className="mgmt-table__actions" style={{ gap: 'var(--space-2)' }}>
                      {u.status === 'Pending Approval' ? (
                        <>
                          <button
                            className="mgmt-action-btn"
                            style={{ background: 'var(--color-success)', color: '#fff', border: 'none', padding: '4px 10px' }}
                            onClick={() => handleApprove(u.id, u.name)}
                          >
                            Approve
                          </button>
                          <button
                            className="mgmt-action-btn"
                            style={{ color: 'var(--color-danger)' }}
                            onClick={() => handleReject(u.id, u.name)}
                          >
                            Decline
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="mgmt-action-btn" onClick={() => setSelectedUser(u)}>
                            Manage Role
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mgmt-table-footer">
          <span>Showing {filtered.length} of {usersList.length} total users</span>
        </div>
      </div>

      {/* View & Role Management Modal */}
      <Modal
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title={`User Governance & Role Management — ${selectedUser?.name}`}
        size="md"
      >
        {selectedUser && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <strong>{selectedUser.name}</strong>
                <Badge variant={roleVariant[selectedUser.role] || 'neutral'}>{selectedUser.role}</Badge>
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                Email: {selectedUser.email} · Department: {selectedUser.department}
              </div>
            </div>

            {/* Role Management Dropdown */}
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: 6 }}>
                Assign Platform User Role
              </label>
              <p style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                Changing role immediately updates access permissions across dashboards and portal routing.
              </p>
              <select
                value={selectedUser.role}
                onChange={(e) => handleRoleChange(selectedUser.id, e.target.value, selectedUser.name)}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}
              >
                <option value="Learner">Trainee / Learner</option>
                <option value="Trainer">Trainer (Instructor)</option>
                <option value="Admin">Administrator</option>
              </select>
            </div>

            {/* Qualifications & Profile */}
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div><strong>Academic Qualifications:</strong> {selectedUser.qualifications || 'B.A. in Public Administration'}</div>
              <div><strong>Work Experience:</strong> {selectedUser.workExperience || '3 years Department Service'}</div>
              <div><strong>Status:</strong> {selectedUser.status}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              {selectedUser.status === 'Pending Approval' && (
                <Button variant="primary" size="sm" onClick={() => { handleApprove(selectedUser.id, selectedUser.name); setSelectedUser(null); }}>
                  Approve Trainee Account
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => setSelectedUser(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AdminUsersPage;
