import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { useUser } from '../../context/UserContext';
import './Sidebar.css';

/**
 * NAV_ITEMS — Sidebar navigation grouped by role.
 */
const LEARNER_NAV = [
  { label: 'Dashboard',    to: '/dashboard',    icon: 'dashboard'    },
  { label: 'Learning',     to: '/learning',     icon: 'learning'     },
  { label: 'Training',     to: '/training',     icon: 'training'     },
  { label: 'Competency',   to: '/competency',   icon: 'competency'   },
  { label: 'Knowledge Hub',to: '/knowledge',    icon: 'knowledge'    },
  { label: 'Assessments',  to: '/assessments',  icon: 'assessment'   },
  { label: 'Certificates', to: '/certificates', icon: 'certificate'  },
];

const TRAINER_NAV = [
  { label: 'Dashboard',    to: '/trainer',      icon: 'dashboard'    },
  { label: 'Courses',      to: '/learning',     icon: 'learning'     },
  { label: 'Training',     to: '/training',     icon: 'training'     },
  { label: 'Assessments',  to: '/assessments',  icon: 'assessment'   },
  { label: 'Learners',     to: '/admin/users',  icon: 'users'        },
  { label: 'Knowledge Hub',to: '/knowledge',    icon: 'knowledge'    },
];

const ADMIN_NAV = [
  { label: 'Dashboard',    to: '/admin',         icon: 'dashboard'    },
  { label: 'Users',        to: '/admin/users',   icon: 'users'        },
  { label: 'Courses',      to: '/admin/courses', icon: 'learning'     },
  { label: 'Training',     to: '/admin/training',icon: 'training'     },
  { label: 'Competencies', to: '/competency',    icon: 'competency'   },
  { label: 'Knowledge Hub',to: '/knowledge',     icon: 'knowledge'    },
  { label: 'Reports',      to: '/admin/reports', icon: 'report'       },
];

const NAV_FOOTER_ITEMS = [
  { label: 'Profile',  to: '/profile',  icon: 'profile'  },
  { label: 'Settings', to: '/settings', icon: 'settings' },
];

const ROLE_CONFIGS = {
  Learner: { nav: LEARNER_NAV, icon: 'learning', label: 'Learner' },
  Trainer: { nav: TRAINER_NAV, icon: 'trainer',  label: 'Trainer' },
  Admin:   { nav: ADMIN_NAV,   icon: 'admin',    label: 'Admin'   },
};

const ROLES = ['Learner', 'Trainer', 'Admin'];

/**
 * Sidebar
 *
 * Props:
 *  - isOpen:   boolean — controls mobile drawer visibility
 *  - onClose:  function — called when overlay or close btn is clicked (mobile)
 */
function Sidebar({ isOpen, onClose }) {
  const { user, switchRole, logout } = useUser();
  const navigate = useNavigate();

  // Normalize user.role to 'Learner' | 'Trainer' | 'Admin'
  const currentRole =
    user?.role === 'Trainer'
      ? 'Trainer'
      : user?.role === 'Admin'
      ? 'Admin'
      : 'Learner';

  const [activeRole, setActiveRole] = useState(currentRole);
  const [roleDropdown, setRoleDropdown] = useState(false);

  // Sync activeRole whenever user.role in UserContext changes
  useEffect(() => {
    setActiveRole(currentRole);
  }, [currentRole]);

  const config = ROLE_CONFIGS[activeRole] || ROLE_CONFIGS.Learner;

  const handleRoleSelect = (roleName) => {
    setActiveRole(roleName);
    setRoleDropdown(false);
    const targetPath = switchRole(roleName);
    if (onClose) onClose();
    navigate(targetPath);
  };

  const handleLogout = () => {
    if (onClose) onClose();
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          className="sidebar__overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar__inner">
          {/* Role switcher */}
          <div className="sidebar__role-switcher" style={{ position: 'relative' }}>
            <button
              className="sidebar__role-btn"
              onClick={() => setRoleDropdown((p) => !p)}
              aria-label="Switch role view"
              aria-expanded={roleDropdown}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                width: '100%',
                padding: 'var(--space-2) var(--space-3)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-bg-subtle)',
                cursor: 'pointer',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 600,
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-2)',
                transition: 'border-color var(--transition-fast)',
              }}
            >
              <Icon name={config.icon} size={14} />
              <span style={{ flex: 1, textAlign: 'left' }}>{config.label} View</span>
              <Icon name="chevronDown" size={12} />
            </button>

            {roleDropdown && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: 'var(--color-bg-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-md)',
                  zIndex: 'var(--z-dropdown)',
                  overflow: 'hidden',
                }}
              >
                {ROLES.map((r) => (
                  <button
                    key={r}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      width: '100%',
                      padding: 'var(--space-2) var(--space-3)',
                      border: 'none',
                      background: activeRole === r ? 'var(--color-primary-subtle)' : 'transparent',
                      cursor: 'pointer',
                      fontSize: 'var(--font-size-xs)',
                      fontWeight: activeRole === r ? 700 : 500,
                      color: activeRole === r ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                      textAlign: 'left',
                    }}
                    onClick={() => handleRoleSelect(r)}
                  >
                    <Icon name={ROLE_CONFIGS[r].icon} size={14} />
                    <span>{r}</span>
                    {activeRole === r && (
                      <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--color-primary)' }}>✓</span>
                    )}
                  </button>
                ))}
                <div
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    fontSize: '11px',
                    color: 'var(--color-text-muted)',
                    borderTop: '1px solid var(--color-border)',
                    fontStyle: 'italic',
                  }}
                >
                  Switches dashboard & permissions
                </div>
              </div>
            )}
          </div>

          {/* Main nav group */}
          <nav className="sidebar__nav" aria-label="Application navigation">
            <ul role="list">
              {config.nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/dashboard' || item.to === '/trainer' || item.to === '/admin'}
                    className={({ isActive }) =>
                      `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                    }
                    onClick={onClose}
                    aria-label={item.label}
                  >
                    <Icon name={item.icon} size={20} />
                    <span className="sidebar__link-label">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Footer nav group */}
          <nav className="sidebar__nav sidebar__nav--footer" aria-label="User navigation">
            <div className="sidebar__divider" />
            <ul role="list">
              {NAV_FOOTER_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                    }
                    onClick={onClose}
                    aria-label={item.label}
                  >
                    <Icon name={item.icon} size={20} />
                    <span className="sidebar__link-label">{item.label}</span>
                  </NavLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="sidebar__link sidebar__link--logout"
                  onClick={handleLogout}
                  aria-label="Sign Out / Logout"
                  title="Sign Out / Logout"
                >
                  <Icon name="logout" size={20} />
                  <span className="sidebar__link-label">Logout</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
