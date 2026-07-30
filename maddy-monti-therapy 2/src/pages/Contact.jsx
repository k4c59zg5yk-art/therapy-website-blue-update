import { Phone, Mail, MapPin, Monitor } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ContactInfoItem from '../components/ContactInfoItem.jsx'
import DecorativeDivider from '../components/DecorativeDivider.jsx'
import contactHero from '../assets/contact-hero.jpg'
import './Contact.css'

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        heading={<>I'd love to<br />hear from you.</>}
        body="Whether you have questions, want to schedule a consultation, or are ready to begin, I'm here to help."
        image={contactHero}
        imageAlt="A cream armchair beside a small table with a mug and a plant near a sunny window."
        showDivider
        eucalyptus
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-form-col">
            <h2>Send a Message</h2>
            <p className="contact-form-intro">
              Please fill out the form below and I will get back to you as soon as possible,
              usually within 1–2 business days.
            </p>
            <ContactForm />
          </div>

          <div className="contact-info-col">
            <h2>Other Ways to Connect</h2>
            <div className="contact-info-list">
              <ContactInfoItem icon={Phone} title="Phone" href="tel:+18603680078">
                <span className="contact-info-value">(860) 368-0078</span>
                <br />
                Please leave a voicemail and I will return your call as soon as possible.
              </ContactInfoItem>
              <ContactInfoItem icon={Mail} title="Email" href="mailto:hello@maddymontitherapy.com">
                <span className="contact-info-value">hello@maddymontitherapy.com</span>
                <br />
                I respond to emails within 1–2 business days.
              </ContactInfoItem>
              <ContactInfoItem
                icon={MapPin}
                title="Office Location"
                href="https://maps.google.com/?q=35+Cold+Spring+Rd+Unit+412+Rocky+Hill+CT+06067"
              >
                <span className="contact-info-value">35 Cold Spring Rd, Unit 412<br />Rocky Hill, CT 06067</span>
                <br />
                Conveniently located with free parking and a comfortable, private setting.
              </ContactInfoItem>
              <ContactInfoItem icon={Monitor} title="Telehealth Availability">
                Telehealth sessions are available for clients located in Connecticut and
                other states where I am licensed. Attend sessions from the comfort and
                privacy of your own space.
              </ContactInfoItem>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight closing-strip">
        <div className="container closing-strip-inner">
          <div className="closing-strip-item">
            <DecorativeDivider />
            <p>
              Taking the first step can feel like the hardest part. Reaching out is a brave
              and meaningful step toward healing, and I'm honored to walk alongside you.
            </p>
          </div>
          <p className="closing-strip-accent">You don't have to do this alone.</p>
        </div>
      </section>
    </>
  )
}
