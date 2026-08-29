import { useState, useMemo } from 'react';
import { adminUsers } from '../data/adminData';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminManagement.css';

const ROLES    = ['All Roles', 'Admin', 'Trainer', 'Learner'];
const STATUSES = ['All Status', 'Active', 'Inactive'];

function AdminUsersPage() {
  const [search, setSearch]     = useState('');
  const [role, setRole]         = useState('All Roles');
  const [status, setStatus]     = useState('All Status');
  const [selectedUser, setSelectedUser] = useState(null);

  const filtered = useMemo(() => {
    let result = adminUsers;
    if (search) result = result.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
    if (role !== 'All Roles') result = result.filter((u) => u.role === role);
    if (status !== 'All Status') result = result.filter((u) => u.status === status);
    return result;
  }, [search, role, status]);

  const roleVariant = { Admin: 'danger', Trainer: 'secondary', Learner: 'primary' };

  return (
    <div className="mgmt-page">
      <PageHeader
        title="User Management"
        description="View and manage all platform users across departments."
        breadcrumb={[{ label: 'Administration', href: '/admin' }, { label: 'Users' }]}
        actions={<Button variant="primary" size="sm" leftIcon={<Icon name="users" size={14} />}>Add User</Button>}
      />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Total Users',  val: adminUsers.length,                                     color: '#EFF6FF', iconColor: 'var(--color-primary)',   icon: 'users'    },
          { label: 'Admins',       val: adminUsers.filter(u=>u.role==='Admin').length,          color: '#FEF2F2', iconColor: 'var(--color-danger)',    icon: 'settings' },
          { label: 'Trainers',     val: adminUsers.filter(u=>u.role==='Trainer').length,        color: '#F5F3FF', iconColor: 'var(--color-secondary)', icon: 'training' },
          { label: 'Learners',     val: adminUsers.filter(u=>u.role==='Learner').length,        color: '#ECFDF5', iconColor: 'var(--color-success)',   icon: 'learning' },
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

      {/* Toolbar */}
      <div className="mgmt-toolbar">
        <div className="mgmt-search">
          <Icon name="knowledge" size={16} />
          <input
            type="search"
            placeholder="Search users..."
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
                <th>Joined</th>
                <th>Actions</th>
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
                  <td><Badge variant={u.status === 'Active' ? 'success' : 'neutral'} size="sm" dot>{u.status}</Badge></td>
                  <td style={{ whiteSpace: 'nowrap' }}>{u.joined}</td>
                  <td>
                    <div className="mgmt-table__actions">
                      <button className="mgmt-action-btn" onClick={() => setSelectedUser(u)}>View</button>
                      <button className="mgmt-action-btn">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mgmt-table-footer">
          <span>Showing {filtered.length} of {adminUsers.length} users</span>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="mgmt-action-btn" disabled>← Prev</button>
            <button className="mgmt-action-btn" style={{ background: 'var(--color-primary)', color: '#fff', border: 'none' }}>1</button>
            <button className="mgmt-action-btn">Next →</button>
          </div>
        </div>
      </div>

      {/* View User Modal */}
      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title="User Details" size="sm"
        footer={<div style={{ display:'flex',gap:'var(--space-3)',justifyContent:'flex-end' }}>
          <Button variant="outline" size="sm" onClick={() => setSelectedUser(null)}>Close</Button>
          <Button variant="primary" size="sm">Edit User</Button>
        </div>}
      >
        {selectedUser && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { label: 'Name',       value: selectedUser.name       },
              { label: 'Email',      value: selectedUser.email      },
              { label: 'Role',       value: selectedUser.role       },
              { label: 'Department', value: selectedUser.department },
              { label: 'Status',     value: selectedUser.status     },
              { label: 'Joined',     value: selectedUser.joined     },
            ].map((f) => (
              <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-sm)', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>{f.label}</span>
                <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{f.value}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AdminUsersPage;
