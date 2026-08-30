import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getHomepageAnnouncements, getAllCourses, syncAnnouncementsFromBackend } from '../../services/storageService';
import Badge from '../../components/Badge/Badge';
import Icon from '../../components/Icon/Icon';

/**
 * HomeAnnouncementsSection — Displays live admin-published notifications,
 * institutional announcements, achievements, and newly added learning courses on the homepage.
 */
export default function HomeAnnouncementsSection() {
  const [announcements, setAnnouncements] = useState(() => getHomepageAnnouncements());
  const allCourses = getAllCourses();
  const recentCourses = allCourses.slice(0, 3);

  useEffect(() => {
    const sync = async () => {
      const updated = await syncAnnouncementsFromBackend();
      if (Array.isArray(updated) && updated.length > 0) {
        setAnnouncements(updated);
      }
    };
    sync();
  }, []);

  return (
    <section
      style={{
        background: 'var(--color-bg-subtle, #F8FAFC)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: 'var(--space-8) 0',
      }}
      aria-label="Official announcements and new courses"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 var(--space-6)' }}>
        {/* Ticker / Highlight Bar */}
        <div
          style={{
            background: 'var(--color-primary-subtle, #EFF6FF)',
            border: '1px solid var(--color-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-3) var(--space-4)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-6)',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 'var(--font-size-xs)', textTransform: 'uppercase', color: 'var(--color-primary)', letterSpacing: '0.05em' }}>
            <Icon name="bell" size={16} />
            Institutional Bulletins
          </span>
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', flex: 1 }}>
            {announcements[0]?.title || 'National Capacity Building Portal operational across all central & state ministries.'}
          </span>
          <Link to="/login" style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, color: 'var(--color-primary)', textDecoration: 'none' }}>
            View Full Circulars →
          </Link>
        </div>

        {/* 2-Column Grid: Announcements vs Newly Added Learning Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
          {/* Left Column: Official Notifications & Achievements */}
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Icon name="announcement" size={20} />
                <h3 style={{ margin: 0, fontSize: 'var(--font-size-md)', fontWeight: 700 }}>
                  Portal Announcements & Achievements
                </h3>
              </div>
              <Badge variant="primary" size="sm">Live</Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'var(--color-bg-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <Badge variant={ann.priority === 'High' ? 'danger' : 'secondary'} size="sm">
                      {ann.priority} Priority
                    </Badge>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{ann.date}</span>
                  </div>
                  <h4 style={{ margin: '4px 0 2px', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                    {ann.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                    {ann.content}
                  </p>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--color-text-muted)', marginTop: 4 }}>
                    Published by: {ann.author}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Newly Added Learning Content */}
          <div style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Icon name="learning" size={20} />
                <h3 style={{ margin: 0, fontSize: 'var(--font-size-md)', fontWeight: 700 }}>
                  Newly Added Learning Content
                </h3>
              </div>
              <Link to="/login" style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
                Catalog →
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {recentCourses.map((c) => (
                <div
                  key={c.id}
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-3) var(--space-4)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--space-3)',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 2 }}>
                      <Badge variant="primary" size="sm">{c.category || 'Competency'}</Badge>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>⏱ {c.duration || '12 hrs'}</span>
                    </div>
                    <strong style={{ fontSize: 'var(--font-size-sm)', display: 'block' }}>{c.title}</strong>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                      👤 {c.trainerName || 'Institutional Faculty'}
                    </span>
                  </div>
                  <Link
                    to="/login"
                    className="btn btn--outline btn--sm"
                    style={{ padding: '4px 10px', fontSize: '11px', whiteSpace: 'nowrap' }}
                  >
                    Enroll Now
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
