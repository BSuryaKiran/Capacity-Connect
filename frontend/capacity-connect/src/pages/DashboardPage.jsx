import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  mockRecommendations,
  mockCompetencies,
  mockActivities,
  mockQuickActions,
} from '../data/dashboardData';
import { useNotifications } from '../context/NotificationContext';
import { useUser } from '../context/UserContext';
import { getLearnerDashboardData } from '../services/storageService';

import Avatar from '../components/Avatar/Avatar';
import ProgressBar from '../components/ProgressBar/ProgressBar';
import Badge from '../components/Badge/Badge';
import Icon from '../components/Icon/Icon';

import StatCard from './dashboard/components/StatCard';
import CourseProgressCard from './dashboard/components/CourseProgressCard';
import TrainingCard from './dashboard/components/TrainingCard';
import RecommendationCard from './dashboard/components/RecommendationCard';
import CompetencyCard from './dashboard/components/CompetencyCard';
import ActivityItem from './dashboard/components/ActivityItem';

import './DashboardPage.css';

/**
 * DashboardPage — Learner Dashboard at "/dashboard"
 * Uses storageService so newly created learner accounts have zero initial data
 * and reflect courses/trainings added by trainers.
 */
function DashboardPage() {
  const { notifications, markAsRead } = useNotifications();
  const { user } = useUser();

  const learnerData = useMemo(() => {
    return getLearnerDashboardData(user);
  }, [user]);

  return (
    <div className="dashboard-container">
      {/* ── Role Redirection Helper Banner ── */}
      {user.role === 'Trainer' && (
        <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 'var(--radius-lg)', padding: 'var(--space-3) var(--space-5)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: '#1E40AF', fontWeight: 500 }}>
            🎓 You are signed in as <strong>Trainer ({user.name})</strong>. Viewing Learner perspective.
          </span>
          <Link to="/trainer" style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}>
            Go to Trainer Dashboard →
          </Link>
        </div>
      )}
      {user.role === 'Admin' && (
        <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 'var(--radius-lg)', padding: 'var(--space-3) var(--space-5)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--font-size-sm)', color: '#1E40AF', fontWeight: 500 }}>
            🛡️ You are signed in as <strong>Administrator ({user.name})</strong>. Viewing Learner perspective.
          </span>
          <Link to="/admin" style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'var(--color-primary)', textDecoration: 'none' }}>
            Go to Admin Dashboard →
          </Link>
        </div>
      )}

      {/* ── 1. DASHBOARD HEADER ─────────────────────────────── */}
      <div className="dashboard-header">
        <Link to="/profile" className="dashboard-header__user" style={{ textDecoration: 'none' }}>
          <Avatar
            name={user.name}
            src={user.avatarUrl}
            size="lg"
            status="online"
          />
          <div className="dashboard-header__info">
            <div className="dashboard-header__welcome">
              <span className="dashboard-header__greeting">{user.greeting || 'Welcome'},</span>
              <h1 className="dashboard-header__name">{user.name}!</h1>
              <Badge variant="primary" size="sm">{user.role}</Badge>
            </div>
            <p className="dashboard-header__sub">{user.subtitle}</p>
          </div>
        </Link>

        <div className="dashboard-header__dept">
          <span className="dashboard-header__dept-label">Department</span>
          <span className="dashboard-header__dept-val">{user.department}</span>
        </div>
      </div>

      {/* ── 2. QUICK STATISTICS ─────────────────────────────── */}
      <section className="dashboard-section" aria-label="Quick statistics">
        <div className="stats-grid">
          {learnerData.stats.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>
      </section>

      {/* ── 3. OVERALL LEARNING PROGRESS ─────────────────────── */}
      <section className="dashboard-section" aria-labelledby="progress-heading">
        <div className="progress-banner">
          <div className="progress-banner__left">
            <span className="progress-banner__tag">Overall Capability Milestone</span>
            <h2 id="progress-heading" className="progress-banner__title">Overall Learning Progress</h2>
            <p className="progress-banner__msg">{learnerData.overallProgress.message}</p>
            <div className="progress-banner__meta">
              <span>📚 <strong>{learnerData.overallProgress.completedModules}</strong> of {learnerData.overallProgress.totalModules} modules completed</span>
              <span>⏱️ <strong>{learnerData.overallProgress.hoursLearned} hrs</strong> total learning time</span>
            </div>
          </div>
          <div className="progress-banner__right">
            <div className="progress-banner__circle">
              <span className="progress-banner__percent">{learnerData.overallProgress.percentage}%</span>
              <span className="progress-banner__circle-label">Completed</span>
            </div>
            <div className="progress-banner__bar-wrap">
              <ProgressBar value={learnerData.overallProgress.percentage} size="lg" variant="primary" showValue={false} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CONTINUE LEARNING ────────────────────────────── */}
      <section className="dashboard-section" aria-labelledby="continue-heading">
        <div className="section-header">
          <div>
            <h2 id="continue-heading" className="section-title">
              {user.isCustom ? 'My Courses & Assignments' : 'Continue Learning'}
            </h2>
            <p className="section-sub">
              {user.isCustom
                ? 'Curriculum modules and assignments published by your trainers'
                : 'Resume your ongoing courses right where you left off'}
            </p>
          </div>
          <Link to="/learning" className="section-link">
            View All Courses
            <Icon name="arrowRight" size={14} />
          </Link>
        </div>

        <div className="continue-grid">
          {learnerData.courses.length === 0 ? (
            <div
              style={{
                gridColumn: '1 / -1',
                background: 'var(--color-bg-surface)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-8) var(--space-6)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--space-3)',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: 'var(--color-bg-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-primary)',
                }}
              >
                <Icon name="learning" size={24} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: 'var(--font-size-base)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  No Courses Assigned Yet
                </h3>
                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', maxWidth: 440 }}>
                  Your learner profile is ready. As soon as your trainers add courses or assignments, they will appear here automatically.
                </p>
              </div>
            </div>
          ) : (
            learnerData.courses.map((course) => (
              <CourseProgressCard key={course.id} course={course} />
            ))
          )}
        </div>
      </section>

      {/* ── 5 & 6. TWO-COLUMN: UPCOMING TRAINING + RECOMMENDED LEARNING ── */}
      <div className="dashboard-two-col">
        {/* Upcoming Training (2/3 width on desktop) */}
        <section className="dashboard-section dashboard-section--main" aria-labelledby="training-heading">
          <div className="section-header">
            <div>
              <h2 id="training-heading" className="section-title">Upcoming Training</h2>
              <p className="section-sub">Scheduled workshops and nominated sessions</p>
            </div>
            <Link to="/training" className="section-link">
              Training Calendar
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="training-list">
            {learnerData.trainings.length === 0 ? (
              <div
                style={{
                  background: 'var(--color-bg-surface)',
                  border: '1px dashed var(--color-border)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-6)',
                  textAlign: 'center',
                  color: 'var(--color-text-muted)',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                No upcoming training workshops scheduled yet. Trainer sessions will appear here.
              </div>
            ) : (
              learnerData.trainings.map((training) => (
                <TrainingCard key={training.id} training={training} />
              ))
            )}
          </div>
        </section>

        {/* Recommended Learning (1/3 width on desktop) */}
        <section className="dashboard-section dashboard-section--side" aria-labelledby="recommend-heading">
          <div className="section-header">
            <div>
              <h2 id="recommend-heading" className="section-title">Recommended for You</h2>
              <p className="section-sub">Targeted based on your competency gaps</p>
            </div>
          </div>

          <div className="recommend-list">
            {mockRecommendations.map((item) => (
              <RecommendationCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>

      {/* ── 7 & 8. TWO-COLUMN: COMPETENCY SNAPSHOT + RECENT ACTIVITY ── */}
      <div className="dashboard-two-col dashboard-two-col--equal">
        {/* Competency Snapshot */}
        <section className="dashboard-section" aria-labelledby="competency-heading">
          <div className="section-header">
            <div>
              <h2 id="competency-heading" className="section-title">My Competencies</h2>
              <p className="section-sub">Skill progress vs organizational targets</p>
            </div>
            <Link to="/competency" className="section-link">
              View All Competencies
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>

          <div className="competency-list">
            {mockCompetencies.map((comp) => (
              <CompetencyCard key={comp.id} competency={comp} />
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="dashboard-section" aria-labelledby="activity-heading">
          <div className="section-header">
            <div>
              <h2 id="activity-heading" className="section-title">Recent Activity</h2>
              <p className="section-sub">Your latest milestones and actions</p>
            </div>
          </div>

          <div className="activity-card">
            {mockActivities.map((act) => (
              <ActivityItem key={act.id} activity={act} />
            ))}
          </div>
        </section>
      </div>

      {/* ── 9 & 10. QUICK ACTIONS & NOTIFICATIONS PREVIEW ───── */}
      <div className="dashboard-two-col dashboard-two-col--equal">
        {/* Quick Actions */}
        <section className="dashboard-section" aria-labelledby="quick-heading">
          <div className="section-header">
            <h2 id="quick-heading" className="section-title">Quick Actions</h2>
          </div>

          <div className="quick-actions-grid">
            {mockQuickActions.map((qa) => (
              <Link key={qa.id} to={qa.path} className={`quick-action-card quick-action-card--${qa.variant}`}>
                <span className="quick-action-card__icon">
                  <Icon name={qa.icon} size={20} />
                </span>
                <div className="quick-action-card__text">
                  <span className="quick-action-card__label">{qa.label}</span>
                  <span className="quick-action-card__desc">{qa.description}</span>
                </div>
                <Icon name="chevronRight" size={16} className="quick-action-card__arrow" />
              </Link>
            ))}
          </div>
        </section>

        {/* Notifications Preview */}
        <section className="dashboard-section" aria-labelledby="notif-heading">
          <div className="section-header">
            <div>
              <h2 id="notif-heading" className="section-title">Notifications</h2>
              <p className="section-sub">Updates and alerts requiring your attention</p>
            </div>
            <Link to="/notifications" className="section-link">View All</Link>
          </div>

          <div className="notifications-list">
            {notifications.slice(0, 3).length > 0 ? (
              notifications.slice(0, 3).map((n) => (
                <div
                  key={n.id}
                  className={`notification-item ${n.unread ? 'notification-item--unread' : ''}`}
                  onClick={() => n.unread && markAsRead(n.id)}
                  style={{ cursor: n.unread ? 'pointer' : 'default' }}
                  title={n.unread ? 'Click to mark as read' : ''}
                >
                  <span className="notification-item__dot" aria-hidden="true" />
                  <div className="notification-item__body">
                    <span className="notification-item__title">{n.title}</span>
                    <p className="notification-item__msg">{n.message}</p>
                    <span className="notification-item__time">{n.time}</span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-4) 0' }}>
                No notifications
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
