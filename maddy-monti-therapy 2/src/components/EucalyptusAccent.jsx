import './EucalyptusAccent.css'

const CORNER_TRANSFORMS = {
  'top-left': '',
  'top-right': 'scale(-1,1)',
  'bottom-left': 'scale(1,-1)',
  'bottom-right': 'scale(-1,-1)',
}

const CORNER_POSITION_CLASS = {
  'top-left': 'corner-top-left',
  'top-right': 'corner-top-right',
  'bottom-left': 'corner-bottom-left',
  'bottom-right': 'corner-bottom-right',
}

/**
 * A decorative eucalyptus branch used as a strategic accent in page corners,
 * hero sections, and the footer. Purely presentational (aria-hidden).
 */
export default function EucalyptusAccent({
  corner = 'top-left',
  size = 160,
  opacity = 0.9,
  className = '',
}) {
  return (
    <div
      className={`eucalyptus-accent ${CORNER_POSITION_CLASS[corner]} ${className}`}
      style={{ width: size, height: size, opacity }}
      role="presentation"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        transform={CORNER_TRANSFORMS[corner]}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6,10 C50,26 78,50 96,84 C112,114 126,140 160,158"
          fill="none"
          stroke="#7C9473"
          strokeWidth="1.4"
          opacity="0.75"
        />
        {[
          [18, 16, 15, -18],
          [34, 26, 18, 12],
          [50, 40, 16, -24],
          [64, 54, 20, 18],
          [80, 68, 17, -20],
          [96, 84, 22, 14],
          [112, 100, 18, -16],
          [128, 116, 20, 20],
          [144, 132, 17, -14],
          [158, 148, 19, 10],
        ].map(([x, y, r, rot], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={r}
            ry={r * 0.72}
            fill={i % 2 === 0 ? '#93A889' : '#6E8563'}
            opacity={0.7 + (i % 3) * 0.1}
            transform={`rotate(${rot} ${x} ${y})`}
          />
        ))}
      </svg>
    </div>
  )
}
