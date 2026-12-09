"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServiceFaq } from "@/lib/business-data";

export function FaqAccordion({ items }: { items: readonly ServiceFaq[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E3E7E4] border-y border-[#E3E7E4]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#202827] transition-colors hover:text-[#183D46] sm:text-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#285965] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 text-sm font-normal leading-[1.65] text-[#777F7D] sm:text-base"
            >
              <p className="max-w-2xl">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
