import { Link } from 'react-router-dom'
import { Brain, Users, UserCog, Flower2 } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import EucalyptusAccent from '../components/EucalyptusAccent.jsx'
import TherapyApproachCard from '../components/TherapyApproachCard.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import homeHero from '../assets/home-hero.jpg'
import aboutPortrait from '../assets/about-portrait.jpg'
import './Home.css'

const APPROACHES = [
  {
    icon: Brain,
    title: 'EMDR Therapy',
    description: 'Evidence-based therapy to process trauma and reduce distressing memories and symptoms.',
  },
  {
    icon: Users,
    title: 'Internal Family Systems (IFS)',
    description: 'A compassionate approach that helps you connect with and heal different parts of yourself.',
  },
  {
    icon: UserCog,
    title: 'Cognitive Behavioral Therapy (CBT)',
    description: 'Practical, goal-oriented therapy to identify and change unhelpful thought patterns and behaviors.',
  },
  {
    icon: Flower2,
    title: 'Mindfulness-Based Therapy',
    description: 'Cultivating present-moment awareness to reduce stress and build greater emotional balance.',
  },
]

const FAQ_PREVIEW = [
  {
    question: 'How do I know if therapy is right for me?',
    answer: "Many people seek therapy when they feel overwhelmed, stuck, anxious, depressed, disconnected, or impacted by past experiences. You don't need to be in crisis to benefit from therapy.",
  },
  {
    question: 'What happens in the first session?',
    answer: "The first session is an opportunity for us to get to know one another and begin building a foundation for our work together.",
  },
  {
    question: 'How long are sessions?',
    answer: 'Most therapy sessions are 53–60 minutes in length. Extended sessions may be available when clinically appropriate.',
  },
  {
    question: 'Do you offer telehealth?',
    answer: 'Yes. I offer secure telehealth sessions for clients located in states where I am licensed to practice.',
  },
]

export default function Home() {
  return (
    <>
      <PageHero
        variant="full"
        eyebrow="Therapy for anxiety, trauma & life transitions"
        heading={<>A safe space to heal,<br />grow, and reconnect<br />with yourself.</>}
        body="Compassionate, evidence-based therapy to help you find clarity, build resilience, and create a life that feels more like you."
        image={homeHero}
        imageAlt="A calm, sunlit therapy office with a cream armchair, potted plant, and warm wood furniture."
        cta={{ label: 'Contact', to: '/contact' }}
        eucalyptus
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>My Therapy Approaches</h2>
          </div>
          <div className="approaches-grid">
            {APPROACHES.map((a) => (
              <TherapyApproachCard
                key={a.title}
                icon={a.icon}
                title={a.title}
                description={a.description}
                to="/approaches-insurance"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt intro-section">
        <EucalyptusAccent corner="bottom-right" size={150} opacity={0.4} />
        <div className="container intro-grid">
          <div className="intro-photo">
            <img src={aboutPortrait} alt="Portrait of Maddy Monti" />
          </div>
          <div className="intro-text">
            <span className="eyebrow">Hi, I'm Maddy</span>
            <h2>I'm glad you're here.</h2>
            <p>
              I believe that healing happens in the context of safety, curiosity, and connection.
              My goal is to help clients understand the impact of their experiences, build
              confidence in their ability to cope, and move toward a life that feels more
              meaningful and authentic.
            </p>
            <Link to="/about" className="btn-link">More about me →</Link>
          </div>
          <div className="intro-quote">
            <span className="quote-mark" aria-hidden="true">&ldquo;</span>
            <p>
              Maddy creates such a safe, non-judgmental space. I've learned so much about
              myself and finally feel more in control of my life.
            </p>
            <p className="quote-who">— Client</p>
          </div>
        </div>
      </section>

      <section className="section faq-preview-section">
        <div className="container faq-preview-grid">
          <div>
            <h2>Frequently Asked Questions</h2>
            <Link to="/faqs" className="btn-link faq-preview-link">View all FAQs →</Link>
          </div>
          <FAQAccordion items={FAQ_PREVIEW} />
        </div>
      </section>
    </>
  )
}
