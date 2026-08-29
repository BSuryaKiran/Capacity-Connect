import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Avatar from '../Avatar/Avatar';
import Icon from '../Icon/Icon';
import NotificationItem from '../NotificationItem/NotificationItem';
import { useNotifications } from '../../context/NotificationContext';
import { useUser } from '../../context/UserContext';
import './Navbar.css';

/**
 * Navbar — Top application header
 *
 * Props:
 *  - onMenuToggle: function — called when the mobile menu button is pressed
 *  - sidebarOpen:  boolean  — used to toggle icon between menu and close
 */
function Navbar({ onMenuToggle, sidebarOpen }) {
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user } = useUser();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotification,
  } = useNotifications();

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleViewAll = () => {
    setNotifOpen(false);
    navigate('/notifications');
  };

  // Only show first 3 recent notifications in dropdown
  const recentNotifications = notifications.slice(0, 3);

  return (
    <header className="navbar" role="banner">
      <div className="navbar__left">
        {/* Mobile menu toggle */}
        <button
          type="button"
          className="navbar__menu-btn"
          onClick={onMenuToggle}
          aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={sidebarOpen}
        >
          <Icon name={sidebarOpen ? 'close' : 'menu'} size={22} />
        </button>

        {/* Brand */}
        <Link to="/" className="navbar__brand" aria-label="Capacity Connect — Home">
          <span className="navbar__brand-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-primary)" />
              <path d="M8 16a8 8 0 1 1 16 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="white" />
            </svg>
          </span>
          <span className="navbar__brand-name">
            <span className="navbar__brand-cap">Capacity</span>
            <span className="navbar__brand-connect">Connect</span>
          </span>
        </Link>
      </div>

      <div className="navbar__right">
        {/* Notification bell */}
        <div className="navbar__notif-wrapper" ref={dropdownRef}>
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label={`View notifications, ${unreadCount} unread`}
            aria-haspopup="true"
            aria-expanded={notifOpen}
          >
            <Icon name="bell" size={20} />
            {/* Unread count badge */}
            {unreadCount > 0 && (
              <span className="navbar__notif-badge">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div
              className="navbar__notif-dropdown"
              role="dialog"
              aria-label="Recent Notifications"
            >
              <div className="navbar__notif-header">
                <span>Notifications ({unreadCount} unread)</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="navbar__notif-mark-read"
                    onClick={markAllAsRead}
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="navbar__notif-body">
                {recentNotifications.length > 0 ? (
                  recentNotifications.map((notif) => (
                    <NotificationItem
                      key={notif.id}
                      notification={notif}
                      onMarkRead={markAsRead}
                      onClear={clearNotification}
                    />
                  ))
                ) : (
                  <p className="navbar__notif-empty">No new notifications</p>
                )}
              </div>
              <div className="navbar__notif-footer">
                <button
                  type="button"
                  className="navbar__notif-mark-read"
                  onClick={handleViewAll}
                  style={{ fontWeight: '600' }}
                >
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile area as a Link */}
        <Link to="/profile" className="navbar__profile" aria-label="View user profile">
          <Avatar
            size="sm"
            name={user.name}
            src={user.avatarUrl}
            status="online"
          />
          <span className="navbar__user-name">{user.name}</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
