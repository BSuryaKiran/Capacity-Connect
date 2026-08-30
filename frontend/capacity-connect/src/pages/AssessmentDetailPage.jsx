import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { assessments as staticAssessments, assessmentQuestions as staticQuestions } from '../data/assessmentData';
import { getAssessmentById, saveAssessmentResult, syncAssessmentsFromBackend } from '../services/storageService';
import { useUser } from '../context/UserContext';
import { PageHeader, Button, Badge } from '../components';
import Icon from '../components/Icon/Icon';
import './AssessmentsPage.css';

/* ══════════════════════════════════════════════════════════════
   AssessmentDetailPage — /assessment/:id
   ══════════════════════════════════════════════════════════════ */
function AssessmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();

  // Load from local storage with string ID comparison or fallback to static dataset
  const [assessment, setAssessment] = useState(() => {
    const fromStorage = getAssessmentById(id);
    if (fromStorage) return fromStorage;
    const staticItem = staticAssessments.find((a) => String(a.id) === String(id));
    if (!staticItem) return null;
    const qs = (staticQuestions[id] || staticQuestions[String(id)] || []).map((q, idx) => ({
      id: q.id || `q-${idx + 1}`,
      question: q.question,
      type: 'single',
      options: q.options,
      correctIndices: [q.correctIndex !== undefined ? q.correctIndex : 0],
      explanation: q.explanation || '',
    }));
    return {
      ...staticItem,
      questions: qs,
      questionsCount: qs.length,
    };
  });

  useEffect(() => {
    const sync = async () => {
      await syncAssessmentsFromBackend();
      const updated = getAssessmentById(id);
      if (updated) setAssessment(updated);
    };
    sync();
  }, [id]);

  const questions = assessment?.questions || [];

  const [phase, setPhase]         = useState('intro');   // 'intro' | 'playing' | 'results'
  const [currentQ, setCurrentQ]   = useState(0);
  const [answers, setAnswers]      = useState({});        // { questionId: [selectedIndices] }
  const [timeLeft, setTimeLeft]    = useState(0);
  const [savedResult, setSavedResult] = useState(null);

  // Timer
  useEffect(() => {
    if (phase !== 'playing') return;
    setTimeLeft(assessment ? assessment.duration * 60 : 0);
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timer); handleSubmit(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (!assessment) {
    return (
      <div className="assessment-detail-page">
        <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-text-muted)' }}>
          <Icon name="assessment" size={48} />
          <p>Assessment not found.</p>
          <Button variant="primary" onClick={() => navigate('/assessments')}>Back to Assessments</Button>
        </div>
      </div>
    );
  }

  const hasQuestions = questions.length > 0;

  /* ── Toggle or select an answer option ──── */
  const handleOptionClick = (questionId, optIndex, isMultiple) => {
    setAnswers((prev) => {
      const currentSelected = prev[questionId] || [];
      if (!isMultiple) {
        return { ...prev, [questionId]: [optIndex] };
      }
      const exists = currentSelected.includes(optIndex);
      const next = exists
        ? currentSelected.filter((i) => i !== optIndex)
        : [...currentSelected, optIndex];
      return { ...prev, [questionId]: next };
    });
  };

  /* ── Score calculation & saving to LocalStorage & Backend ──── */
  const handleSubmit = async () => {
    let correctCount = 0;
    const questionDetails = questions.map((q) => {
      const selected = (answers[q.id] || []).sort();
      const correct = (q.correctIndices || [q.correctIndex || 0]).sort();
      const isCorrect =
        selected.length === correct.length &&
        selected.every((val, i) => val === correct[i]);

      if (isCorrect) correctCount++;

      return {
        question: q.question,
        type: q.type,
        learnerSelected: selected.map((idx) => q.options[idx] || `Option ${idx + 1}`),
        correctAnswers: correct.map((idx) => q.options[idx] || `Option ${idx + 1}`),
        isCorrect,
        explanation: q.explanation || '',
      };
    });

    const total = Math.max(1, questions.length);
    const pct = Math.round((correctCount / total) * 100);
    const passed = pct >= assessment.passingScore;

    const resultRecord = await saveAssessmentResult({
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      course: assessment.course,
      learnerName: user?.name || 'Alex Johnson',
      learnerEmail: user?.email || 'learner@capacityconnect.gov.in',
      trainerName: assessment.trainerName || 'Sarah Williams',
      score: pct,
      passingScore: assessment.passingScore,
      passed,
      totalQuestions: total,
      correctCount,
      questionDetails,
      answers,
    });

    setSavedResult(resultRecord);
    setPhase('results');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  /* ── Intro ──────────────────────────────────────────────── */
  if (phase === 'intro') {
    return (
      <div className="assessment-detail-page">
        <PageHeader
          title={assessment.title}
          breadcrumb={[
            { label: 'Assessments', href: '/assessments' },
            { label: assessment.title },
          ]}
          actions={<Button variant="ghost" size="sm" onClick={() => navigate('/assessments')}>← Back</Button>}
        />

        <div className="assessment-intro">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Badge variant="primary">{assessment.competency}</Badge>
            <Badge variant="neutral">{assessment.difficulty}</Badge>
          </div>

          <h2 className="assessment-intro__title">{assessment.title}</h2>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--line-height-relaxed)' }}>
            {assessment.description}
          </p>

          <div className="assessment-intro__meta">
            {[
              { label: 'Questions',      value: `${assessment.questionsCount || (Array.isArray(assessment.questions) ? assessment.questions.length : assessment.questions) || 10}` },
              { label: 'Duration',       value: `${assessment.duration} minutes` },
              { label: 'Passing Score',  value: `${assessment.passingScore}%` },
              { label: 'Competency',     value: assessment.competency },
            ].map((m) => (
              <div className="assessment-intro__meta-item" key={m.label}>
                <span className="assessment-intro__meta-label">{m.label}</span>
                <span className="assessment-intro__meta-value">{m.value}</span>
              </div>
            ))}
          </div>

          <div className="assessment-instructions">
            <strong>Instructions:</strong>
            <ul style={{ marginTop: 'var(--space-2)', paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
              <li>Read each question carefully before selecting your answer.</li>
              <li>You can navigate between questions using the Previous and Next buttons.</li>
              <li>All questions are multiple-choice with one correct answer.</li>
              <li>The timer will start when you click Start Assessment.</li>
              <li>Your answers are auto-submitted when the timer runs out.</li>
            </ul>
          </div>

          {!hasQuestions && (
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-warning)', margin: 0 }}>
              ⚠ Detailed questions for this assessment will be added when the full question bank is loaded from the backend.
            </p>
          )}

          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button variant="outline" onClick={() => navigate('/assessments')}>Back</Button>
            <Button
              variant="primary"
              onClick={() => setPhase('playing')}
              leftIcon={<Icon name="arrowRight" size={14} />}
            >
              Start Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Results ─────────────────────────────────────────────── */
  if (phase === 'results') {
    const res = savedResult || {
      score: 0,
      totalQuestions: questions.length,
      correctCount: 0,
      passed: false,
      questionDetails: [],
    };
    const passed = res.passed;

    return (
      <div className="assessment-detail-page">
        <PageHeader
          title="Assessment Complete"
          breadcrumb={[
            { label: 'Assessments', href: '/assessments' },
            { label: 'Results' },
          ]}
        />

        <div className="assessment-results">
          <div className="results-hero">
            <div className="results-hero__score-circle">
              <span className="results-hero__score-val">{res.score}%</span>
              <span className="results-hero__score-label">Score</span>
            </div>
            <h2 className="results-hero__title">
              {passed ? '🎉 Congratulations! You Passed.' : '📚 Keep Learning — Retake Available!'}
            </h2>
            <p className="results-hero__subtitle">
              {passed
                ? `You scored ${res.score}% — surpassing the passing threshold of ${assessment.passingScore}%.`
                : `You scored ${res.score}% — the passing threshold is ${assessment.passingScore}%. Review the questions below and try again.`}
            </p>
          </div>

          <div className="results-breakdown">
            {[
              { label: 'Correct Answers',  value: `${res.correctCount} / ${res.totalQuestions}` },
              { label: 'Final Score',      value: `${res.score}%`                                },
              { label: 'Passing Score',    value: `${assessment.passingScore}%`                  },
            ].map((s) => (
              <div className="results-stat" key={s.label}>
                <span className="results-stat__val">{s.value}</span>
                <span className="results-stat__label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="results-competency-note">
            <Icon name="lightbulb" size={18} />
            <span>
              💡 <strong>Performance Synced:</strong> Your verified score has been saved to your learner transcript and shared with your course trainer ({assessment.trainerName || 'Lead Faculty'}) and institutional administrators.
            </span>
          </div>

          {hasQuestions && (
            <div className="results-answer-review">
              <h3 style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--font-size-base)', fontWeight: 700 }}>
                Detailed Question & Answer Review
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {questions.map((q, idx) => {
                  const selectedIndices = answers[q.id] || [];
                  const correctIndices = q.correctIndices || [q.correctIndex || 0];
                  const isCorrect =
                    selectedIndices.length === correctIndices.length &&
                    selectedIndices.every((i) => correctIndices.includes(i));

                  const selectedTexts = selectedIndices.map((i) => q.options[i]).filter(Boolean);
                  const correctTexts = correctIndices.map((i) => q.options[i]).filter(Boolean);

                  return (
                    <div
                      key={q.id}
                      style={{
                        border: '1px solid var(--color-border)',
                        borderLeft: `4px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-danger)'}`,
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--space-4)',
                        background: 'var(--color-bg-surface)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)' }}>
                        <strong style={{ fontSize: 'var(--font-size-sm)' }}>
                          Q{idx + 1}. {q.question}
                        </strong>
                        <Badge variant={isCorrect ? 'success' : 'danger'} size="sm">
                          {isCorrect ? '✓ Correct' : '✗ Incorrect'}
                        </Badge>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', fontSize: 'var(--font-size-xs)' }}>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Your Answer: </span>
                          <span style={{ color: isCorrect ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>
                            {selectedTexts.length > 0 ? selectedTexts.join('; ') : 'No answer chosen'}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div>
                            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Correct Answer(s): </span>
                            <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                              {correctTexts.join('; ')}
                            </span>
                          </div>
                        )}
                        {q.explanation && (
                          <div style={{ marginTop: 'var(--space-1)', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                            💡 {q.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginTop: 'var(--space-4)' }}>
            <Button variant="outline" onClick={() => navigate('/assessments')}>
              Back to Assessments
            </Button>
            <Button variant="secondary" onClick={() => navigate('/competency')}>
              View My Competencies
            </Button>
            {!passed && (
              <Button variant="primary" onClick={() => { setAnswers({}); setCurrentQ(0); setPhase('intro'); }}>
                Retake Assessment
              </Button>
            )}
            {passed && (
              <Button variant="primary" onClick={() => navigate('/certificates')}>
                View Certificates
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ── Playing ──────────────────────────────────────────────── */
  const q    = questions[currentQ];
  const prog = ((currentQ + 1) / questions.length) * 100;
  const isMultiple = q?.type === 'multiple';

  if (!hasQuestions) {
    return (
      <div className="assessment-detail-page">
        <PageHeader title={assessment.title} breadcrumb={[{ label: 'Assessments', href: '/assessments' }, { label: assessment.title }]} />
        <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-text-muted)' }}>
          <Icon name="assessment" size={48} />
          <p style={{ marginTop: 'var(--space-4)' }}>
            Questions for this assessment will be loaded from the backend.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', marginTop: 'var(--space-4)' }}>
            <Button variant="outline" onClick={() => setPhase('intro')}>Back</Button>
            <Button variant="primary" onClick={() => setPhase('results')}>Submit (No Answers)</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assessment-detail-page">
      <PageHeader
        title={assessment.title}
        breadcrumb={[{ label: 'Assessments', href: '/assessments' }, { label: assessment.title }]}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
            <Badge variant={isMultiple ? 'secondary' : 'primary'} size="sm">
              {isMultiple ? '☑ Multiple Answers Allowed' : '● Single Answer Only'}
            </Badge>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
              {Object.keys(answers).filter((k) => (answers[k] || []).length > 0).length}/{questions.length} answered
            </span>
          </div>
        }
      />

      <div className="assessment-player">
        {/* Top progress bar */}
        <div className="assessment-player__progress-bar">
          <div className="assessment-player__progress-fill" style={{ width: `${prog}%` }} />
        </div>

        <div className="assessment-player__body">
          <div className="assessment-player__header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span className="assessment-player__counter">
                Question {currentQ + 1} of {questions.length}
              </span>
              <Badge variant={isMultiple ? 'secondary' : 'neutral'} size="sm">
                {isMultiple ? 'Multi-Select (Choose all correct)' : 'Single-Select'}
              </Badge>
            </div>
            <span className="assessment-player__timer">⏱ {formatTime(timeLeft)}</span>
          </div>

          <p className="assessment-question">{q.question}</p>

          <div className="assessment-options" role={isMultiple ? 'group' : 'radiogroup'} aria-label={`Question ${currentQ + 1} options`}>
            {q.options.map((opt, idx) => {
              const isSelected = (answers[q.id] || []).includes(idx);
              return (
                <div
                  key={idx}
                  className={`assessment-option ${isSelected ? 'assessment-option--selected' : ''}`}
                  onClick={() => handleOptionClick(q.id, idx, isMultiple)}
                  role={isMultiple ? 'checkbox' : 'radio'}
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleOptionClick(q.id, idx, isMultiple)}
                  style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: isMultiple ? '4px' : '50%',
                      border: isSelected ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                      background: isSelected ? 'var(--color-primary)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && (
                      isMultiple ? <span style={{ fontSize: 13, fontWeight: 'bold' }}>✓</span> : <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                    )}
                  </div>
                  <span className="assessment-option__text" style={{ flex: 1 }}>{opt}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="assessment-player__footer">
          <div className="assessment-dots" aria-label="Question progress">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`assessment-dot ${(answers[questions[idx]?.id] || []).length > 0 ? 'assessment-dot--answered' : ''} ${idx === currentQ ? 'assessment-dot--current' : ''}`}
                title={`Question ${idx + 1}`}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button
              variant="outline"
              size="sm"
              disabled={currentQ === 0}
              onClick={() => setCurrentQ((p) => p - 1)}
            >
              ← Previous
            </Button>
            {currentQ < questions.length - 1 ? (
              <Button variant="primary" size="sm" onClick={() => setCurrentQ((p) => p + 1)}>
                Next →
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={handleSubmit}>
                Submit Assessment
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssessmentDetailPage;
