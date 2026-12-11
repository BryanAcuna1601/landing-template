import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "../../data/siteConfig";
import Container from "../Container/Container";
import Reveal from "../Reveal/Reveal";
import SectionHeading from "../SectionHeading/SectionHeading";

function FAQ() {
  const { title, subtitle, items } = siteConfig.faq;
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-[70px] bg-gray-50 py-20">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />

        <Reveal>
          <div className="mx-auto max-w-3xl space-y-3">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-btn-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-gray-200 bg-white"
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium text-gray-900"
                  >
                    {item.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <section
                    id={panelId}
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-4 text-gray-600">{item.answer}</p>
                    </div>
                  </section>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default FAQ;