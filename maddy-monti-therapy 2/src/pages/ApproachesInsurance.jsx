import { Eye, HeartHandshake, Brain, Flower2 } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ApproachRow from '../components/ApproachRow.jsx'
import DecorativeDivider from '../components/DecorativeDivider.jsx'
import approachesHero from '../assets/approaches-hero.jpg'
import insuranceDetail from '../assets/insurance-detail.jpg'
import './ApproachesInsurance.css'

const APPROACHES = [
  {
    icon: Eye,
    title: 'EMDR Therapy',
    description: 'Eye Movement Desensitization and Reprocessing (EMDR) is an evidence-based therapy that helps process traumatic memories and reduce the distress associated with them.',
    learnMoreUrl: 'https://www.emdria.org/about-emdr-therapy/',
    learnMoreLabel: 'emdria.org',
  },
  {
    icon: HeartHandshake,
    title: 'Internal Family Systems (IFS)',
    description: 'IFS is a compassionate, parts-based approach that helps you connect with and heal the different parts of yourself to create greater balance and inner harmony.',
    learnMoreUrl: 'https://ifs-institute.com/',
    learnMoreLabel: 'ifs-institute.com',
  },
  {
    icon: Brain,
    title: 'Cognitive Behavioral Therapy (CBT)',
    description: 'CBT is a practical, goal-oriented approach that helps identify and change unhelpful thought patterns and behaviors to improve how you feel.',
    learnMoreUrl: 'https://www.apa.org/ptsd-guideline/patients-and-families/cognitive-behavioral',
    learnMoreLabel: 'apa.org',
  },
  {
    icon: Flower2,
    title: 'Mindfulness-Based Therapy',
    description: 'Mindfulness-based approaches cultivate present-moment awareness to reduce stress, improve emotional regulation, and support overall well-being.',
    learnMoreUrl: 'https://www.apa.org/topics/mindfulness/meditation',
    learnMoreLabel: 'apa.org',
  },
]

export default function ApproachesInsurance() {
  return (
    <>
      <PageHero
        eyebrow="Approaches & Insurance Information"
        heading={<>Evidence-based<br />approaches.<br />Personalized care.</>}
        body="I integrate proven, compassionate approaches to help you heal, build resilience, and create lasting change."
        image={approachesHero}
        imageAlt="A cozy reading chair with a folded throw blanket beside a bookshelf."
        showDivider
        eucalyptus
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>Therapy Approaches</h2>
          </div>
          <div className="approach-rows">
            {APPROACHES.map((a) => (
              <ApproachRow
                key={a.title}
                icon={a.icon}
                title={a.title}
                description={a.description}
                learnMoreUrl={a.learnMoreUrl}
                learnMoreLabel={a.learnMoreLabel}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container insurance-grid">
          <div className="insurance-text">
            <h2>Insurance</h2>
            <p>
              I am in-network with most major commercial insurance plans. At this time, I do
              not participate with all government-sponsored insurance programs. Please
              contact me to verify your coverage.
            </p>
            <DecorativeDivider />
          </div>
          <div className="insurance-image">
            <img src={insuranceDetail} alt="A styled shelf with a vase, bowl, and framed quote reading 'Support for your journey.'" />
          </div>
        </div>
      </section>
    </>
  )
}
