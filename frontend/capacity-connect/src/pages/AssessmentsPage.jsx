import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getAllAssessments } from '../services/storageService';
import { PageHeader, Button, Badge } from '../components';
import Icon from '../components/Icon/Icon';
import './AssessmentsPage.css';

/* ── Assessment card ──────────────────────────────────────── */
function AssessmentCard({ assessment, onStart }) {
  const isCompleted = assessment.status === 'completed';
  const passed = isCompleted && assessment.score >= assessment.passingScore;

  return (
    <div className="assessment-card">
      <div className="assessment-card__header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
          <h3 className="assessment-card__title">{assessment.title}</h3>
          <p className="assessment-card__course">{assessment.course}</p>
        </div>
        <Badge
          variant={isCompleted ? (passed ? 'success' : 'danger') : 'neutral'}
          size="sm"
          dot
        >
          {isCompleted ? (passed ? 'Passed' : 'Failed') : 'Available'}
        </Badge>
      </div>

      <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
        {assessment.description || 'Evaluates competencies and practical module understanding.'}
      </p>

      <div className="assessment-card__meta">
        <span className="assessment-card__meta-item">
          <Icon name="assessment" size={14} />
          {assessment.questions} questions
        </span>
        <span className="assessment-card__meta-item">
          ⏱ {assessment.duration} min
        </span>
        <Badge variant="neutral" size="sm">{assessment.difficulty || 'Intermediate'}</Badge>
        {assessment.isTrainerAdded && (
          <Badge variant="secondary" size="sm">Trainer Assignment</Badge>
        )}
      </div>

      {isCompleted ? (
        <div className="assessment-card__score">
          <span className="assessment-card__score-val">{assessment.score}%</span>
          <div className="assessment-card__score-label">
            <div style={{ fontWeight: 600 }}>{passed ? '✓ Passed' : '✗ Not Passed'}</div>
            <div>Passing: {assessment.passingScore}%</div>
          </div>
        </div>
      ) : (
        <Button
          variant="primary"
          size="sm"
          onClick={() => onStart(assessment.id)}
          leftIcon={<Icon name="arrowRight" size={14} />}
        >
          Start Assessment
        </Button>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   AssessmentsPage
   ══════════════════════════════════════════════════════════════ */
function AssessmentsPage() {
  const navigate = useNavigate();
  const { user } = useUser();
  const allAssessments = getAllAssessments();

  // For custom newly created learners, show assessments created by trainers
  const displayedAssessments = user?.isCustom
    ? allAssessments.filter((a) => a.isTrainerAdded)
    : allAssessments;

  const available  = displayedAssessments.filter((a) => a.status === 'available');
  const completed  = displayedAssessments.filter((a) => a.status === 'completed');
  const avgScore   = completed.length
    ? Math.round(completed.reduce((s, a) => s + a.score, 0) / completed.length)
    : 0;

  return (
    <div className="assessments-page">
      <PageHeader
        title="Assessments"
        description="Test your knowledge, validate your skills, and contribute to your competency profile."
        breadcrumb={[{ label: 'Assessments' }]}
      />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Available',  value: available.length,  icon: 'assessment', color: '#EFF6FF', iconColor: 'var(--color-primary)' },
          { label: 'Completed',  value: completed.length,  icon: 'check',      color: '#ECFDF5', iconColor: 'var(--color-success)' },
          { label: 'Avg Score',  value: `${avgScore}%`,   icon: 'chart',      color: '#F5F3FF', iconColor: 'var(--color-secondary)' },
        ].map((s) => (
          <div key={s.label} style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5) var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-4)', boxShadow: 'var(--shadow-xs)' }}>
            <span style={{ width: 44, height: 44, borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: s.color, color: s.iconColor, flexShrink: 0 }}>
              <Icon name={s.icon} size={20} />
            </span>
            <div>
              <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginTop: 2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Available assessments */}
      <section aria-labelledby="available-heading">
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <h2 id="available-heading" style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>Available Assessments</h2>
          <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
            Start these assessments to validate your knowledge
          </p>
        </div>
        <div className="assessments-grid">
          {available.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1',
              background: 'var(--color-bg-surface)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-8) var(--space-6)',
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}>
              No assessments available yet. When your trainers add assignments or quizzes, they will be listed here.
            </div>
          ) : (
            available.map((a) => (
              <AssessmentCard key={a.id} assessment={a} onStart={(id) => navigate(`/assessment/${id}`)} />
            ))
          )}
        </div>
      </section>

      {/* Completed assessments */}
      {completed.length > 0 && (
        <section aria-labelledby="completed-heading">
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h2 id="completed-heading" style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>Completed Assessments</h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
              Your past assessment results
            </p>
          </div>
          <div className="assessments-grid">
            {completed.map((a) => (
              <AssessmentCard key={a.id} assessment={a} onStart={(id) => navigate(`/assessment/${id}`)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default AssessmentsPage;
