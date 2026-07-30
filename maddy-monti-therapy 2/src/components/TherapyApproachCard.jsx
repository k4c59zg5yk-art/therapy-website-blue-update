import { Link } from 'react-router-dom'
import './TherapyApproachCard.css'

export default function TherapyApproachCard({ icon: Icon, title, description, to }) {
  return (
    <div className="approach-card">
      <div className="approach-card-icon">
        <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to={to} className="btn btn-outline approach-card-btn">
        Learn More
      </Link>
    </div>
  )
}
