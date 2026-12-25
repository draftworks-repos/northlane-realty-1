import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/properties';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="mx-auto w-full max-w-3xl divide-y divide-[#DCE7F2] rounded-[16px] bg-white px-6 sm:px-8 shadow-soft">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5 sm:py-6">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 text-left text-[17px] font-medium text-[#12233D] transition-colors hover:text-[#1F5A96] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5A96] rounded"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF4F9] text-[#1F5A96] transition-transform duration-300 ${
                    isOpen ? 'rotate-45 bg-[#1F5A96] text-white' : ''
                  }`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-hidden={!isOpen}
              data-open={isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="pt-3 pr-10 text-[15px] leading-relaxed text-[#465A75]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
