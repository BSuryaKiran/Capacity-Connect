import { useState } from 'react';
import {
  competencyOverview,
  competencies,
  FILTER_OPTIONS,
  filterCompetencies,
  LEVELS,
} from '../data/competencyData';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './CompetencyPage.css';

/* ── Small stat card for overview row ─────────────────────── */
function CompStatCard({ label, value, color, iconName }) {
  return (
    <div className="comp-stat-card">
      <span className={`comp-stat-card__icon comp-stat-card__icon--${color}`}>
        <Icon name={iconName} size={22} />
      </span>
      <div className="comp-stat-card__body">
        <span className="comp-stat-card__value">{value}</span>
        <span className="comp-stat-card__label">{label}</span>
      </div>
    </div>
  );
}

/* ── Competency card ──────────────────────────────────────── */
function CompCard({ comp, isSelected, onClick }) {
  const progressVariant =
    comp.statusVariant === 'success'
      ? 'success'
      : comp.statusVariant === 'danger'
      ? 'danger'
      : 'warning';

  return (
    <div
      className={`comp-card ${isSelected ? 'comp-card--selected' : ''}`}
      onClick={() => onClick(comp)}
      style={isSelected ? { borderColor: 'var(--color-primary)', boxShadow: 'var(--shadow-md)' } : {}}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(comp)}
      aria-label={`${comp.name} competency card`}
    >
      <div className="comp-card__header">
        <h3 className="comp-card__name">{comp.name}</h3>
        <Badge variant={comp.statusVariant} size="sm" dot>
          {comp.status}
        </Badge>
      </div>

      <div className="comp-card__levels">
        <div className="comp-card__level-row">
          <span>Current Level</span>
          <strong>{comp.currentLevel}</strong>
        </div>
        <div className="comp-card__level-row">
          <span>Target Level</span>
          <strong>{comp.targetLevel}</strong>
        </div>
      </div>

      <div className="comp-card__progress-section">
        <div className="comp-card__progress-header">
          <span>Proficiency</span>
          <span className="comp-card__progress-pct">{comp.progress}%</span>
        </div>
        <ProgressBar value={comp.progress} variant={progressVariant} size="sm" />
      </div>
    </div>
  );
}

/* ── Skill gap row ────────────────────────────────────────── */
function GapRow({ label, value, barValue, variant }) {
  return (
    <div className="skill-gap-row">
      <span className="skill-gap-row__label">{label}</span>
      <ProgressBar value={barValue} variant={variant} size="sm" />
      <span className="skill-gap-row__value">{value}</span>
    </div>
  );
}

