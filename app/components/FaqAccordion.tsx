'use client';

import { useState } from 'react';
import type { FaqItem } from '../data/coachingContent';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-trigger-${idx}`;

        return (
          <div
            key={item.question}
            className="faq-card"
            data-open={isOpen ? 'true' : 'false'}
          >
            <button
              id={buttonId}
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
            >
              <span className="faq-question">{item.question}</span>
              <span className="faq-toggle" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-panel"
              hidden={!isOpen}
            >
              <p className="faq-answer">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
