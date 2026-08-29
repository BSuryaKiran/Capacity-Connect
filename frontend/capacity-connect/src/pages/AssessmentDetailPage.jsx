import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { assessments, assessmentQuestions } from '../data/assessmentData';
import { PageHeader, Button, Badge } from '../components';
import Icon from '../components/Icon/Icon';
import './AssessmentsPage.css';

/* ══════════════════════════════════════════════════════════════
   AssessmentDetailPage — /assessment/:id
   ══════════════════════════════════════════════════════════════ */
function AssessmentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const assessment = assessments.find((a) => a.id === id);
  const questions  = assessmentQuestions[id] || [];

  const [phase, setPhase]         = useState('intro');   // 'intro' | 'playing' | 'results'
  const [currentQ, setCurrentQ]   = useState(0);
  const [answers, setAnswers]      = useState({});        // { questionId: selectedIndex }
  const [timeLeft, setTimeLeft]    = useState(0);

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

  /* ── Score calculation ──── */
  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct++;
    });
    return { correct, total: questions.length, pct: Math.round((correct / questions.length) * 100) };
  };

  const handleSubmit = () => setPhase('results');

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
              { label: 'Questions',      value: `${assessment.questions}` },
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
    const { correct, total, pct } = calculateScore();
    const passed = pct >= assessment.passingScore;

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
              <span className="results-hero__score-val">{pct}%</span>
              <span className="results-hero__score-label">Score</span>
            </div>
            <h2 className="results-hero__title">
              {passed ? '🎉 Congratulations! You Passed.' : '📚 Keep Learning — You Can Do It!'}
            </h2>
            <p className="results-hero__subtitle">
              {passed
                ? `You scored ${pct}% — above the passing threshold of ${assessment.passingScore}%.`
                : `You scored ${pct}% — the passing score is ${assessment.passingScore}%. Review the material and try again.`}
            </p>
          </div>

          <div className="results-breakdown">
            {[
              { label: 'Correct Answers',  value: `${correct} / ${total}` },
              { label: 'Your Score',        value: `${pct}%`              },
              { label: 'Passing Score',     value: `${assessment.passingScore}%` },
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
              💡 <strong>Competency Connection:</strong> Your assessment result can contribute to your{' '}
              <strong>{assessment.competency}</strong> competency development. Full scoring integration
              will be applied when the Spring Boot backend is connected.
            </span>
          </div>

          {hasQuestions && (
            <div className="results-answer-review">
              <h3 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 700 }}>Answer Review</h3>
              {questions.map((q, idx) => {
                const selected = answers[q.id];
                const isCorrect = selected === q.correctIndex;
                return (
                  <div className="results-answer-item" key={q.id}>
                    <div className="results-answer-icon">
                      {isCorrect
                        ? <span style={{ color: 'var(--color-success)' }}><Icon name="check" size={16} /></span>
                        : <span style={{ color: 'var(--color-danger)', fontWeight: 'bold', fontSize: 14 }}>✗</span>
                      }
                    </div>
                    <div>
                      <p className="results-answer-q">Q{idx + 1}. {q.question}</p>
                      {!isCorrect && selected !== undefined && (
                        <p className="results-answer-a wrong">Your answer: {q.options[selected]}</p>
                      )}
                      {!isCorrect && (
                        <p className="results-answer-a correct">Correct answer: {q.options[q.correctIndex]}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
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

  if (!hasQuestions) {
    return (
      <div className="assessment-detail-page">
        <PageHeader title={assessment.title} breadcrumb={[{ label: 'Assessments', href: '/assessments' }, { label: assessment.title }]} />
        <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-text-muted)' }}>
          <Icon name="assessment" size={48} />
          <p style={{ marginTop: 'var(--space-4)' }}>
            Questions for this assessment will be loaded from the backend. A sample demonstration is available in the Leadership and Project Management assessments.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', marginTop: 'var(--space-4)' }}>
            <Button variant="outline" onClick={() => setPhase('intro')}>Back</Button>
            <Button variant="primary" onClick={() => {
              const mockAnswers = {};
              setAnswers(mockAnswers);
              setPhase('results');
            }}>Submit (No Answers)</Button>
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
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
              {Object.keys(answers).length}/{questions.length} answered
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
            <span className="assessment-player__counter">
              Question {currentQ + 1} of {questions.length}
            </span>
            <span className="assessment-player__timer">⏱ {formatTime(timeLeft)}</span>
          </div>

          <p className="assessment-question">{q.question}</p>

          <div className="assessment-options" role="radiogroup" aria-label={`Question ${currentQ + 1} options`}>
            {q.options.map((opt, idx) => {
              const isSelected = answers[q.id] === idx;
              return (
                <div
                  key={idx}
                  className={`assessment-option ${isSelected ? 'assessment-option--selected' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                >
                  <div className="assessment-option__radio">
                    {isSelected && <div className="assessment-option__radio-dot" />}
                  </div>
                  <span className="assessment-option__text">{opt}</span>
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
                className={`assessment-dot ${answers[questions[idx].id] !== undefined ? 'assessment-dot--answered' : ''} ${idx === currentQ ? 'assessment-dot--current' : ''}`}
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