/* ── Detail panel ─────────────────────────────────────────── */
function CompetencyDetail({ comp, onClose }) {
  if (!comp) {
    return (
      <div className="competency-empty-detail">
        <Icon name="target" size={40} />
        <p>Select a competency card to view detailed information, skill breakdown, and recommendations.</p>
      </div>
    );
  }

  const currentIdx = LEVELS.indexOf(comp.currentLevel);
  const targetIdx  = LEVELS.indexOf(comp.targetLevel);
  const gapLevels  = targetIdx - currentIdx;
  const hasGap     = gapLevels > 0;
  const scoreGap   = comp.targetScore - comp.currentScore;

  return (
    <div className="competency-detail">
      {/* Header */}
      <div className="competency-detail__header">
        <div className="competency-detail__title-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <h2 className="competency-detail__name">{comp.name}</h2>
            <Badge variant={comp.statusVariant} size="sm" dot>{comp.status}</Badge>
          </div>
          <p className="competency-detail__desc">{comp.description}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close detail panel">
          <Icon name="close" size={16} />
        </Button>
      </div>

      {/* Skill gap visualization */}
      <div className="skill-gap-visual">
        <p className="skill-gap-visual__title">Skill Gap Analysis</p>
        <GapRow
          label="Current Level"
          value={`${comp.currentLevel} (${comp.currentScore}%)`}
          barValue={comp.currentScore}
          variant="primary"
        />
        <GapRow
          label="Target Level"
          value={`${comp.targetLevel} (${comp.targetScore}%)`}
          barValue={comp.targetScore}
          variant={hasGap ? 'warning' : 'success'}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span
            className={`skill-gap-arrow ${!hasGap ? 'skill-gap-arrow--none' : ''}`}
          >
            {hasGap ? (
              <>
                <Icon name="gap" size={14} />
                Gap: {scoreGap}% · {gapLevels} level{gapLevels !== 1 ? 's' : ''} to advance
              </>
            ) : (
              <>
                <Icon name="check" size={14} />
                At Target Level — Maintain & Grow
              </>
            )}
          </span>
        </div>
      </div>

      {/* Sub-skills & Related learning in two columns */}
      <div className="detail-two-col">
        {/* Sub-skills */}
        <div className="detail-sub-section">
          <p className="detail-sub-section__title">Skill Breakdown</p>
          <div className="detail-skills-grid">
            {comp.skills.map((skill) => (
              <div className="detail-skill-item" key={skill.name}>
                <span className="detail-skill-item__name">
                  {skill.name} <strong>{skill.score}%</strong>
                </span>
                <ProgressBar value={skill.score} size="sm" variant="primary" />
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="detail-sub-section">
          <p className="detail-sub-section__title">Related Learning</p>
          <div className="detail-chips">
            {comp.relatedCourses.map((c) => (
              <span className="detail-chip" key={c.id}>
                📚 {c.title} · {c.duration}
              </span>
            ))}
          </div>

          {comp.recommendedTraining.length > 0 && (
            <>
              <p className="detail-sub-section__title" style={{ marginTop: 'var(--space-4)' }}>
                Recommended Training
              </p>
              <div className="detail-chips">
                {comp.recommendedTraining.map((t) => (
                  <span className="detail-chip detail-chip--training" key={t.id}>
                    🗓 {t.title} · {t.date}
                  </span>
                ))}
              </div>
            </>
          )}

          {hasGap && (
            <p
              style={{
                marginTop: 'var(--space-4)',
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-muted)',
                fontStyle: 'italic',
                margin: 'var(--space-4) 0 0',
              }}
            >
              💡 Your assessment results will contribute to competency development progress.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   CompetencyPage
   ══════════════════════════════════════════════════════════════ */
function CompetencyPage() {
  const [filter, setFilter]       = useState('all');
  const [selected, setSelected]   = useState(null);
  const [assessModal, setAssessModal] = useState(false);

  const filtered = filterCompetencies(competencies, filter);

  const handleCardClick = (comp) => {
    setSelected((prev) => (prev?.id === comp.id ? null : comp));
  };

  return (
    <div className="competency-page">
      <PageHeader
        title="Competency Management"
        description="Track your professional competencies, identify skill gaps, and access targeted development resources."
        breadcrumb={[{ label: 'Competency Management' }]}
        actions={
          <Button variant="primary" size="sm" onClick={() => setAssessModal(true)}
            leftIcon={<Icon name="assessment" size={14} />}>
            Take Assessment
          </Button>
        }
      />

      {/* ── Overview Stats ──────────────────────────── */}
      <section className="competency-overview" aria-label="Competency overview statistics">
        <CompStatCard
          label="Overall Score"
          value={`${competencyOverview.overallScore}%`}
          color="blue"
          iconName="chart"
        />
        <CompStatCard
          label="Total Competencies"
          value={competencyOverview.totalCompetencies}
          color="emerald"
          iconName="competency"
        />
        <CompStatCard
          label="At Target Level"
          value={competencyOverview.atTargetLevel}
          color="emerald"
          iconName="check"
        />
        <CompStatCard
          label="Needing Improvement"
          value={competencyOverview.needingImprovement}
          color="danger"
          iconName="gap"
        />
      </section>

      {/* ── Filters ────────────────────────────────── */}
      <div className="competency-filters" role="group" aria-label="Filter competencies">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            className={`competency-filter-btn ${filter === opt.value ? 'competency-filter-btn--active' : ''}`}
            onClick={() => setFilter(opt.value)}
            aria-pressed={filter === opt.value}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* ── Competency Cards Grid ───────────────────── */}
      <section className="competency-grid" aria-label="Competency cards">
        {filtered.map((comp) => (
          <CompCard
            key={comp.id}
            comp={comp}
            isSelected={selected?.id === comp.id}
            onClick={handleCardClick}
          />
        ))}
      </section>

      {/* ── Detail Panel ───────────────────────────── */}
      <CompetencyDetail comp={selected} onClose={() => setSelected(null)} />

      {/* ── Assessment Modal ────────────────────────── */}
      <Modal
        isOpen={assessModal}
        onClose={() => setAssessModal(false)}
        title="Start Competency Assessment"
        size="sm"
        footer={
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
            <Button variant="outline" size="sm" onClick={() => setAssessModal(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => { setAssessModal(false); window.location.href = '/assessments'; }}
            >
              Go to Assessments
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 'var(--line-height-relaxed)' }}>
            Assessments are available in the Assessments section. Completing assessments updates
            your competency proficiency scores and helps identify targeted learning opportunities.
          </p>
          <div style={{ background: 'var(--color-bg-subtle)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
            <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
              💡 Your results contribute conceptually to your competency development profile. Full backend
              integration with the Spring Boot service will apply scores automatically.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default CompetencyPage;
