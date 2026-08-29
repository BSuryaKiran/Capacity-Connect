import { useState, useMemo } from 'react';
import { adminCourses } from '../data/adminData';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminManagement.css';

const STATUSES = ['All Status', 'Active', 'Draft', 'Completed'];

function AdminCoursesPage() {
  const [search, setSearch]         = useState('');
  const [status, setStatus]         = useState('All Status');
  const [createModal, setCreateModal] = useState(false);

  const filtered = useMemo(() => {
    let result = adminCourses;
    if (search) result = result.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()));
    if (status !== 'All Status') result = result.filter((c) => c.status === status);
    return result;
  }, [search, status]);

  return (
    <div className="mgmt-page">
      <PageHeader
        title="Course Management"
        description="Create, edit, and manage all learning courses on the platform."
        breadcrumb={[{ label: 'Administration', href: '/admin' }, { label: 'Courses' }]}
        actions={
          <Button variant="primary" size="sm" onClick={() => setCreateModal(true)} leftIcon={<Icon name="learning" size={14} />}>
            Create Course
          </Button>
        }
      />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Total Courses', val: adminCourses.length, color: '#EFF6FF', iconColor: 'var(--color-primary)',   icon: 'learning' },
          { label: 'Active',        val: adminCourses.filter(c=>c.status==='Active').length, color: '#ECFDF5', iconColor: 'var(--color-success)',   icon: 'check' },
          { label: 'Drafts',        val: adminCourses.filter(c=>c.status==='Draft').length,  color: '#FFFBEB', iconColor: 'var(--color-warning)',   icon: 'lightbulb' },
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
          <input type="search" placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} id="course-search" aria-label="Search courses" />
        </div>
        <select className="mgmt-select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span style={{ marginLeft: 'auto', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
          {filtered.length} course{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="mgmt-table-wrapper">
        <div className="mgmt-table-scroll">
          <table className="mgmt-table" aria-label="Course management table">
            <thead>
              <tr>
                <th>Course Title</th>
                <th>Category</th>
                <th>Trainer</th>
                <th>Learners</th>
                <th>Completion</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td><div className="mgmt-table__name">{c.title}</div></td>
                  <td><Badge variant="neutral" size="sm">{c.category}</Badge></td>
                  <td style={{ whiteSpace: 'nowrap' }}>{c.trainer}</td>
                  <td>{c.learners}</td>
                  <td>
                    <div className="mgmt-progress-col">
                      <ProgressBar value={c.completionRate} size="sm" variant="primary" showValue />
                    </div>
                  </td>
                  <td><Badge variant={c.statusVariant} size="sm" dot>{c.status}</Badge></td>
                  <td>
                    <div className="mgmt-table__actions">
                      <button className="mgmt-action-btn">View</button>
                      <button className="mgmt-action-btn">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mgmt-table-footer">
          <span>Showing {filtered.length} of {adminCourses.length} courses</span>
        </div>
      </div>

      {/* Create Course Modal */}
      <Modal isOpen={createModal} onClose={() => setCreateModal(false)} title="Create New Course" size="md"
        footer={<div style={{ display:'flex',gap:'var(--space-3)',justifyContent:'flex-end' }}>
          <Button variant="outline" size="sm" onClick={() => setCreateModal(false)}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={() => setCreateModal(false)}>Create (Demo)</Button>
        </div>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {[
            { id: 'c-title', label: 'Course Title',       placeholder: 'e.g. Leadership Fundamentals' },
            { id: 'c-cat',   label: 'Category',           placeholder: 'e.g. Leadership' },
            { id: 'c-trainer',label: 'Trainer',           placeholder: 'e.g. Sarah Williams' },
            { id: 'c-dur',   label: 'Duration (hours)',   placeholder: 'e.g. 8' },
          ].map((f) => (
            <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <label htmlFor={f.id} style={{ fontSize:'var(--font-size-sm)',fontWeight:600 }}>{f.label}</label>
              <input id={f.id} placeholder={f.placeholder} style={{ padding:'var(--space-3) var(--space-4)',border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',fontFamily:'var(--font-family-base)',fontSize:'var(--font-size-sm)',outline:'none' }} />
            </div>
          ))}
          <p style={{ margin:0,fontSize:'var(--font-size-xs)',color:'var(--color-text-muted)' }}>
            📋 Frontend-only form. Backend persistence via Spring Boot will be enabled during integration.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export default AdminCoursesPage;
