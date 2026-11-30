"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

export default function Showoff() {
  return (
    <section
      id="showoff"
      className="relative flex min-h-screen scroll-mt-24 items-center justify-center overflow-hidden px-5 py-28"
    >
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float-glow absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[140px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative z-10 space-y-4 text-center"
      >
        <motion.h2
          variants={line}
          className="font-display text-[clamp(2.75rem,7vw,7rem)] font-bold leading-[1.02] tracking-tight"
        >
          Create Bold.
        </motion.h2>

        <motion.h2
          variants={line}
          className="font-display text-[clamp(2.75rem,7vw,7rem)] font-bold leading-[1.02] tracking-tight"
        >
          <span className="text-gradient">Deliver Better.</span>
        </motion.h2>

        <motion.div
          variants={line}
          className="flex flex-col items-center justify-center gap-3 pt-8 sm:flex-row sm:gap-5"
        >
          <Link
            href="#myworks"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg shadow-lg shadow-white/10 transition-all duration-300 hover:scale-105 hover:shadow-white/20"
          >
            See our work
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="#contactus"
            className="inline-flex items-center rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium text-fg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent/50 hover:bg-surface-2"
          >
            Get in touch
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
