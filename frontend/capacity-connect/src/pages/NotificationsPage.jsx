import { useState } from 'react';
import {
  PageHeader,
  EmptyState,
  Button,
  Icon,
  NotificationItem,
} from '../components';
import { useNotifications } from '../context/NotificationContext';
import './NotificationsPage.css';

const FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'training', label: 'Training' },
  { value: 'learning', label: 'Learning' },
  { value: 'assessment', label: 'Assessments' },
  { value: 'system', label: 'System' },
  { value: 'knowledge', label: 'Knowledge Hub' },
];

function NotificationsPage() {
  const [filter, setFilter] = useState('all');
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotification,
  } = useNotifications();

  // Apply filter to notifications state
  const filteredNotifications = notifications.filter((notif) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return notif.unread;
    return notif.type === filter;
  });

  const getEmptyStateDescription = () => {
    if (filter === 'unread') {
      return "You're all caught up! There are no unread notifications right now.";
    }
    const filterLabel = FILTER_OPTIONS.find((f) => f.value === filter)?.label;
    return `No notifications found in the "${filterLabel}" category. Check back later for updates.`;
  };

  return (
    <div className="notif-page-container">
      {/* ── Page Header ── */}
      <PageHeader
        title="Notifications"
        description="Stay up to date with course assignments, assessment reminders, and system alerts."
        breadcrumb={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Notifications' }]}
      />

      {/* ── Filter Actions & Options ── */}
      <div className="notif-header-actions">
        <div className="notif-filter-pills" role="tablist" aria-label="Notification filters">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={filter === opt.value}
              className={`notif-filter-pill ${filter === opt.value ? 'notif-filter-pill--active' : ''}`}
              onClick={() => setFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead} leftIcon={<Icon name="check" size={16} />}>
            Mark All as Read
          </Button>
        )}
      </div>

      {/* ── Notification List ── */}
      <div className="notif-list-wrapper" role="list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <NotificationItem
              key={notif.id}
              notification={notif}
              onMarkRead={markAsRead}
              onClear={clearNotification}
            />
          ))
        ) : (
          <EmptyState
            icon={<Icon name="bell" size={48} style={{ color: 'var(--color-primary-light)' }} />}
            title="No notifications here"
            description={getEmptyStateDescription()}
            action={
              filter !== 'all' && (
                <Button variant="ghost" size="sm" onClick={() => setFilter('all')}>
                  View All Notifications
                </Button>
              )
            }
          />
        )}
      </div>
    </div>
  );
}

export default NotificationsPage;
