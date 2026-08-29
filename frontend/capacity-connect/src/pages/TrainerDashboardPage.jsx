import { useState } from 'react';
import {
  trainerProfile,
  trainerStats,
  trainerCourses,
  upcomingTrainingSessions,
  learnerProgressSummary,
  assessmentSummary,
} from '../data/trainerData';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './TrainerDashboardPage.css';

/* ── Quick action modal placeholder ─────────────────────── */
function ActionModal({ title, isOpen, onClose, children }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="md"
      footer={
        <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
          <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="primary" size="sm" onClick={onClose}>Save (Demo)</Button>
        </div>
      }
    >
      {children}
    </Modal>
  );
}

/* ── Simple form field helper ─────────────────────────────── */
function FormField({ label, id, type = 'text', placeholder }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      <label htmlFor={id} style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{label}</label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        style={{ padding: 'var(--space-3) var(--space-4)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-family-base)', fontSize: 'var(--font-size-sm)', outline: 'none' }}
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   TrainerDashboardPage
   ══════════════════════════════════════════════════════════════ */
function TrainerDashboardPage() {
  const [activeModal, setActiveModal] = useState(null);

  const initials = trainerProfile.name.split(' ').map((n) => n[0]).join('').slice(0, 2);

  return (
    <div className="trainer-page">
      <PageHeader
        title="Trainer Dashboard"
        description="Manage your courses, training sessions, and track learner progress."
        breadcrumb={[{ label: 'Trainer Dashboard' }]}
      />

      {/* ── Trainer Banner ─────────────────────────── */}
      <div className="trainer-banner">
        <div className="trainer-banner__left">
          <div className="trainer-banner__avatar">{initials}</div>
          <div>
            <h2 className="trainer-banner__name">Welcome, {trainerProfile.name.split(' ')[0]}!</h2>
            <p className="trainer-banner__role">{trainerProfile.role}</p>
            <p className="trainer-banner__dept">{trainerProfile.department} · {trainerProfile.specialisation}</p>
          </div>
        </div>
        <div className="trainer-banner__actions">
          {[
            { label: '+ Create Course',    modal: 'course'    },
            { label: '+ Create Training',  modal: 'training'  },
            { label: '+ Create Assessment',modal: 'assessment' },
          ].map((a) => (
            <button key={a.modal} className="trainer-action-btn" onClick={() => setActiveModal(a.modal)}>
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Stats ──────────────────────────────────── */}
      <section className="trainer-stats" aria-label="Trainer statistics">
        {trainerStats.map((s) => (
          <div key={s.id} className="trainer-stat">
            <div className={`trainer-stat__icon trainer-stat__icon--${s.color}`}>
              <Icon name={s.icon} size={20} />
            </div>
            <div>
              <div className="trainer-stat__val">{s.value}</div>
              <div className="trainer-stat__label">{s.label}</div>
              <div className="trainer-stat__change">{s.change}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ── My Courses + Upcoming Sessions ─────────── */}
      <div className="trainer-two-col">
        {/* My Courses */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <h2 className="trainer-section__title">My Courses</h2>
            <Button variant="ghost" size="sm" onClick={() => setActiveModal('course')}>+ New</Button>
          </div>
          <div className="trainer-section__body">
            {trainerCourses.map((course) => (
              <div key={course.id} className="trainer-course-row">
                <div className="trainer-course-row__top">
                  <div>
                    <p className="trainer-course-row__name">{course.title}</p>
                    <div className="trainer-course-row__meta">
                      <span>{course.category}</span>
                      <span>·</span>
                      <span>{course.learners}/{course.enrolled} learners</span>
                      <span>·</span>
                      <span>Updated {course.lastUpdated}</span>
                    </div>
                  </div>
                  <Badge variant={course.statusVariant} size="sm" dot>{course.status}</Badge>
                </div>
                <ProgressBar
                  value={course.completionRate}
                  variant="primary"
                  size="sm"
                  label="Completion"
                  showValue
                />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Training Sessions */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <h2 className="trainer-section__title">Upcoming Training</h2>
            <Button variant="ghost" size="sm" onClick={() => setActiveModal('training')}>+ New</Button>
          </div>
          <div className="trainer-section__body">
            {upcomingTrainingSessions.map((s) => (
              <div key={s.id} className="trainer-session">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                  <h3 className="trainer-session__title">{s.title}</h3>
                  <Badge variant={s.statusVariant} size="sm">{s.status}</Badge>
                </div>
                <div className="trainer-session__meta">
                  <span>📅 {s.date}</span>
                  <span>🕐 {s.time}</span>
                  <span>👥 {s.participants}/{s.maxParticipants} participants</span>
                  <span>📍 {s.mode}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Learner Progress + Assessment Summary ─── */}
      <div className="trainer-two-col">
        {/* Learner Progress */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <h2 className="trainer-section__title">Learner Progress</h2>
            <Badge variant="neutral" size="sm">{learnerProgressSummary.length} shown</Badge>
          </div>
          <div className="trainer-section__body">
            {learnerProgressSummary.map((l) => (
              <div key={l.id} className="trainer-learner-row">
                <div className="trainer-learner-avatar">
                  {l.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div className="trainer-learner-info">
                  <div className="trainer-learner-name">{l.name}</div>
                  <div className="trainer-learner-course">{l.course}</div>
                </div>
                <Badge variant={l.statusVariant} size="sm">{l.status}</Badge>
                <div className="trainer-learner-prog">
                  <ProgressBar value={l.progress} size="sm" variant={l.statusVariant === 'danger' ? 'danger' : 'primary'} showValue />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Summary */}
        <div className="trainer-section">
          <div className="trainer-section__header">
            <h2 className="trainer-section__title">Assessments</h2>
            <Button variant="ghost" size="sm" onClick={() => setActiveModal('assessment')}>+ New</Button>
          </div>
          <div className="trainer-section__body">
            {[
              { label: 'Pending Review',   value: assessmentSummary.pending,       icon: 'assessment', color: '#FEF2F2', iconColor: 'var(--color-danger)'   },
              { label: 'Completed',        value: assessmentSummary.completed,      icon: 'check',      color: '#ECFDF5', iconColor: 'var(--color-success)'  },
              { label: 'Average Score',    value: `${assessmentSummary.averageScore}%`, icon: 'chart',  color: '#EFF6FF', iconColor: 'var(--color-primary)'  },
              { label: 'Pass Rate',        value: `${assessmentSummary.passRate}%`, icon: 'target',    color: '#F5F3FF', iconColor: 'var(--color-secondary)' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: item.color, color: item.iconColor, flexShrink: 0 }}>
                  <Icon name={item.icon} size={16} />
                </span>
                <span style={{ flex: 1, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>{item.label}</span>
                <span style={{ fontSize: 'var(--font-size-base)', fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Modals ─────────────────────────────────── */}
      <ActionModal title="Create New Course" isOpen={activeModal === 'course'} onClose={() => setActiveModal(null)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <FormField id="course-title" label="Course Title" placeholder="e.g. Advanced Leadership" />
          <FormField id="course-cat" label="Category" placeholder="e.g. Leadership" />
          <FormField id="course-dur" label="Duration (hours)" type="number" placeholder="e.g. 8" />
          <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
            📋 This is a frontend-only form. Data will persist to Spring Boot when backend is integrated.
          </p>
        </div>
      </ActionModal>

      <ActionModal title="Create Training Session" isOpen={activeModal === 'training'} onClose={() => setActiveModal(null)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <FormField id="training-title" label="Training Title" placeholder="e.g. Leadership Workshop" />
          <FormField id="training-date" label="Date" type="date" />
          <FormField id="training-max" label="Max Participants" type="number" placeholder="e.g. 30" />
          <FormField id="training-mode" label="Mode" placeholder="e.g. Online / In-Person / Hybrid" />
        </div>
      </ActionModal>

      <ActionModal title="Create Assessment" isOpen={activeModal === 'assessment'} onClose={() => setActiveModal(null)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <FormField id="assess-title" label="Assessment Title" placeholder="e.g. Leadership Fundamentals Quiz" />
          <FormField id="assess-course" label="Related Course" placeholder="e.g. Leadership Fundamentals" />
          <FormField id="assess-dur" label="Duration (minutes)" type="number" placeholder="e.g. 20" />
          <FormField id="assess-pass" label="Passing Score (%)" type="number" placeholder="e.g. 70" />
        </div>
      </ActionModal>
    </div>
  );
}

export default TrainerDashboardPage;
