import './AudienceCard.css'

export default function AudienceCard({ icon: Icon, title, items }) {
  return (
    <div className="audience-card">
      <div className="audience-card-icon">
        <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <ul className="audience-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
