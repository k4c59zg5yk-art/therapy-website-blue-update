import { Sprout, Brain, CloudRain, Users, User, UserRound, ShieldCheck, Stethoscope } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import SpecialtyColumn from '../components/SpecialtyColumn.jsx'
import AudienceCard from '../components/AudienceCard.jsx'
import DecorativeDivider from '../components/DecorativeDivider.jsx'
import specialtiesHero from '../assets/specialties-hero.jpg'
import './Specialties.css'

const SPECIALTIES = [
  {
    icon: Sprout,
    title: 'Trauma & PTSD',
    items: ['EMDR therapy', 'Childhood trauma', 'First responder trauma', 'Healthcare worker stress and burnout', 'Complex trauma'],
  },
  {
    icon: Brain,
    title: 'Anxiety',
    items: ['Cognitive Behavioral Therapy', 'Generalized anxiety', 'Panic attacks', 'Health anxiety', 'Social anxiety'],
  },
  {
    icon: CloudRain,
    title: 'Depression',
    items: [],
  },
  {
    icon: Users,
    title: 'Relationship Issues',
    items: ['Communication difficulties', 'Attachment concerns', 'Family conflict', 'Boundaries'],
  },
]

const AUDIENCES = [
  { icon: User, title: 'Teens', items: ['Anxiety', 'School stress', 'Identity development', 'Family conflict'] },
  { icon: UserRound, title: 'Adults', items: ['Trauma', 'Relationship concerns', 'Depression', 'Life transitions'] },
  { icon: ShieldCheck, title: 'First Responders', items: ['Critical incidents', 'Hypervigilance', 'Burnout', 'Sleep difficulties'] },
  { icon: Stethoscope, title: 'Healthcare Professionals', items: ['Compassion fatigue', 'Moral injury', 'Secondary trauma', 'Work-life balance'] },
]

export default function Specialties() {
  return (
    <>
      <PageHero
        eyebrow="Specialties & Who I Work With"
        heading={<>Compassionate<br />care for where<br />you are.</>}
        body="I work with a range of concerns and with people from all walks of life. You don't have to have it all figured out to start."
        image={specialtiesHero}
        imageAlt="A cozy armchair with a sage throw pillow beside a plant and side table."
        showDivider
        eucalyptus
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Specialties</h2>
          </div>
          <div className="specialties-grid">
            {SPECIALTIES.map((s) => (
              <SpecialtyColumn key={s.title} icon={s.icon} title={s.title} items={s.items} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <h2>Who I Work With</h2>
          </div>
          <div className="audience-grid">
            {AUDIENCES.map((a) => (
              <AudienceCard key={a.title} icon={a.icon} title={a.title} items={a.items} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight closing-band">
        <div className="container closing-band-inner">
          <DecorativeDivider />
          <p>
            Every person's story is unique, and so is the path to healing. Together, we'll
            work toward meaningful change and a life that feels more aligned with who you are.
          </p>
        </div>
      </section>
    </>
  )
}
