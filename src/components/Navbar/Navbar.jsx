import { useState } from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../Avatar/Avatar';
import Icon from '../Icon/Icon';
import './Navbar.css';

/**
 * Navbar — Top application header
 *
 * Props:
 *  - onMenuToggle: function — called when the mobile menu button is pressed
 *  - sidebarOpen:  boolean  — used to toggle icon between menu and close
 */
function Navbar({ onMenuToggle, sidebarOpen }) {
  const [notifOpen, setNotifOpen] = useState(false);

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
        <div className="navbar__notif-wrapper">
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="View notifications"
            aria-haspopup="true"
            aria-expanded={notifOpen}
          >
            <Icon name="bell" size={20} />
            {/* Unread dot */}
            <span className="navbar__notif-dot" aria-hidden="true" />
          </button>

          {notifOpen && (
            <div
              className="navbar__notif-dropdown"
              role="dialog"
              aria-label="Notifications"
            >
              <div className="navbar__notif-header">
                <span>Notifications</span>
              </div>
              <div className="navbar__notif-body">
                <p className="navbar__notif-empty">No new notifications</p>
              </div>
            </div>
          )}
        </div>

        {/* Profile area */}
        <div className="navbar__profile">
          <Avatar size="sm" name="Arjun Mehta" status="online" />
          <span className="navbar__user-name">Arjun Mehta</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
