import { useState } from "react";

function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            key={item.question}
            data-reveal="up"
            style={{ "--reveal-delay": `${index * 70}ms` }}
            className="border border-[#2C2C2C]/10 bg-[#FCFAF6]"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="text-xl font-semibold text-[#2C2C2C]">
                [{String(index + 1).padStart(2, "0")}] {item.question}
              </span>
              <span
                className={[
                  "faq-icon inline-flex h-11 w-11 flex-none items-center justify-center border border-[#2C2C2C]/10 bg-white text-xl font-semibold text-[#B68A5A]",
                  isOpen ? "faq-icon-open" : "",
                ].join(" ")}
              >
                +
              </span>
            </button>
            <div className={["faq-panel", isOpen ? "faq-panel-open" : ""].join(" ")}>
              <div>
                <p className="mx-5 mt-1 max-w-3xl border-t border-[#2C2C2C]/8 pb-5 pt-5 text-sm leading-7 text-[#2C2C2C]/72">
                  {item.answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default FAQAccordion;
