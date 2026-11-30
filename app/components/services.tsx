"use client";

import { motion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

const services = [
  {
    title: "Crafted website",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
      </>
    ),
  },
  {
    title: "Website Redesign",
    icon: <path d="M15.232 5.232l3.536 3.536M9 13l3 3L19 9l-3-3-7 7v3h3z" />,
  },
  {
    title: "eCommerce Website Design",
    icon: (
      <>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
      </>
    ),
  },
  {
    title: "CMS & Dynamic Websites",
    icon: (
      <>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    ),
  },
  {
    title: "Landing Pages & Microsites",
    icon: <path d="M2 12l19-7-7 19-3-7-7-3z" />,
  },
  {
    title: "Consistent Identity",
    icon: (
      <path d="M9 19h6v-2a2 2 0 012-2h2v-4h-2a2 2 0 01-2-2v-2H9v2a2 2 0 01-2 2H5v4h2a2 2 0 012 2v2z" />
    ),
  },
  {
    title: "Motion & Interaction Design",
    icon: <path d="M13 2L3 14h7l-1 8 10-12h-6l1-8z" />,
  },
  {
    title: "UX Centric Strategy",
    icon: (
      <>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </>
    ),
  },
  {
    title: "Performance Optimization",
    icon: <path d="M9 21l-2-2 5-5-3-3 5-5 5 5-3 3 5 5-2 2-4-4-3 3z" />,
  },
  {
    title: "Maintenance & Ongoing Support",
    icon: (
      <path d="M14.7 6.3a6.7 6.7 0 018.3 8.3l-4.3-4.3a3 3 0 01-4.2 0l-5.5 5.5a3 3 0 010-4.2l4.3-4.3zM3 17.25V21h3.75l11-11-3.75-3.75L3 17.25z" />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
          className="text-center text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
        >
          <span className="text-gradient">Services</span>
        </motion.h2>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {services.map((service, index) => (
            <motion.li key={service.title} variants={card} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/15">
                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent-2/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <span className="absolute right-5 top-5 font-mono text-xs text-muted/60">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent-2 ring-1 ring-border transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    width="26"
                    height="26"
                    aria-hidden="true"
                  >
                    {service.icon}
                  </svg>
                </div>

                <h3 className="relative mt-6 text-base font-medium leading-snug text-fg sm:text-lg">
                  {service.title}
                </h3>

                <div className="relative mt-auto pt-6">
                  <span className="block h-px w-8 bg-gradient-to-r from-accent to-accent-2 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
