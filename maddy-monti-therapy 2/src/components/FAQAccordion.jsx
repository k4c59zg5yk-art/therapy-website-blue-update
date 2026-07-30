import FAQItem from './FAQItem.jsx'
import './FAQAccordion.css'

export default function FAQAccordion({ items, numbered = false, defaultOpenFirst = false }) {
  return (
    <div className="faq-accordion">
      {items.map((item, i) => (
        <FAQItem
          key={item.question}
          number={numbered ? String(i + 1).padStart(2, '0') : null}
          question={item.question}
          answer={item.answer}
          defaultOpen={defaultOpenFirst && i === 0}
        />
      ))}
    </div>
  )
}
