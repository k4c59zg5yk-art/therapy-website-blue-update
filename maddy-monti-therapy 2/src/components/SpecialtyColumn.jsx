import './SpecialtyColumn.css'

export default function SpecialtyColumn({ icon: Icon, title, items }) {
  return (
    <div className="specialty-column">
      <div className="specialty-column-icon">
        <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      {items && items.length > 0 && (
        <ul className="specialty-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
