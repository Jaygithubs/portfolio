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

const contacts = [
  {
    label: "Email me",
    value: "jaywebdeveloper@gmail.com",
    href: "mailto:jaywebdeveloper@gmail.com",
  },
  {
    label: "Call me",
    value: "+91 8953338875",
    href: "tel:+918953338875",
  },
];

export default function ContactUs() {
  return (
    <section
      id="contactus"
      className="relative scroll-mt-24 overflow-hidden px-5 py-28 md:px-10"
    >
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float-glow absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <motion.h2
          variants={fadeUp}
          className="text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
        >
          Contact <span className="italic text-gradient">Us</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg"
        >
          Have a project in mind? Send me a message or give me a call, and I&apos;ll
          get back to you soon.
        </motion.p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {contacts.map((contact) => (
            <motion.a
              key={contact.href}
              variants={fadeUp}
              href={contact.href}
              className="group rounded-3xl border border-border bg-surface p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/15 md:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-2">
                {contact.label}
              </span>
              <span className="mt-3 flex items-center justify-between gap-4">
                <span className="break-all font-display text-lg font-semibold text-fg sm:text-xl">
                  {contact.value}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                >
                  ↗
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
