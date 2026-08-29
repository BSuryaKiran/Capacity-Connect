import { useState, useMemo } from 'react';
import { useUser } from '../context/UserContext';
import { getLearnerTrainings, getAllTrainings } from '../services/storageService';
import { PageHeader, Button, Badge, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './TrainingPage.css';

const MODES = ['All Modes', 'Online', 'Hybrid', 'In-Person'];

function TrainingPage() {
  const { user } = useUser();
  const [sessions, setSessions] = useState(() => {
    return user?.isCustom ? getLearnerTrainings(user) : getAllTrainings();
  });
  const [modeFilter, setModeFilter] = useState('All Modes');
  const [registered, setRegistered] = useState({});
  const [selectedSession, setSelectedSession] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleRegister = (session) => {
    setRegistered((prev) => ({ ...prev, [session.id]: true }));
    showToast(`Registered for "${session.title}"! Calendar invite sent.`);
  };

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      if (modeFilter === 'All Modes') return true;
      return s.mode && s.mode.toLowerCase().includes(modeFilter.toLowerCase());
    });
  }, [sessions, modeFilter]);

  return (
    <div className="training-page">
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
        title="Training Calendar & Workshops"
        description="Scheduled workshops, interactive seminars, and instructor-led training cohorts."
        breadcrumb={[{ label: 'Training' }, { label: 'Calendar' }]}
        actions={
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>
            {filtered.length} Sessions Available
          </span>
        }
      />

      {/* Mode Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            className={`learning-cat-btn ${modeFilter === m ? 'learning-cat-btn--active' : ''}`}
            onClick={() => setModeFilter(m)}
          >
            {m}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{
          background: 'var(--color-bg-surface)',
          border: '1px dashed var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-12) var(--space-6)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-3)',
        }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--color-bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
            <Icon name="training" size={28} />
          </div>
          <div>
            <h3 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-lg)', fontWeight: 700 }}>
              No Workshops Scheduled Yet
            </h3>
            <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', maxWidth: 480 }}>
              {user?.isCustom
                ? 'Your custom learner profile is ready. As soon as your trainers schedule workshops, they will appear here.'
                : 'No workshops match the selected delivery mode.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="training-grid">
          {filtered.map((s) => (
            <div key={s.id} className="training-card-item">
              <div className="training-card-item__top">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Badge variant={s.statusVariant || 'success'} size="sm">{s.status || 'Confirmed'}</Badge>
                  {s.isTrainerAdded && <Badge variant="secondary" size="sm">Trainer Session</Badge>}
                </div>
                <h3 className="training-card-item__title">{s.title}</h3>
                <div className="training-card-item__info">
                  <span>📅 <strong>{s.date}</strong></span>
                  <span>🕒 {s.time}</span>
                  <span>📍 {s.mode} · {s.location}</span>
                  <span>👤 Trainer: <strong>{s.trainerName || s.trainer || 'Lead Instructor'}</strong></span>
                </div>
              </div>

              <div className="training-card-item__footer">
                <Button variant="ghost" size="sm" onClick={() => setSelectedSession(s)}>
                  Agenda
                </Button>
                <Button
                  variant={registered[s.id] ? 'outline' : 'primary'}
                  size="sm"
                  onClick={() => handleRegister(s)}
                >
                  {registered[s.id] ? 'Registered ✓' : 'Register Now'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Agenda Modal */}
      <Modal isOpen={!!selectedSession} onClose={() => setSelectedSession(null)} title={selectedSession?.title || 'Workshop Details'} size="md">
        {selectedSession && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}>
              <div><strong>Date & Time:</strong> {selectedSession.date} at {selectedSession.time}</div>
              <div><strong>Delivery Mode:</strong> {selectedSession.mode}</div>
              <div><strong>Location:</strong> {selectedSession.location}</div>
              <div><strong>Instructor:</strong> {selectedSession.trainerName || selectedSession.trainer}</div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                Session Agenda & Objectives
              </h4>
              <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                {selectedSession.agenda || 'Interactive case studies on delegation, team resilience, and public sector governance.'}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedSession(null)}>Close</Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => { handleRegister(selectedSession); setSelectedSession(null); }}
              >
                {registered[selectedSession.id] ? 'Registered ✓' : 'Register for Session'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default TrainingPage;
