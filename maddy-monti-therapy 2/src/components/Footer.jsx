import { Phone, MapPin } from 'lucide-react'
import EucalyptusAccent from './EucalyptusAccent.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <EucalyptusAccent corner="top-left" size={140} opacity={0.55} />
      <EucalyptusAccent corner="bottom-right" size={160} opacity={0.55} />
      <div className="container footer-inner">
        <h2 className="visually-hidden">Contact information</h2>
        <div className="footer-contact-row">
          <a href="tel:+18603680078" className="footer-contact-item">
            <Phone size={18} aria-hidden="true" />
            <span>(860) 368 - 0078</span>
          </a>
          <div className="footer-contact-item">
            <MapPin size={18} aria-hidden="true" />
            <span>35 Cold Spring Rd, Unit 412, Rocky Hill, CT 06067</span>
          </div>
        </div>
        <p className="footer-copyright">
          © 2026 Maddy Monti Therapy, LLC. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
