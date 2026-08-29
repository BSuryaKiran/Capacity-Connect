import './Avatar.css';

/**
 * Avatar
 *
 * Props:
 *  - src:     string — image URL
 *  - name:    string — used for initials fallback and alt text
 *  - size:    'xs' | 'sm' | 'md' | 'lg' | 'xl'  (default: 'md')
 *  - status:  'online' | 'offline' | 'away' | null  (default: null)
 *  - shape:   'circle' | 'square'  (default: 'circle')
 *  - className
 */
function Avatar({
  src,
  name = '',
  size = 'md',
  status = null,
  shape = 'circle',
  className = '',
  ...rest
}) {
  // Derive initials from name (up to 2 chars)
  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join('');

  // Deterministic background from name for consistent coloring
  const colorIndex = name
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % AVATAR_COLORS.length;

  const classes = [
    'avatar',
    `avatar--${size}`,
    `avatar--${shape}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {src ? (
        <img
          src={src}
          alt={name || 'User avatar'}
          className="avatar__img"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <span
          className="avatar__initials"
          style={{ backgroundColor: AVATAR_COLORS[colorIndex] }}
          aria-label={name || 'Avatar'}
        >
          {initials || '?'}
        </span>
      )}
      {status && (
        <span
          className={`avatar__status avatar__status--${status}`}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}

// Muted, professional palette for initials backgrounds
const AVATAR_COLORS = [
  '#3B82F6', // blue
  '#8B5CF6', // violet
  '#06B6D4', // cyan
  '#10B981', // emerald
  '#F59E0B', // amber
  '#EF4444', // red
  '#EC4899', // pink
  '#14B8A6', // teal
];

export default Avatar;
