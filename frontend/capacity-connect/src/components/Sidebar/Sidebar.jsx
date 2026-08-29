import { NavLink } from 'react-router-dom';
import Icon from '../Icon/Icon';
import './Sidebar.css';

/**
 * NAV_ITEMS — sidebar navigation structure
 * Each item maps to a route and uses an icon from our Icon component.
 */
const NAV_ITEMS = [
  { label: 'Dashboard',    to: '/dashboard',   icon: 'dashboard'   },
  { label: 'Learning',     to: '/learning',    icon: 'learning'    },
  { label: 'Training',     to: '/training',    icon: 'training'    },
  { label: 'Competency',   to: '/competency',  icon: 'competency'  },
  { label: 'Knowledge Hub',to: '/knowledge',   icon: 'knowledge'   },
];

const NAV_FOOTER_ITEMS = [
  { label: 'Profile',  to: '/profile',  icon: 'profile'  },
  { label: 'Settings', to: '/settings', icon: 'settings' },
];

/**
 * Sidebar
 *
 * Props:
 *  - isOpen:   boolean — controls mobile drawer visibility
 *  - onClose:  function — called when overlay or close btn is clicked (mobile)
 */
function Sidebar({ isOpen, onClose }) {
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
        {/* Sidebar inner */}
        <div className="sidebar__inner">
          {/* Main nav group */}
          <nav className="sidebar__nav" aria-label="Application navigation">
            <ul role="list">
              {NAV_ITEMS.map((item) => (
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
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
