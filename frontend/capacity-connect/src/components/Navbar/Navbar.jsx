import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Avatar from '../Avatar/Avatar';
import Icon from '../components/../Icon/Icon';
import Badge from '../Badge/Badge';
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
  const [profileOpen, setProfileOpen] = useState(false);
  const notifDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const { user, logout, getRoleDashboard } = useUser();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    clearNotification,
  } = useNotifications();

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleViewAll = () => {
    setNotifOpen(false);
    navigate('/notifications');
  };

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate('/login');
  };

  // Only show first 3 recent notifications in dropdown
  const recentNotifications = notifications.slice(0, 3);
  const roleDashboardUrl = getRoleDashboard(user?.role);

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

        {/* Brand — Links directly to the user role's dashboard */}
        <Link
          to={roleDashboardUrl}
          className="navbar__brand"
          aria-label={`Capacity Connect — ${user?.role || 'User'} Dashboard`}
          title={`Go to ${user?.role || 'User'} Dashboard`}
        >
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
        <div className="navbar__notif-wrapper" ref={notifDropdownRef}>
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            aria-label={`View notifications, ${unreadCount} unread`}
            aria-haspopup="true"
            aria-expanded={notifOpen}
          >
            <Icon name="bell" size={20} />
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

        {/* User Profile Dropdown Menu */}
        <div className="navbar__profile-wrapper" ref={profileDropdownRef}>
          <button
            type="button"
            className="navbar__profile-btn"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            aria-label="Open user menu"
            aria-haspopup="true"
            aria-expanded={profileOpen}
          >
            <Avatar
              size="sm"
              name={user.name}
              src={user.avatarUrl}
              status="online"
            />
            <span className="navbar__user-name">{user.name}</span>
            <Icon name="chevronDown" size={14} className="navbar__profile-chevron" />
          </button>

          {profileOpen && (
            <div className="navbar__profile-dropdown" role="menu" aria-label="User menu">
              <div className="navbar__profile-dropdown-header">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                  <span className="navbar__profile-name">{user.name}</span>
                  <Badge variant="primary" size="sm">{user.role}</Badge>
                </div>
                <span className="navbar__profile-email">{user.email}</span>
                <span className="navbar__profile-dept">{user.department}</span>
              </div>

              <div className="navbar__profile-dropdown-body">
                <Link
                  to={roleDashboardUrl}
                  className="navbar__profile-item"
                  onClick={() => setProfileOpen(false)}
                  role="menuitem"
                >
                  <Icon name="dashboard" size={16} />
                  <span>My Dashboard ({user.role})</span>
                </Link>

                <Link
                  to="/profile"
                  className="navbar__profile-item"
                  onClick={() => setProfileOpen(false)}
                  role="menuitem"
                >
                  <Icon name="profile" size={16} />
                  <span>Profile & Qualifications</span>
                </Link>

                <Link
                  to="/settings"
                  className="navbar__profile-item"
                  onClick={() => setProfileOpen(false)}
                  role="menuitem"
                >
                  <Icon name="settings" size={16} />
                  <span>Account Settings</span>
                </Link>

                <div className="navbar__profile-divider" />

                <button
                  type="button"
                  className="navbar__profile-item navbar__profile-item--logout"
                  onClick={handleLogout}
                  role="menuitem"
                >
                  <Icon name="logout" size={16} />
                  <span>Sign Out / Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick One-Click Logout Action Button */}
        <button
          type="button"
          className="navbar__logout-btn"
          onClick={handleLogout}
          aria-label="Logout"
          title="Sign Out / Logout"
        >
          <Icon name="logout" size={18} />
          <span className="navbar__logout-text">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
