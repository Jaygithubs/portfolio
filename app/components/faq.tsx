"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    question: "How involved do I need to be during the project?",
    answer:
      "You only need to share your content, preferences, and feedback at important stages. We handle the complete design, development, testing, and launch process.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "Most websites are completed within 2–6 weeks, depending on the number of pages, design direction, and required features.",
  },
  {
    question: "Do you provide support after the website is launched?",
    answer:
      "Yes. We offer post-launch maintenance, content updates, and technical support to ensure your website continues to perform well.",
  },
  {
    question: "Do you create responsive and eCommerce websites?",
    answer:
      "Absolutely. Every site we build is fully responsive, and we also develop complete eCommerce stores with payment integration and custom product layouts.",
  },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease }}
        className="text-center text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
      >
        Frequently Asked <span className="italic text-gradient">Questions</span>
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-16 space-y-4"
      >
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const buttonId = `faq-button-${index}`;
          const panelId = `faq-panel-${index}`;

          return (
            <motion.div
              key={faq.question}
              variants={item}
              className={`overflow-hidden rounded-2xl border bg-surface transition-all duration-500 ${
                isOpen
                  ? "border-accent/50 shadow-xl shadow-accent/10"
                  : "border-border hover:border-accent/30"
              }`}
            >
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left md:p-6"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-xs text-accent-2">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base font-semibold text-fg md:text-lg">
                      {faq.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-lg text-accent-2 transition-transform duration-500 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-6 text-base leading-relaxed text-muted md:px-6 md:text-lg">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
