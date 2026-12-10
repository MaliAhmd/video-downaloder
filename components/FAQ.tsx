"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: readonly FAQItem[];
  title?: string;
  description?: string;
}

export function FAQ({
  items,
  title = "Frequently Asked Questions",
  description = "Useful answers about supported links, available options, and downloads.",
}: FAQProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-line bg-well py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="FAQ" title={title} description={description} />
        </Reveal>

        <Reveal className="border-t border-line">
          {items.map((item, index) => {
            const open = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <div key={item.question} className="border-b border-line">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left"
                  >
                    <span
                      className={`text-[17px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                        open ? "text-gold" : "text-paper group-hover:text-gold"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-out-expo ${
                        open
                          ? "rotate-45 border-gold bg-gold text-ink"
                          : "border-line text-mute group-hover:border-line-strong group-hover:text-paper"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>

                <div id={panelId} role="region" aria-labelledby={buttonId} data-open={open} className="acc-panel">
                  <div>
                    <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-7 text-mute">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
