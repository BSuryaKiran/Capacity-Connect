import { Link } from 'react-router-dom';
import {
  orgStats,
  learningAnalytics,
  orgCompetencies,
  skillGaps,
  trainingPerformance,
  knowledgeAnalytics,
} from '../data/adminData';
import { PageHeader, Badge, ProgressBar } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminDashboardPage.css';

/* ── Simple CSS-based bar chart ──────────────────────────── */
function MiniBarChart({ data, maxVal }) {
  const max = maxVal || Math.max(...data.map((d) => d.views));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      {data.map((d) => (
        <div key={d.category} className="admin-cat-bar-row">
          <span className="admin-cat-bar-name">{d.category}</span>
          <div style={{ flex: 1, background: 'var(--color-gray-100)', borderRadius: 'var(--radius-full)', height: 8, overflow: 'hidden' }}>
            <div style={{ width: `${(d.views / max) * 100}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }} />
          </div>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', width: 40, textAlign: 'right' }}>
            {d.views >= 1000 ? `${(d.views / 1000).toFixed(1)}k` : d.views}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   AdminDashboardPage
   ══════════════════════════════════════════════════════════════ */
function AdminDashboardPage() {
  const priorityVariant = { High: 'danger', Medium: 'warning', Low: 'neutral' };

  return (
    <div className="admin-page">
      <PageHeader
        title="Admin Dashboard"
        description="Organisation-wide learning analytics, competency overview, and administration."
        breadcrumb={[{ label: 'Administration' }, { label: 'Dashboard' }]}
      />

      {/* ── Admin Banner ───────────────────────────── */}
      <div className="admin-banner">
        <div>
          <h2 className="admin-banner__title">Organisation Overview</h2>
          <p className="admin-banner__sub">Real-time snapshot of learning activities across all departments</p>
          <div className="admin-banner__chips">
            <span className="admin-banner__chip">📅 Q3 2026</span>
            <span className="admin-banner__chip">🏢 14 Departments</span>
            <span className="admin-banner__chip">📊 All Active</span>
          </div>
        </div>
        <div className="admin-quick-actions">
          <Link to="/admin/users" className="admin-quick-btn">👥 Manage Users</Link>
          <Link to="/admin/courses" className="admin-quick-btn">📚 Manage Courses</Link>
          <Link to="/admin/training" className="admin-quick-btn">🗓 Training</Link>
          <Link to="/admin/reports" className="admin-quick-btn">📊 Reports</Link>
        </div>
      </div>

      {/* ── Org Stats ─────────────────────────────── */}
      <section className="admin-stats" aria-label="Organisation statistics">
        {orgStats.map((s) => (
          <div key={s.id} className="admin-stat">
            <div className={`admin-stat__icon admin-stat__icon--${s.color}`}>
              <Icon name={s.icon} size={18} />
            </div>
            <div className="admin-stat__val">{s.value.toLocaleString()}</div>
            <div className="admin-stat__label">{s.label}</div>
            <div className="admin-stat__change">{s.change}</div>
          </div>
        ))}
      </section>

      {/* ── Learning Analytics + Competency + Skill Gap ── */}
      <div className="admin-three-col">
        {/* Learning Analytics */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">Learning Analytics</h2>
            <Badge variant="primary" size="sm">Live</Badge>
          </div>
          <div className="admin-panel__body">
            <div className="admin-metric-grid">
              {[
                { label: 'Completion Rate',        val: `${learningAnalytics.overallCompletionRate}%` },
                { label: 'Active Learners',         val: learningAnalytics.activeLearning },
                { label: 'Completed This Month',    val: learningAnalytics.completedThisMonth },
                { label: 'Training Participation',  val: `${learningAnalytics.trainingParticipation}%` },
              ].map((m) => (
                <div key={m.label} className="admin-metric">
                  <div className="admin-metric__val">{m.val}</div>
                  <div className="admin-metric__label">{m.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-2)' }}>
              <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', margin: '0 0 var(--space-2)' }}>
                Overall Completion
              </p>
              <ProgressBar value={learningAnalytics.overallCompletionRate} variant="primary" size="md" showValue />
            </div>
            <div>
              <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', margin: '0 0 var(--space-2)' }}>
                Training Participation
              </p>
              <ProgressBar value={learningAnalytics.trainingParticipation} variant="success" size="md" showValue />
            </div>
          </div>
        </div>

        {/* Org Competency Levels */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">Org Competency Levels</h2>
          </div>
          <div className="admin-panel__body">
            {orgCompetencies.map((c) => (
              <div key={c.name} className="admin-comp-row">
                <span className="admin-comp-name">{c.name}</span>
                <div className="admin-comp-bar">
                  <ProgressBar value={c.score} variant="primary" size="sm" />
                </div>
                <span className="admin-comp-pct">{c.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Gaps */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">Major Skill Gaps</h2>
            <Badge variant="danger" size="sm">{skillGaps.filter(g => g.priority === 'High').length} High Priority</Badge>
          </div>
          <div className="admin-panel__body">
            {skillGaps.map((g) => (
              <div key={g.competency} className="admin-gap-row">
                <span className="admin-gap-name">{g.competency}</span>
                <div className="admin-gap-badge-group">
                  <Badge variant={priorityVariant[g.priority] || 'neutral'} size="sm">{g.priority}</Badge>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                    Gap: {g.gap}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Training Performance + Knowledge Analytics ── */}
      <div className="admin-two-col">
        {/* Training Performance */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">Training Performance</h2>
            <Link to="/admin/training" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 600 }}>
              View All →
            </Link>
          </div>
          <div className="admin-panel__body">
            {trainingPerformance.map((t) => (
              <div key={t.id} className="admin-training-row">
                <div>
                  <span className="admin-training-title">{t.title}</span>
                  <div className="admin-training-meta">
                    {t.participants} participants · {t.completionRate}% completion · ⭐ {t.rating}
                  </div>
                </div>
                <Badge variant={t.statusVariant} size="sm">{t.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Hub Analytics */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">Knowledge Hub Analytics</h2>
          </div>
          <div className="admin-panel__body">
            <div className="admin-metric-grid">
              {[
                { label: 'Total Resources', val: knowledgeAnalytics.totalResources },
                { label: 'Recently Added',  val: knowledgeAnalytics.recentlyAdded  },
                { label: 'Total Views',     val: knowledgeAnalytics.totalViews.toLocaleString() },
                { label: 'Top Category',    val: knowledgeAnalytics.mostViewedCategory },
              ].map((m) => (
                <div key={m.label} className="admin-metric">
                  <div className="admin-metric__val" style={{ fontSize: m.label === 'Top Category' ? 'var(--font-size-sm)' : undefined }}>
                    {m.val}
                  </div>
                  <div className="admin-metric__label">{m.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-2)' }}>
              <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', margin: '0 0 var(--space-3)' }}>
                Views by Category
              </p>
              <MiniBarChart data={knowledgeAnalytics.categoryViews} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
