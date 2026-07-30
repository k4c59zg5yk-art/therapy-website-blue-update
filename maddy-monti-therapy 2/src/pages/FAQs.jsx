import PageHero from '../components/PageHero.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import faqsHero from '../assets/faqs-hero.jpg'
import './FAQs.css'

const FAQS = [
  {
    question: 'How do I know if therapy is right for me?',
    answer: "Many people seek therapy when they feel overwhelmed, stuck, anxious, depressed, disconnected, or impacted by past experiences. You don't need to be in crisis to benefit from therapy. Therapy can provide a supportive space to better understand yourself, develop effective coping strategies, improve relationships, process difficult experiences, and work toward meaningful change. If you're wondering whether therapy might help, I invite you to schedule a consultation so we can discuss your needs and determine whether we're a good fit.",
  },
  {
    question: 'What happens in the first session?',
    answer: "The first session is an opportunity for us to get to know one another and begin building a foundation for our work together. We'll discuss what brings you to therapy, your current concerns, relevant personal history, and what you hope to achieve through treatment. I'll also answer any questions you may have about the therapy process and collaborate with you to develop initial goals. There is no pressure to share everything at once—we will move at a pace that feels comfortable and safe.",
  },
  {
    question: 'How long are sessions?',
    answer: 'Most therapy sessions are 53–60 minutes in length. Extended sessions may be available when clinically appropriate, particularly for EMDR therapy or intensive trauma work. We can discuss session length and treatment options based on your individual needs and goals.',
  },
  {
    question: 'Do you offer telehealth?',
    answer: 'Yes. I offer secure telehealth sessions for clients located in states where I am licensed to practice. Telehealth can provide a convenient and effective way to engage in therapy from the comfort of your own space. EMDR and other trauma-focused therapies can often be adapted successfully for telehealth when appropriate.',
  },
  {
    question: 'Do you accept insurance?',
    answer: 'I currently accept the following insurance plans: [List Plans]. Please contact me to verify your coverage and benefits.',
  },
  {
    question: 'How often do clients attend therapy?',
    answer: 'Most clients begin with weekly sessions to establish momentum and build a strong therapeutic foundation. As progress is made, some clients choose to transition to biweekly or maintenance sessions. The frequency of therapy is individualized and will be determined collaboratively based on your goals, symptoms, and treatment needs.',
  },
  {
    question: 'What is EMDR?',
    answer: [
      'Eye Movement Desensitization and Reprocessing (EMDR) is an evidence-based therapy that helps individuals process and heal from distressing experiences and traumatic memories. Rather than simply talking about past events, EMDR helps the brain reprocess experiences that may be contributing to current symptoms such as anxiety, depression, emotional reactivity, negative self-beliefs, or PTSD.',
      'EMDR incorporates bilateral stimulation, such as eye movements or tapping, while focusing on targeted memories, thoughts, emotions, and body sensations. Many clients find that EMDR helps reduce emotional distress, increase resilience, and create lasting change.',
    ],
  },
  {
    question: 'How do I get started?',
    answer: [
      'Getting started is simple. You can contact me by phone, email, or through the contact form on this website. We will schedule a brief consultation to discuss your concerns, answer questions, and determine whether my services are a good fit for your needs. If we decide to move forward, we will schedule an intake appointment and begin developing a treatment plan tailored to your goals.',
      "Taking the first step toward therapy can feel daunting, but you don't have to navigate it alone. I look forward to hearing from you.",
    ],
  },
  {
    question: 'Do I have to talk about my trauma in detail?',
    answer: 'Many prospective clients are relieved to hear that trauma therapy, including EMDR and IFS, does not require them to share every detail of painful experiences before healing can begin.',
  },
]

export default function FAQs() {
  return (
    <>
      <PageHero
        eyebrow="Frequently Asked Questions"
        heading={<>Frequently<br />Asked Questions</>}
        body="Choosing a therapist is an important decision. Here are answers to some common questions about therapy and my practice."
        image={faqsHero}
        imageAlt="A sunlit armchair beside a wooden side table with a lamp."
        showDivider
        eucalyptus
      />

      <section className="section faqs-section">
        <div className="container faqs-container">
          <FAQAccordion items={FAQS} numbered />
        </div>
      </section>
    </>
  )
}
