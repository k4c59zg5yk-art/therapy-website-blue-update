import { Shield, Sprout, HeartHandshake, UserCheck, Sparkles } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import aboutHero from '../assets/about-hero.jpg'
import aboutPortrait from '../assets/about-portrait.jpg'
import './About.css'

const VALUES = [
  { icon: Shield, title: 'Safety', description: 'A secure space where you can be your true self without judgment.' },
  { icon: Sprout, title: 'Curiosity', description: 'Exploring your experiences with openness and compassion.' },
  { icon: HeartHandshake, title: 'Connection', description: 'Building a trusting relationship that supports healing and growth.' },
  { icon: UserCheck, title: 'Empowerment', description: 'Strengthening your capacity to cope, choose, and thrive.' },
  { icon: Sparkles, title: 'Authenticity', description: 'Moving toward a life that feels aligned and meaningful to you.' },
]

const BIO_PARAGRAPHS = [
  "I believe that healing happens in the context of safety, curiosity, and connection. My goal is to help clients understand the impact of their experiences, build confidence in their ability to cope, and move toward a life that feels more meaningful and authentic.",
  "I am a trauma-certified psychotherapist with over a decade of clinical experience helping teens and adults navigate life's challenges and heal from difficult experiences. I specialize in working with individuals struggling with PTSD, childhood trauma, anxiety, depression, and relationship stress, as well as first responders and healthcare professionals who face unique occupational demands and stressors.",
  "I believe that symptoms often develop as adaptive responses to overwhelming experiences, and that meaningful healing occurs when we can safely process those experiences while building greater self-understanding and resilience. My approach is compassionate, collaborative, and grounded in evidence-based practices tailored to each client's individual needs and goals.",
  "My clinical work integrates Eye Movement Desensitization and Reprocessing (EMDR), Cognitive Behavioral Therapy (CBT), Mindfulness-Based interventions, and Internal Family Systems (IFS). These approaches can help clients process traumatic experiences, reduce emotional distress, develop healthier coping strategies, and foster a stronger connection to themselves and others.",
  "Clients often describe me as warm, practical, and collaborative, balancing evidence-based treatment with a deep respect for each person's pace and readiness. Whether you are struggling with the impact of past trauma, navigating a difficult life transition, experiencing anxiety or depression, or seeking greater clarity and connection in your relationships, I strive to create a safe, supportive space where healing and growth can occur.",
  "Seeking support is a courageous step. I would be honored to accompany you on your journey toward healing, resilience, and lasting change.",
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Maddy"
        heading={<>I'm glad<br />you're here.</>}
        body="Therapy is a collaborative process. My role is to walk alongside you with empathy, evidence-based care, and unwavering support."
        image={aboutHero}
        imageAlt="A warm, plant-filled therapy office nook with a cream armchair."
        showDivider
        eucalyptus
      />

      <section className="section">
        <div className="container about-bio-grid">
          <div className="about-portrait">
            <img src={aboutPortrait} alt="Portrait of Maddy Monti" />
          </div>
          <div className="about-bio-text">
            {BIO_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <h2>At the heart of my work</h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card" key={v.title}>
                <div className="value-card-icon">
                  <v.icon size={26} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
