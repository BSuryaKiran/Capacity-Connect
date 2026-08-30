import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  orgStats,
  learningAnalytics,
  orgCompetencies,
  skillGaps as initialSkillGaps,
  trainingPerformance,
  knowledgeAnalytics,
  systemAuditLog as initialAuditLog,
} from '../data/adminData';
import { useUser } from '../context/UserContext';
import {
  publishHomepageAnnouncement,
  getAllAssessmentResults,
  syncAssessmentResultsFromBackend,
  syncAnnouncementsFromBackend,
} from '../services/storageService';
import { PageHeader, Button, Badge, ProgressBar, Modal } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminDashboardPage.css';

function AdminDashboardPage() {
  const { user } = useUser();

  // ── States ──
  const [selectedDept, setSelectedDept] = useState('All Departments (14)');
  const [analyticsTab, setAnalyticsTab] = useState('Department Comparison'); // 'Department Comparison' | 'Monthly Trends' | 'Key Metrics'
  const [skillGaps, setSkillGaps]       = useState(initialSkillGaps);
  const [auditLogs, setAuditLogs]       = useState(initialAuditLog);
  const [quizResults, setQuizResults]   = useState(() => getAllAssessmentResults());
  const [selectedAdminResult, setSelectedAdminResult] = useState(null);

  // Pull live data from backend on mount
  useEffect(() => {
    syncAssessmentResultsFromBackend().then((data) => { if (data?.length) setQuizResults(data); });
  }, []);
  const [activeModal, setActiveModal]   = useState(null); // 'intervention' | 'broadcast' | 'report' | 'program'
  const [selectedGap, setSelectedGap]   = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // ── Form States ──
  const [interventionPlan, setInterventionPlan] = useState({
    competency: 'Data Analysis',
    targetDept: 'All Departments',
    assignedCourse: 'Data-Driven Decision Making',
    assignedTrainer: 'Dr. Anita Desai',
    targetDate: '30 October 2026',
    mandatory: true,
  });

  const [broadcastMsg, setBroadcastMsg] = useState({
    title: '',
    severity: 'Notice',
    target: 'All Departments (14)',
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // ── Handlers ──
  const handleLaunchIntervention = (e) => {
    e.preventDefault();
    const newLog = {
      id: `log-${Date.now()}`,
      event: `Institutional Intervention Launched: ${interventionPlan.competency}`,
      actor: `${user?.name || 'Administrator'} (Admin)`,
      detail: `Mandatory training program assigned to ${interventionPlan.targetDept} under ${interventionPlan.assignedTrainer}`,
      time: 'Just now',
      type: 'competency',
    };
    setAuditLogs([newLog, ...auditLogs]);
    setActiveModal(null);
    showToast(`Training intervention for ${interventionPlan.competency} successfully dispatched!`);
  };

  const handleSendBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastMsg.title.trim()) return;
    const newLog = {
      id: `log-${Date.now()}`,
      event: `System Broadcast Dispatched: ${broadcastMsg.severity}`,
      actor: `${user?.name || 'Administrator'} (Admin)`,
      detail: `"${broadcastMsg.title}" broadcasted to ${broadcastMsg.target}`,
      time: 'Just now',
      type: 'training',
    };
    setAuditLogs([newLog, ...auditLogs]);
    await publishHomepageAnnouncement({
      title: broadcastMsg.title,
      content: broadcastMsg.title,
      priority: broadcastMsg.severity === 'Critical Action Required' ? 'High' : 'Medium',
      author: `${user?.name || 'Administrator'} (Admin)`,
    });
    await syncAnnouncementsFromBackend();
    setActiveModal(null);
    setBroadcastMsg({ title: '', severity: 'Notice', target: 'All Departments (14)' });
    showToast('Notification published live to portal Homepage and broadcasted!');
  };

  const priorityVariant = { High: 'danger', Medium: 'warning', Low: 'neutral' };

  return (
    <div className="admin-page">
      {/* Toast */}
      {toastMessage && (
        <div className="admin-toast" role="status">
          <Icon name="check" size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Page Header ─────────────────────────────── */}
      <PageHeader
        title="Institutional Admin Portal"
        description="Executive monitoring, departmental competency compliance, organizational skill gap mitigation, and system audit logs."
        breadcrumb={[{ label: 'Administration' }, { label: 'Command Dashboard' }]}
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveModal('report')}
              leftIcon={<Icon name="report" size={14} />}
            >
              Export Audit Summary
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setActiveModal('broadcast')}
              leftIcon={<Icon name="bell" size={14} />}
            >
              System Alert
            </Button>
          </div>
        }
      />

      {/* ── Command Hero Banner ──────────────────────── */}
      <div className="admin-banner">
        <div className="admin-banner__main">
          <div className="admin-banner__system-badge">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
            <span>All Services Operational · 14 Departments Synchronized</span>
          </div>
          <h1 className="admin-banner__title">
            Executive Command Center — {user?.name || 'Administrator'}
          </h1>
          <p className="admin-banner__sub">
            Real-time capacity building analytics, departmental progress oversight, and institutional skill benchmarking.
          </p>

          <div className="admin-banner__dept-selector-wrap">
            <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: '#93C5FD' }}>
              Scope Filter:
            </span>
            <select
              className="admin-banner__dept-select"
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value);
                showToast(`Filtered dashboard scope to: ${e.target.value}`);
              }}
              aria-label="Department Scope Filter"
            >
              <option>All Departments (14)</option>
              <option>Digital Services Division</option>
              <option>Public Administration & Governance</option>
              <option>Finance Division</option>
              <option>Urban Development Mission</option>
              <option>Rural Development Authority</option>
            </select>
          </div>
        </div>

        <div className="admin-banner__actions">
          <div className="admin-readiness-widget">
            <div className="admin-readiness-circle">
              {learningAnalytics.capacityReadinessScore}%
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700 }}>National Capacity Index</div>
              <div style={{ fontSize: 'var(--font-size-xs)', opacity: 0.8 }}>Institutional Benchmark Rating: High</div>
            </div>
          </div>

          <div className="admin-quick-actions">
            <Link to="/admin/users" className="admin-quick-btn">
              <Icon name="users" size={13} />
              <span>Users ({orgStats[0].value})</span>
            </Link>
            <Link to="/admin/courses" className="admin-quick-btn">
              <Icon name="learning" size={13} />
              <span>Courses ({orgStats[4].value})</span>
            </Link>
            <Link to="/admin/training" className="admin-quick-btn">
              <Icon name="training" size={13} />
              <span>Sessions ({orgStats[5].value})</span>
            </Link>
            <Link to="/admin/reports" className="admin-quick-btn">
              <Icon name="report" size={13} />
              <span>Full Reports</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── 6-Column Institutional KPIs ─────────────── */}
      <section className="admin-stats" aria-label="Organizational key performance indicators">
        {orgStats.map((s) => (
          <div key={s.id} className="admin-stat">
            <div className={`admin-stat__icon admin-stat__icon--${s.color}`}>
              <Icon name={s.icon} size={18} />
            </div>
            <div className="admin-stat__val">{s.value.toLocaleString()}</div>
            <div className="admin-stat__label">{s.label}</div>
            <div className="admin-stat__change">{s.change}</div>
            <div className="admin-stat__subtext">{s.subtext}</div>
          </div>
        ))}
      </section>

      {/* ── THREE COLUMN: Learning Analytics + Competency Levels + Skill Gaps ── */}
      <div className="admin-three-col">
        {/* Panel 1: Learning Analytics & Department Comparison */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">
              <Icon name="chart" size={16} />
              Learning Progress
            </h2>
            <div style={{ display: 'flex', gap: 4 }}>
              {['Department Comparison', 'Monthly Trends'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAnalyticsTab(tab)}
                  style={{
                    border: 'none',
                    background: analyticsTab === tab ? 'var(--color-primary)' : 'transparent',
                    color: analyticsTab === tab ? '#fff' : 'var(--color-text-secondary)',
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  {tab === 'Department Comparison' ? 'Dept' : 'Trend'}
                </button>
              ))}
            </div>
          </div>

          <div className="admin-panel__body">
            {analyticsTab === 'Department Comparison' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {learningAnalytics.departmentBreakdown.map((dept) => (
                  <div key={dept.dept} className="dept-chart-row">
                    <div className="dept-chart-row__top">
                      <span>{dept.dept}</span>
                      <span>{dept.completion}% ({dept.learners} Learners)</span>
                    </div>
                    <div className="dept-chart-bar">
                      <div
                        className="dept-chart-fill"
                        style={{ width: `${dept.completion}%`, background: dept.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="trend-bars-container">
                  {learningAnalytics.monthlyCompleted.map((m) => (
                    <div key={m.month} className="trend-bar-col">
                      <div
                        className="trend-bar-pillar"
                        style={{ height: `${m.pct}%` }}
                        title={`${m.count} completions in ${m.month}`}
                      />
                      <span className="trend-bar-label">{m.month}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                  <span>Completed This Month: <strong>{learningAnalytics.completedThisMonth}</strong></span>
                  <span>Participation: <strong>{learningAnalytics.trainingParticipation}%</strong></span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Panel 2: Org Competency Dual Target Radar */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">
              <Icon name="competency" size={16} />
              Competency Radar
            </h2>
            <Badge variant="primary" size="sm">6 Frameworks</Badge>
          </div>

          <div className="admin-panel__body">
            {orgCompetencies.map((c) => (
              <div key={c.name} className="admin-comp-row">
                <span className="admin-comp-name">{c.name}</span>
                <div className="admin-comp-bar">
                  <ProgressBar
                    value={c.score}
                    size="sm"
                    variant={c.score >= c.target ? 'success' : c.score >= c.target - 15 ? 'primary' : 'warning'}
                  />
                </div>
                <span className="admin-comp-pct">
                  {c.score}% / <span style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>{c.target}%</span>
                </span>
              </div>
            ))}

            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
              🎯 Bars represent current score vs target benchmark line.
            </div>
          </div>
        </div>

        {/* Panel 3: Critical Skill Gaps & Intervention Planner */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">
              <Icon name="gap" size={16} />
              Skill Gap Mitigation
            </h2>
            <Badge variant="danger" size="sm">
              {skillGaps.filter((g) => g.priority === 'High').length} High Priority
            </Badge>
          </div>

          <div className="admin-panel__body">
            {skillGaps.map((g) => (
              <div key={g.competency} className="admin-gap-item">
                <div>
                  <div className="admin-gap-title">{g.competency}</div>
                  <div className="admin-gap-sub">
                    {g.affectedUsers} officers affected · Suggested: {g.recommendedCourse}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Badge variant={priorityVariant[g.priority]} size="sm">
                    Gap: -{g.gap}%
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedGap(g);
                      setInterventionPlan({
                        ...interventionPlan,
                        competency: g.competency,
                        assignedCourse: g.recommendedCourse,
                        assignedTrainer: g.suggestedTrainer,
                      });
                      setActiveModal('intervention');
                    }}
                  >
                    Intervene
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TWO COLUMN: Training Performance Leaderboard + Knowledge & Audit Stream ── */}
      <div className="admin-two-col">
        {/* Left: Program Performance */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">
              <Icon name="training" size={16} />
              Institutional Training Programs Performance
            </h2>
            <Link to="/admin/training" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 600 }}>
              View All 18 Sessions →
            </Link>
          </div>

          <div className="admin-panel__body">
            {trainingPerformance.map((t) => (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3) 0',
                  borderBottom: '1px solid var(--color-border)',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                    Trainer: <strong>{t.trainer}</strong> · {t.participants} enrolled · ⭐ {t.rating} score
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 90 }}>
                    <ProgressBar value={t.completionRate} size="sm" variant="primary" showValue />
                  </div>
                  <Badge variant={t.statusVariant} size="sm">{t.status}</Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProgram(t);
                      setActiveModal('program');
                    }}
                  >
                    Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Knowledge Hub Analytics & Audit Log */}
        <div className="admin-panel">
          <div className="admin-panel__header">
            <h2 className="admin-panel__title">
              <Icon name="knowledge" size={16} />
              Repository Analytics & System Audit Stream
            </h2>
            <Badge variant="neutral" size="sm">{auditLogs.length} Events</Badge>
          </div>

          <div className="admin-panel__body">
            {/* Knowledge Distribution */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                <span>Knowledge Category Usage Distribution</span>
                <span>{knowledgeAnalytics.totalViews.toLocaleString()} Total Views</span>
              </div>
              <div style={{ display: 'flex', height: 10, borderRadius: 'var(--radius-full)', overflow: 'hidden', gap: 2, marginBottom: 'var(--space-3)' }}>
                <div style={{ width: '31%', background: 'var(--color-primary)' }} title="Best Practices: 31%" />
                <div style={{ width: '27%', background: 'var(--color-success)' }} title="Articles: 27%" />
                <div style={{ width: '20%', background: 'var(--color-secondary)' }} title="Guidelines: 20%" />
                <div style={{ width: '14%', background: 'var(--color-warning)' }} title="Case Studies: 14%" />
                <div style={{ width: '8%',  background: '#0891B2' }} title="Documents: 8%" />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                <span>🔵 Best Practices (31%)</span>
                <span>🟢 Articles (27%)</span>
                <span>🟣 Guidelines (20%)</span>
                <span>🟡 Case Studies (14%)</span>
              </div>
            </div>

            {/* Audit Log Stream */}
            <div style={{ marginTop: 'var(--space-3)' }}>
              <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>
                Live Platform Audit Trail
              </div>
              <div className="admin-audit-stream">
                {auditLogs.map((log) => (
                  <div key={log.id} className="admin-audit-item">
                    <div className="admin-audit-dot" />
                    <div>
                      <div className="admin-audit-text">
                        <strong>{log.event}</strong> — {log.actor}
                      </div>
                      <div className="admin-audit-detail">{log.detail}</div>
                      <div className="admin-audit-time">⏱ {log.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Institutional Quiz & Assessment Results Panel ──────── */}
      <div className="admin-panel" style={{ marginTop: 'var(--space-6)' }}>
        <div className="admin-panel__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Icon name="assessment" size={18} />
            <h2 className="admin-panel__title">Institutional Quiz & Knowledge Assessment Results</h2>
          </div>
          <Badge variant="primary" size="sm">{quizResults.length} Submissions Logged</Badge>
        </div>

        <div className="admin-panel__body">
          <p style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            Real-time trainee evaluation scores, passing outcomes, and question-by-question audit logs across all trainer-led quizzes.
          </p>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', textAlign: 'left', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-xs)' }}>
                  <th style={{ padding: '8px 12px' }}>Trainee Name</th>
                  <th style={{ padding: '8px 12px' }}>Quiz / Assessment</th>
                  <th style={{ padding: '8px 12px' }}>Course</th>
                  <th style={{ padding: '8px 12px' }}>Assigned Trainer</th>
                  <th style={{ padding: '8px 12px' }}>Score</th>
                  <th style={{ padding: '8px 12px' }}>Result</th>
                  <th style={{ padding: '8px 12px' }}>Date</th>
                  <th style={{ padding: '8px 12px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {quizResults.map((qr) => (
                  <tr key={qr.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>{qr.learnerName}</td>
                    <td style={{ padding: '10px 12px' }}>{qr.assessmentTitle}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)' }}>{qr.course}</td>
                    <td style={{ padding: '10px 12px' }}>{qr.trainerName}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <strong style={{ color: qr.passed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {qr.score}%
                      </strong>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <Badge variant={qr.passed ? 'success' : 'danger'} size="sm">
                        {qr.passed ? 'Passed' : 'Failed'}
                      </Badge>
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: '11px', color: 'var(--color-text-muted)' }}>{qr.submittedAt}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedAdminResult(qr)}
                      >
                        Inspect Breakdown
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── MODAL: Initiate Training Intervention ─────── */}
      <Modal isOpen={activeModal === 'intervention'} onClose={() => setActiveModal(null)} title={`Initiate Institutional Intervention — ${interventionPlan.competency}`} size="md">
        <form onSubmit={handleLaunchIntervention} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
            Assign targeted curriculum and designated trainers to close identified capacity gaps across departments.
          </p>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Target Cohort / Department *
            </label>
            <select
              value={interventionPlan.targetDept}
              onChange={(e) => setInterventionPlan({ ...interventionPlan, targetDept: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            >
              <option>All Departments</option>
              <option>Finance Division (210 Officers)</option>
              <option>Public Administration (380 Officers)</option>
              <option>Urban Development (155 Officers)</option>
              <option>Digital Services Division (240 Officers)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Mandatory Curriculum Module
            </label>
            <input
              required
              value={interventionPlan.assignedCourse}
              onChange={(e) => setInterventionPlan({ ...interventionPlan, assignedCourse: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Lead Master Trainer
              </label>
              <input
                value={interventionPlan.assignedTrainer}
                onChange={(e) => setInterventionPlan({ ...interventionPlan, assignedTrainer: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Compliance Target Date
              </label>
              <input
                value={interventionPlan.targetDate}
                onChange={(e) => setInterventionPlan({ ...interventionPlan, targetDate: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Launch Intervention Drive</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: System Alert Broadcast ─────────────── */}
      <Modal isOpen={activeModal === 'broadcast'} onClose={() => setActiveModal(null)} title="Dispatch Platform-Wide System Notice" size="md">
        <form onSubmit={handleSendBroadcast} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
              Notice Message *
            </label>
            <textarea
              required
              rows={3}
              placeholder="e.g. Annual Capacity Assessment window closes on 30 September 2026. All officers must complete pending modules."
              value={broadcastMsg.title}
              onChange={(e) => setBroadcastMsg({ ...broadcastMsg, title: e.target.value })}
              style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Alert Severity
              </label>
              <select
                value={broadcastMsg.severity}
                onChange={(e) => setBroadcastMsg({ ...broadcastMsg, severity: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>Notice</option>
                <option>Important</option>
                <option>Critical Action Required</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 4 }}>
                Target Recipients
              </label>
              <select
                value={broadcastMsg.target}
                onChange={(e) => setBroadcastMsg({ ...broadcastMsg, target: e.target.value })}
                style={{ width: '100%', padding: 'var(--space-3)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              >
                <option>All Departments (14)</option>
                <option>All Qualified Trainers (28)</option>
                <option>Public Administration & Governance</option>
                <option>Finance Division</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" type="button" onClick={() => setActiveModal(null)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Broadcast System Alert</Button>
          </div>
        </form>
      </Modal>

      {/* ── MODAL: Export Executive Audit Summary ──────── */}
      <Modal isOpen={activeModal === 'report'} onClose={() => setActiveModal(null)} title="Executive Capacity Building Audit Report (Q3 2026)" size="lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--font-size-base)' }}>Institutional Readiness Assessment</div>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
              Capacity Connect Governance Commission · Generated: {new Date().toLocaleDateString()}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
              <div><strong>Users:</strong> 1,248 (894 active)</div>
              <div><strong>Completion:</strong> 68% Institutional Avg</div>
              <div><strong>Overall Index:</strong> 86 / 100 (Tier 1)</div>
            </div>
          </div>

          <h4 style={{ margin: 0, fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
            Critical Action Recommendations
          </h4>

          <ul style={{ paddingLeft: 'var(--space-5)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <li>Prioritize Data Analysis workshops for 342 identified officers in Finance & Urban Development.</li>
            <li>Expand Trainer certification to achieve 1:30 trainer-to-learner ratio (currently 1:44).</li>
            <li>Maintain Digital Services Division benchmark (91% completion) as institutional model.</li>
          </ul>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
            <Button variant="outline" size="sm" onClick={() => setActiveModal(null)}>Close</Button>
            <Button variant="primary" size="sm" onClick={() => { window.print(); setActiveModal(null); }}>🖨 Print / Save PDF</Button>
          </div>
        </div>
      </Modal>

      {/* ── MODAL: Program Details ─────────────────────── */}
      <Modal isOpen={!!selectedProgram} onClose={() => setSelectedProgram(null)} title={selectedProgram?.title || 'Program Audit'} size="md">
        {selectedProgram && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Badge variant={selectedProgram.statusVariant}>{selectedProgram.status}</Badge>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-primary)' }}>
                ⭐ {selectedProgram.rating} / 5.0 Rating
              </span>
            </div>

            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}>
              <div><strong>Lead Trainer:</strong> {selectedProgram.trainer}</div>
              <div><strong>Total Participants:</strong> {selectedProgram.participants} officers</div>
              <div><strong>Completion Rate:</strong> {selectedProgram.completionRate}%</div>
            </div>

            <ProgressBar value={selectedProgram.completionRate} size="md" variant="primary" label="Overall Cohort Progress" showValue />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="primary" size="sm" onClick={() => setSelectedProgram(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── MODAL: Admin Inspect Quiz Breakdown ────────── */}
      <Modal
        isOpen={!!selectedAdminResult}
        onClose={() => setSelectedAdminResult(null)}
        title={`Audit Review: ${selectedAdminResult?.assessmentTitle} — ${selectedAdminResult?.learnerName}`}
        size="lg"
      >
        {selectedAdminResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxHeight: '74vh', overflowY: 'auto', paddingRight: 4 }}>
            <div style={{ background: 'var(--color-bg-subtle)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)' }}>{selectedAdminResult.assessmentTitle}</h4>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  Trainee: <strong>{selectedAdminResult.learnerName}</strong> ({selectedAdminResult.learnerEmail}) · Trainer: <strong>{selectedAdminResult.trainerName}</strong>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 800, color: selectedAdminResult.passed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {selectedAdminResult.score}%
                </div>
                <Badge variant={selectedAdminResult.passed ? 'success' : 'danger'} size="sm">
                  {selectedAdminResult.passed ? `✓ Passed (Passing: ${selectedAdminResult.passingScore}%)` : '✗ Below Passing Score'}
                </Badge>
              </div>
            </div>

            <h4 style={{ margin: 'var(--space-2) 0 0', fontSize: 'var(--font-size-sm)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              Question & Option Audit Trail ({selectedAdminResult.questionDetails?.length || 0} Questions)
            </h4>

            {(!selectedAdminResult.questionDetails || selectedAdminResult.questionDetails.length === 0) ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                Trainee evaluation verified with score {selectedAdminResult.score}%.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {selectedAdminResult.questionDetails.map((qd, idx) => (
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
                        <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Trainee Selected: </span>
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
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
              <Button variant="primary" size="sm" onClick={() => setSelectedAdminResult(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default AdminDashboardPage;
