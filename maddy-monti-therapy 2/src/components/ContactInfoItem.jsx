import './ContactInfoItem.css'

export default function ContactInfoItem({ icon: Icon, title, children, href }) {
  const content = (
    <>
      <div className="contact-info-icon">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div>
        <h3>{title}</h3>
        <div className="contact-info-body">{children}</div>
      </div>
    </>
  )

  if (href) {
    return (
      <a className="contact-info-item contact-info-item--link" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    )
  }

  return <div className="contact-info-item">{content}</div>
}
