import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import {
  getAllAssessments,
  getLearnerAssessments,
  getLearnerAssessmentResults,
  syncAssessmentsFromBackend,
  syncAssessmentResultsFromBackend,
} from '../services/storageService';
import { PageHeader, Button, Badge, Modal } from '../components';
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
          {assessment.questionsCount || (Array.isArray(assessment.questions) ? assessment.questions.length : assessment.questions) || 10} questions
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
  const [activeTab, setActiveTab] = useState('available'); // 'available' | 'results'
  const [selectedResult, setSelectedResult] = useState(null);

  const [assessments, setAssessments] = useState(() => getLearnerAssessments(user));
  const [myResults, setMyResults]     = useState(() => getLearnerAssessmentResults(user?.email));

  useEffect(() => {
    const loadData = async () => {
      await syncAssessmentsFromBackend();
      setAssessments(getLearnerAssessments(user));
      await syncAssessmentResultsFromBackend(user?.email);
      setMyResults(getLearnerAssessmentResults(user?.email));
    };
    loadData();
  }, [user]);

  // For custom newly created learners, show assessments created by trainers;
  // Merge user quiz results into status & score per assessment
  const rawList = user?.isCustom
    ? assessments.filter((a) => a.isTrainerAdded)
    : (assessments.length > 0 ? assessments : getAllAssessments());

  const displayedAssessments = rawList.map((a) => {
    const userResult = myResults.find((r) => String(r.assessmentId) === String(a.id));
    if (userResult) {
      return {
        ...a,
        status: 'completed',
        score: userResult.score,
        passed: userResult.passed,
      };
    }
    return a;
  });

  const available  = displayedAssessments.filter((a) => a.status !== 'completed');
  const completed  = displayedAssessments.filter((a) => a.status === 'completed');
  const avgScore   = myResults.length
    ? Math.round(myResults.reduce((s, a) => s + a.score, 0) / myResults.length)
    : (completed.length ? Math.round(completed.reduce((s, a) => s + (a.score || 0), 0) / completed.length) : 0);

  return (
    <div className="assessments-page">
      <PageHeader
        title="Assessments & Knowledge Validation"
        description="Attempt subject-wise quizzes, track your scores, and review detailed answer breakdowns."
        breadcrumb={[{ label: 'Assessments' }]}
      />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Available Quizzes', value: available.length,  icon: 'assessment', color: '#EFF6FF', iconColor: 'var(--color-primary)' },
          { label: 'Submissions Recorded', value: myResults.length,  icon: 'check',      color: '#ECFDF5', iconColor: 'var(--color-success)' },
          { label: 'Avg Performance',  value: `${avgScore}%`,   icon: 'chart',      color: '#F5F3FF', iconColor: 'var(--color-secondary)' },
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

      {/* View Switcher Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', borderBottom: '1px solid var(--color-border)', marginTop: 'var(--space-6)' }}>
        <button
          type="button"
          onClick={() => setActiveTab('available')}
          style={{
            padding: 'var(--space-3) var(--space-4)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'available' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeTab === 'available' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          }}
        >
          📝 Questionnaires & Quizzes ({available.length + completed.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('results')}
          style={{
            padding: 'var(--space-3) var(--space-4)',
            border: 'none',
            background: 'transparent',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: activeTab === 'results' ? '2px solid var(--color-primary)' : '2px solid transparent',
            color: activeTab === 'results' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
          }}
        >
          📊 My Verified Quiz Results ({myResults.length})
        </button>
      </div>

      {/* Tab 1: Available & Completed Assessments */}
      {activeTab === 'available' && (
        <>
          <section aria-labelledby="available-heading" style={{ marginTop: 'var(--space-6)' }}>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <h2 id="available-heading" style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>Available Quizzes & Questionnaires</h2>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
                Complete these evaluations to validate your subject competency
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
                  No pending assessments. When your trainers publish quizzes, they will be listed here.
                </div>
              ) : (
                available.map((a) => (
                  <AssessmentCard key={a.id} assessment={a} onStart={(id) => navigate(`/assessment/${id}`)} />
                ))
              )}
            </div>
          </section>

          {completed.length > 0 && (
            <section aria-labelledby="completed-heading" style={{ marginTop: 'var(--space-8)' }}>
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <h2 id="completed-heading" style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>Completed Assessments</h2>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
                  Your past assessment completion records
                </p>
              </div>
              <div className="assessments-grid">
                {completed.map((a) => (
                  <AssessmentCard key={a.id} assessment={a} onStart={(id) => navigate(`/assessment/${id}`)} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Tab 2: My Verified Quiz Results History */}
      {activeTab === 'results' && (
        <section style={{ marginTop: 'var(--space-6)' }}>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 700, margin: 0 }}>My Quiz Performance & Score Log</h2>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 'var(--space-1) 0 0' }}>
              Detailed submission records accessible to you, your trainers, and institutional administrators.
            </p>
          </div>

          {myResults.length === 0 ? (
            <div style={{
              background: 'var(--color-bg-surface)',
              border: '1px dashed var(--color-border)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-8) var(--space-6)',
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}>
              No quiz submissions recorded yet. Take an available quiz above to view your score breakdown.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {myResults.map((r) => (
                <div
                  key={r.id}
                  style={{
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-4) var(--space-5)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-3)',
                    boxShadow: 'var(--shadow-xs)',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <strong style={{ fontSize: 'var(--font-size-base)' }}>{r.assessmentTitle}</strong>
                      <Badge variant={r.passed ? 'success' : 'danger'} size="sm">
                        {r.passed ? `✓ Passed (${r.score}%)` : `✗ Needs Retake (${r.score}%)`}
                      </Badge>
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                      Course: <strong>{r.course}</strong> · Evaluator: <strong>{r.trainerName}</strong> · Submitted: {r.submittedAt}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: r.passed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {r.score}%
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                        Pass mark: {r.passingScore}%
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedResult(r)}
                    >
                      View Breakdown →
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Detailed Result Breakdown Modal */}
      <Modal
        isOpen={!!selectedResult}
        onClose={() => setSelectedResult(null)}
        title={`Quiz Performance Details — ${selectedResult?.assessmentTitle}`}
        size="lg"
      >
        {selectedResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '74vh', overflowY: 'auto', paddingRight: 4 }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)' }}>{selectedResult.assessmentTitle}</h4>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  Course: {selectedResult.course} · Lead Trainer: {selectedResult.trainerName} · Date: {selectedResult.submittedAt}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: selectedResult.passed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {selectedResult.score}%
                </div>
                <Badge variant={selectedResult.passed ? 'success' : 'danger'} size="sm">
                  {selectedResult.passed ? `✓ Passed (Threshold: ${selectedResult.passingScore}%)` : '✗ Not Passed'}
                </Badge>
              </div>
            </div>

            <h4 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--font-size-sm)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Question-by-Question Review ({selectedResult.questionDetails?.length || 0} Questions)
            </h4>

            {(!selectedResult.questionDetails || selectedResult.questionDetails.length === 0) ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                Your assessment has been officially verified with score {selectedResult.score}%.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {selectedResult.questionDetails.map((qd, idx) => (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid var(--color-border)',
                      borderLeft: `4px solid ${qd.isCorrect ? 'var(--color-success)' : 'var(--color-danger)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: 'var(--space-3) var(--space-4)',
                      background: 'var(--color-bg-surface)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <strong style={{ fontSize: 'var(--font-size-sm)' }}>
                        Q{idx + 1}. {qd.question}
                      </strong>
                      <Badge variant={qd.isCorrect ? 'success' : 'danger'} size="sm">
                        {qd.isCorrect ? 'Correct' : 'Incorrect'}
                      </Badge>
                    </div>

                    <div style={{ fontSize: 'var(--font-size-xs)', display: 'flex', flexDirection: 'column', gap: 4, marginTop: 'var(--space-2)' }}>
                      <div>
                        <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Your Selected Answer: </span>
                        <span style={{ color: qd.isCorrect ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>
                          {(qd.learnerSelected || []).join('; ') || 'No answer'}
                        </span>
                      </div>
                      {!qd.isCorrect && (
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Correct Answer(s): </span>
                          <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                            {(qd.correctAnswers || []).join('; ')}
                          </span>
                        </div>
                      )}
                      {qd.explanation && (
                        <div style={{ color: 'var(--color-text-muted)', fontStyle: 'italic', marginTop: 2 }}>
                          💡 {qd.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
              <Button variant="outline" size="sm" onClick={() => setSelectedResult(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AssessmentsPage;
