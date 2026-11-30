"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease },
  },
};

// Titles are based on each site's URL. Rename them to the real project names if needed.
const projects = [
  {
    title: "Beggars Corporation Fest",
    href: "https://fest.beggarscorporation.com/",
    image: "/experiences/exp-12.png",
  },
  {
    title: "Zheroes",
    href: "https://zheroes.org/",
    image: "/experiences/exp-11.png",
  },
  {
    title: "The Humanomics",
    href: "https://thehumanomics.com/",
    image: "/experiences/exp-10.png",
  },
  {
    title: "Vote4Employment",
    href: "https://vote4employment.com/",
    image: "/experiences/exp-9.png",
  },
  {
    title: "Restaurant Website",
    href: "https://resturant-website-lake-psi.vercel.app/",
    image: "/experiences/exp-8.png",
  },
  {
    title: "GullyBits",
    href: "https://gullybits.vercel.app/",
    image: "/experiences/exp-7.png",
  },
  {
    title: "CRM for Hospitals",
    href: "https://crm-for-hospitals.vercel.app/",
    image: "/experiences/exp-6.png",
  },
  {
    title: "Dentist Website",
    href: "https://dentist-xi-five.vercel.app/",
    image: "/experiences/exp-5.png",
  },
  {
    title: "Suryakantham",
    href: "https://suryakantham.io/",
    image: "/experiences/exp-4.png",
  },
  {
    title: "Youth4Employment",
    href: "https://youth4employment.com/",
    image: "/experiences/exp-3.png",
  },
  {
    title: "Begging Free Dehradun",
    href: "https://beggingfreedehradun.in/",
    image: "/experiences/exp-2.png",
  },
  {
    title: "Beggars Corporation",
    href: "https://beggarscorporation.com/",
    image: "/experiences/exp-1.png",
  },
];

export default function Mywork() {
  return (
    <section id="myworks" className="scroll-mt-24 px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
          className="text-center text-[clamp(2.5rem,5vw,6rem)] leading-none tracking-tight"
        >
          <span className="italic">My </span>
          <span className="text-gradient">Works</span>
        </motion.h2>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.li key={project.href} variants={card}>
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live site`}
                className="group block overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/15"
              >
                {/* Browser-style top bar */}
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-muted/40" />
                  <span className="ml-3 truncate font-mono text-xs text-muted">
                    {project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </span>
                </div>

                {/* Screenshot with hover overlay */}
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.title} website screenshot`}
                    width={1352}
                    height={596}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-bg/60 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <span className="rounded-full bg-fg px-5 py-2 text-sm font-medium text-bg shadow-lg">
                      View live site ↗
                    </span>
                  </div>
                </div>

                {/* Title row */}
                <div className="flex items-center justify-between gap-4 p-5">
                  <h3 className="font-display text-lg font-semibold text-fg md:text-xl">
                    {project.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
