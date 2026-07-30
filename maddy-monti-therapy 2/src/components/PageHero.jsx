import { Link } from 'react-router-dom'
import DecorativeDivider from './DecorativeDivider.jsx'
import EucalyptusAccent from './EucalyptusAccent.jsx'
import './PageHero.css'

export default function PageHero({
  eyebrow,
  heading,
  body,
  image,
  imageAlt,
  cta,
  showDivider = false,
  variant = 'default',
  eucalyptus = false,
}) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      {eucalyptus && (
        <EucalyptusAccent corner="top-left" size={190} className="page-hero-eucalyptus" />
      )}
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{heading}</h1>
          {body && <p className="page-hero-body">{body}</p>}
          {showDivider && <DecorativeDivider />}
          {cta && (
            <Link to={cta.to} className="btn btn-primary page-hero-cta">
              {cta.label}
            </Link>
          )}
        </div>
        {image && (
          <div className="page-hero-image">
            <img src={image} alt={imageAlt || ''} />
          </div>
        )}
      </div>
    </section>
  )
}
