import { Link } from 'react-router-dom';
import {
  learningAnalytics,
  orgCompetencies,
  skillGaps,
  trainingPerformance,
} from '../data/adminData';
import { PageHeader, Button, Badge, ProgressBar } from '../components';
import Icon from '../components/Icon/Icon';
import './AdminManagement.css';

/* ── Bar row for reports ────────────────────────────────── */
function ReportRow({ label, value, variant = 'primary' }) {
  return (
    <div className="report-row">
      <span className="report-row__label">{label}</span>
      <div className="report-row__bar">
        <ProgressBar value={value} size="sm" variant={variant} />
      </div>
      <span className="report-row__val">{value}%</span>
    </div>
  );
}

function AdminReportsPage() {
  return (
    <div className="mgmt-page">
      <PageHeader
        title="Reports & Analytics"
        description="Comprehensive organisational learning analytics, competency data, and training insights."
        breadcrumb={[{ label: 'Administration', href: '/admin' }, { label: 'Reports' }]}
        actions={
          <Button variant="outline" size="sm" leftIcon={<Icon name="assessment" size={14} />}>
            Export Report
          </Button>
        }
      />

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Completion Rate',       val: `${learningAnalytics.overallCompletionRate}%`, color: '#EFF6FF', iconColor: 'var(--color-primary)',   icon: 'chart' },
          { label: 'Training Participation',val: `${learningAnalytics.trainingParticipation}%`, color: '#ECFDF5', iconColor: 'var(--color-success)',   icon: 'training' },
          { label: 'Active Learners',        val: learningAnalytics.activeLearning,             color: '#F5F3FF', iconColor: 'var(--color-secondary)', icon: 'users' },
          { label: 'Completed This Month',   val: learningAnalytics.completedThisMonth,         color: '#FFFBEB', iconColor: 'var(--color-warning)',   icon: 'check' },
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

      <div className="reports-grid">
        {/* Learning Completion Report */}
        <div className="report-card">
          <div className="report-card__header">
            <Icon name="learning" size={18} />
            <h2 className="report-card__title">Learning Completion by Competency</h2>
          </div>
          <div className="report-card__body">
            {orgCompetencies.map((c) => (
              <ReportRow
                key={c.name}
                label={c.name}
                value={c.score}
                variant={c.score >= c.target ? 'success' : c.score >= c.target - 15 ? 'warning' : 'danger'}
              />
            ))}
            <p style={{ margin:'var(--space-3) 0 0',fontSize:'var(--font-size-xs)',color:'var(--color-text-muted)' }}>
              * Target lines shown in competency detail. Values represent current org-wide proficiency.
            </p>
          </div>
        </div>

        {/* Training Participation Report */}
        <div className="report-card">
          <div className="report-card__header">
            <Icon name="training" size={18} />
            <h2 className="report-card__title">Training Participation Rate</h2>
          </div>
          <div className="report-card__body">
            {trainingPerformance.map((t) => (
              <ReportRow key={t.id} label={t.title.length > 30 ? t.title.slice(0, 30) + '…' : t.title} value={t.completionRate} variant="primary" />
            ))}
          </div>
        </div>

        {/* Skill Gap Report */}
        <div className="report-card">
          <div className="report-card__header">
            <Icon name="gap" size={18} />
            <h2 className="report-card__title">Organisational Skill Gaps</h2>
          </div>
          <div className="report-card__body">
            {skillGaps.map((g) => (
              <div key={g.competency} style={{ display:'flex',alignItems:'center',justifyContent:'space-between',gap:'var(--space-3)',padding:'var(--space-2) 0',borderBottom:'1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontSize:'var(--font-size-sm)',fontWeight:600,color:'var(--color-text-primary)' }}>{g.competency}</div>
                  <div style={{ fontSize:'var(--font-size-xs)',color:'var(--color-text-muted)' }}>{g.affectedUsers} users affected</div>
                </div>
                <div style={{ display:'flex',gap:'var(--space-2)',alignItems:'center' }}>
                  <Badge variant={g.priority==='High'?'danger':g.priority==='Medium'?'warning':'neutral'} size="sm">{g.priority}</Badge>
                  <span style={{ fontSize:'var(--font-size-sm)',fontWeight:700,color:'var(--color-danger)' }}>-{g.gap}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="report-card">
          <div className="report-card__header">
            <Icon name="chart" size={18} />
            <h2 className="report-card__title">Detailed Report Links</h2>
          </div>
          <div className="report-card__body">
            <p style={{ margin:0,fontSize:'var(--font-size-sm)',color:'var(--color-text-secondary)',lineHeight:'var(--line-height-relaxed)' }}>
              Access detailed breakdowns, department-level analytics, and export capabilities from the admin modules below.
            </p>
            {[
              { label: '👥 User Analytics',   path: '/admin/users'    },
              { label: '📚 Course Analytics', path: '/admin/courses'  },
              { label: '🗓 Training Reports',  path: '/admin/training' },
              { label: '🎯 Competency View',  path: '/competency'     },
              { label: '📖 Knowledge Hub',    path: '/knowledge'      },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'var(--space-3) var(--space-4)',border:'1px solid var(--color-border)',borderRadius:'var(--radius-md)',fontSize:'var(--font-size-sm)',fontWeight:600,color:'var(--color-primary)',textDecoration:'none',transition:'all var(--transition-fast)',background:'var(--color-bg-subtle)' }}
              >
                {link.label}
                <Icon name="arrowRight" size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReportsPage;
