import { ExternalLink } from 'lucide-react'
import './ApproachRow.css'

export default function ApproachRow({ icon: Icon, title, description, learnMoreUrl, learnMoreLabel }) {
  return (
    <div className="approach-row">
      <div className="approach-row-icon">
        <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="approach-row-text">
        <h3>{title}</h3>
        <p>{description}</p>
        {learnMoreUrl && (
          <a
            href={learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="approach-row-external"
          >
            Learn more at {learnMoreLabel}
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </div>
      <a
        href={learnMoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline approach-row-btn"
      >
        Learn More
      </a>
    </div>
  )
}
