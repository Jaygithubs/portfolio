"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { y: 40, opacity: 0, filter: "blur(8px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-20 pt-28"
    >
      {/* Background: floating glows and a faint grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float-glow absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent/30 blur-[120px]" />
        <div className="animate-float-glow absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent-2/20 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 space-y-6 text-center"
      >
        <motion.h1
          variants={item}
          className="font-display text-[clamp(2.75rem,7vw,7.5rem)] leading-[1.02] tracking-tight"
        >
          <span className="block">
            <span className="font-bold">Crafted</span>{" "}
            <span className="italic text-gradient">Websites</span>
          </span>
          <span className="block">
            <span className="italic">Lasting</span>{" "}
            <span className="font-bold">Impressions</span>
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto max-w-xl text-base text-muted sm:text-xl"
        >
          Premium websites crafted for bold brands.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="#contactus"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg shadow-lg shadow-white/10 transition-all duration-300 hover:scale-105 hover:shadow-white/20"
          >
            Get in touch
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="#myworks"
            className="inline-flex items-center rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium text-fg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent/50 hover:bg-surface-2"
          >
            See our work
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center"
      >
        <span className="h-12 w-px overflow-hidden bg-border">
          <span className="block h-4 w-full animate-[scrollCue_1.8s_ease-in-out_infinite] bg-gradient-to-b from-accent to-accent-2" />
        </span>
      </div>
    </section>
  );
}
