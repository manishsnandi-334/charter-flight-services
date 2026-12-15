import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!items || items.length === 0) return null;

  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.q} className={`faq__item ${isOpen ? "is-open" : ""}`}>
            <button
              className="faq__question"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              {isOpen ? <FiMinus /> : <FiPlus />}
            </button>
            {isOpen && <p className="faq__answer">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}