import './DecorativeDivider.css'

export default function DecorativeDivider({ align = 'left' }) {
  return (
    <div className={`decorative-divider align-${align}`} role="presentation" aria-hidden="true">
      <span className="divider-line" />
      <svg width="56" height="18" viewBox="0 0 56 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M2,14 C10,6 14,14 20,8 C26,2 30,14 36,8 C42,2 46,14 54,6"
          stroke="#7C9473"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse cx="10" cy="10" rx="3.2" ry="2.3" fill="#93A889" opacity="0.85" transform="rotate(-15 10 10)" />
        <ellipse cx="24" cy="6" rx="3.6" ry="2.6" fill="#6E8563" opacity="0.9" transform="rotate(10 24 6)" />
        <ellipse cx="38" cy="9" rx="3.2" ry="2.3" fill="#93A889" opacity="0.85" transform="rotate(-12 38 9)" />
        <ellipse cx="49" cy="9" rx="2.6" ry="1.9" fill="#6E8563" opacity="0.8" transform="rotate(14 49 9)" />
      </svg>
      <span className="divider-line" />
    </div>
  )
}
