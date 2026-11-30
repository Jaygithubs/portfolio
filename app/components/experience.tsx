"use client";

import { motion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const bulletItem: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease },
  },
};

const points = [
  "Managed 4 company websites independently (corporate and eCommerce).",
  "Developed and customized WordPress themes and plugins.",
  "Integrated third party services and REST APIs using PHP and JavaScript.",
  "Worked with the company CRM (CodeIgniter) and handled data flow between systems.",
  "Built responsive, SEO friendly, and user centric web interfaces.",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 px-5 py-28 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
          className="border-b border-border pb-10 text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
        >
          Work<span className="italic text-gradient"> Experience</span>
        </motion.h2>

        <div className="relative mt-16 pl-10 md:pl-14">
          {/* Timeline line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease }}
            className="absolute bottom-0 left-3 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent md:left-5"
          />

          {/* Timeline entry */}
          <motion.article
            initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
            className="group relative"
          >
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className="absolute -left-10 top-8 flex h-6 w-6 items-center justify-center md:-left-14 md:h-10 md:w-10"
            >
              <span className="absolute h-full w-full animate-ping rounded-full bg-accent/40" />
              <span className="relative h-3 w-3 rounded-full bg-accent ring-4 ring-bg md:h-4 md:w-4" />
            </span>

            <div className="rounded-3xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 md:p-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-fg md:text-3xl">
                  Full Stack Web Developer
                </h3>
                <span className="inline-flex w-fit rounded-full border border-accent-2/40 bg-accent-2/10 px-4 py-1.5 text-sm text-accent-2">
                  Mar 2022 to June 2023
                </span>
              </div>

              <motion.ul
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-8 space-y-4"
              >
                {points.map((point) => (
                  <motion.li
                    key={point}
                    variants={bulletItem}
                    className="flex gap-4 text-base leading-relaxed text-muted md:text-lg"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                    />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
