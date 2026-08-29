import { useState, useMemo } from 'react';
import { adminTrainings } from '../data/adminData';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminManagement.css';

const STATUSES = ['All Status', 'Confirmed', 'Registration Open', 'Draft', 'Completed'];

function AdminTrainingPage() {
  const [search, setSearch]           = useState('');
  const [status, setStatus]           = useState('All Status');
  const [createModal, setCreateModal] = useState(false);

  const filtered = useMemo(() => {
    let result = adminTrainings;
    if (search) result = result.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()) || t.trainer.toLowerCase().includes(search.toLowerCase()));
    if (status !== 'All Status') result = result.filter((t) => t.status === status);
    return result;
  }, [search, status]);

  return (
    <div className="mgmt-page">
      <PageHeader
        title="Training Management"
        description="Schedule, edit, and manage training sessions and workshops."
        breadcrumb={[{ label: 'Administration', href: '/admin' }, { label: 'Training' }]}
        actions={
          <Button variant="primary" size="sm" onClick={() => setCreateModal(true)} leftIcon={<Icon name="training" size={14} />}>
            Create Training
          </Button>
        }
      />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Total Sessions',    val: adminTrainings.length,                                      color: '#EFF6FF', iconColor: 'var(--color-primary)',   icon: 'training'  },
          { label: 'Confirmed',          val: adminTrainings.filter(t=>t.status==='Confirmed').length,    color: '#ECFDF5', iconColor: 'var(--color-success)',   icon: 'check'     },
          { label: 'Open Registration',  val: adminTrainings.filter(t=>t.status==='Registration Open').length, color: '#F5F3FF', iconColor: 'var(--color-secondary)', icon: 'users' },
          { label: 'Completed',          val: adminTrainings.filter(t=>t.status==='Completed').length,    color: '#FFFBEB', iconColor: 'var(--color-warning)',   icon: 'assessment'},
        ].map((s)=>(
          <div key={s.label} style={{ background:'var(--color-bg-surface)',border:'1px solid var(--color-border)',borderRadius:'var(--radius-xl)',padding:'var(--space-5) var(--space-6)',display:'flex',alignItems:'center',gap:'var(--space-4)',boxShadow:'var(--shadow-xs)' }}>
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
          <input type="search" placeholder="Search training..." value={search} onChange={(e) => setSearch(e.target.value)} id="training-search" aria-label="Search training" />
        </div>
        <select className="mgmt-select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <span style={{ marginLeft: 'auto', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
          {filtered.length} session{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="mgmt-table-wrapper">
        <div className="mgmt-table-scroll">
          <table className="mgmt-table" aria-label="Training management table">
            <thead>
              <tr>
                <th>Training Title</th>
                <th>Trainer</th>
                <th>Date</th>
                <th>Participants</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td><div className="mgmt-table__name">{t.title}</div></td>
                  <td style={{ whiteSpace: 'nowrap' }}>{t.trainer}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{t.date}</td>
                  <td>{t.participants}</td>
                  <td>
                    <div className="mgmt-progress-col">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                        <div style={{ flex: 1, background: 'var(--color-gray-200)', borderRadius: 'var(--radius-full)', height: 6, overflow: 'hidden' }}>
                          <div style={{ width: `${Math.round((t.participants / t.maxParticipants) * 100)}%`, height: '100%', background: t.participants >= t.maxParticipants ? 'var(--color-danger)' : 'var(--color-success)', borderRadius: 'var(--radius-full)' }} />
                        </div>
                        <span>{t.participants}/{t.maxParticipants}</span>
                      </div>
                    </div>
                  </td>
                  <td><Badge variant={t.statusVariant} size="sm" dot>{t.status}</Badge></td>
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
          <span>Showing {filtered.length} of {adminTrainings.length} sessions</span>
        </div>
      </div>

      {/* Create Training Modal */}
      <Modal isOpen={createModal} onClose={() => setCreateModal(false)} title="Create Training Session" size="md"
        footer={<div style={{ display:'flex',gap:'var(--space-3)',justifyContent:'flex-end' }}>
          <Button variant="outline" size="sm" onClick={() => setCreateModal(false)}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={() => setCreateModal(false)}>Create (Demo)</Button>
        </div>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {[
            { id: 't-title',   label: 'Training Title',        placeholder: 'e.g. Leadership Workshop' },
            { id: 't-trainer', label: 'Trainer',               placeholder: 'e.g. Sarah Williams' },
            { id: 't-date',    label: 'Date',                  type: 'date' },
            { id: 't-max',     label: 'Max Participants',      placeholder: 'e.g. 30' },
            { id: 't-mode',    label: 'Mode',                  placeholder: 'e.g. Online / In-Person' },
          ].map((f) => (
            <div key={f.id} style={{ display:'flex',flexDirection:'column',gap:'var(--space-2)' }}>
              <label htmlFor={f.id} style={{ fontSize:'var(--font-size-sm)',fontWeight:600 }}>{f.label}</label>
              <input id={f.id} type={f.type || 'text'} placeholder={f.placeholder || ''} style={{ padding:'var(--space-3) var(--space-4)',border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',fontFamily:'var(--font-family-base)',fontSize:'var(--font-size-sm)',outline:'none' }} />
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}

export default AdminTrainingPage;
