import Icon from '../Icon/Icon';
import './RoleSelector.css';

/**
 * RoleSelector — Visual role picker for the login form.
 *
 * Props:
 *  - roles:    Array<{ id, label, description, icon }>
 *  - selected: string — currently selected role id
 *  - onChange: (roleId: string) => void
 *
 * NOTE: This is a frontend UX element only.
 * The backend will validate and assign the actual role after authentication.
 */
function RoleSelector({ roles, selected, onChange }) {
  return (
    <div className="role-selector" role="radiogroup" aria-label="Select your role">
      {roles.map((role) => {
        const isActive = selected === role.id;
        return (
          <label
            key={role.id}
            className={`role-card ${isActive ? 'role-card--active' : ''}`}
          >
            <input
              type="radio"
              name="login-role"
              value={role.id}
              checked={isActive}
              onChange={() => onChange(role.id)}
              className="role-card__radio"
              aria-label={`Sign in as ${role.label}`}
            />
            <span className="role-card__icon" aria-hidden="true">
              <Icon name={role.icon} size={20} />
            </span>
            <span className="role-card__body">
              <span className="role-card__label">{role.label}</span>
              <span className="role-card__desc">{role.description}</span>
            </span>
            {isActive && (
              <span className="role-card__check" aria-hidden="true">
                <Icon name="check" size={13} />
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}

export default RoleSelector;
