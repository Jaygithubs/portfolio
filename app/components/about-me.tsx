"use client";

import { motion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};

const stats = [
  { value: "1.5+", label: "Years of professional experience" },
  { value: "4", label: "Company websites managed solo" },
  { value: "BCA", label: "Currently pursuing" },
];

const skills = [
  "JavaScript",
  "React.js",
  "Node.js",
  "PHP",
  "WordPress",
  "Custom plugins & themes",
  "API integration",
  "Responsive UI",
  "eCommerce",
];

export default function AboutMe() {
  return (
    <section id="aboutme" className="scroll-mt-24 px-5 py-28 md:px-10">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-6xl"
      >
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="border-b border-border pb-10 text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
        >
          About<span className="italic text-gradient"> Me</span>
        </motion.h2>

        {/* Bio + education */}
        <div className="mt-12 grid gap-10 md:grid-cols-5 md:gap-14">
          <div className="space-y-6 md:col-span-3">
            <motion.p
              variants={fadeUp}
              className="font-sans text-lg leading-relaxed text-fg sm:text-xl"
            >
              Passionate Full Stack Web Developer with 1.5 years of professional
              experience. Worked as the sole developer managing 4 company
              websites. Skilled in JavaScript, React.js, Node.js, PHP, WordPress,
              and custom plugin/theme development.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="font-sans text-base leading-relaxed text-muted sm:text-lg"
            >
              Experienced in API integration, responsive UI, and eCommerce
              projects. Currently pursuing BCA while building modern web
              applications and enhancing full stack expertise.
            </motion.p>

            <motion.ul variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg"
                >
                  {skill}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            variants={fadeUp}
            className="relative h-fit overflow-hidden rounded-2xl border border-border bg-surface p-6 md:col-span-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-2/20 blur-3xl"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-2">
              Education
            </p>
            <h3 className="mt-3 text-lg font-semibold text-fg">
              Bachelor of Computer Application (BCA)
            </h3>
            <p className="mt-1 text-sm text-muted">
              Mahatma Gandhi Kashi Vidyapith University
            </p>
            <p className="mt-4 inline-block rounded-full bg-surface-2 px-3 py-1 text-xs text-muted">
              Sep 2023 – Oct 2025 (Expected)
            </p>
          </motion.div>
        </div>

        {/* Stats row: full width, number above label */}
        <div className="mt-10 grid grid-cols-3 gap-3 md:gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 md:p-6"
            >
              <div className="font-display text-3xl font-bold text-gradient md:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs leading-snug text-muted md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
