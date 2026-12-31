import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FaqItem } from '../data/siteData';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-violet-600"
            >
              <span className="font-display text-base font-semibold text-plum-900 sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-ink-subtle transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-violet-600' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="fluid-enter pb-6 pr-8 text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
