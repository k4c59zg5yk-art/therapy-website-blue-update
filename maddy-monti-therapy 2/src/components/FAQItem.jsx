import { useState, useId } from 'react'
import { Plus, Minus } from 'lucide-react'
import './FAQItem.css'

export default function FAQItem({ number, question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const reactId = useId()
  const panelId = `faq-panel-${reactId}`
  const buttonId = `faq-button-${reactId}`

  return (
    <div className={'faq-item' + (open ? ' open' : '')}>
      <h3 className="faq-item-heading">
        <button
          id={buttonId}
          className="faq-item-trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          {number && <span className="faq-number" aria-hidden="true">{number}</span>}
          <span className="faq-question">{question}</span>
          <span className="faq-icon" aria-hidden="true">
            {open ? <Minus size={18} /> : <Plus size={18} />}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="faq-item-panel"
        style={{ maxHeight: open ? '640px' : '0px' }}
      >
        <div className="faq-item-answer">
          {Array.isArray(answer)
            ? answer.map((para, i) => <p key={i}>{para}</p>)
            : <p>{answer}</p>}
        </div>
      </div>
    </div>
  )
}
