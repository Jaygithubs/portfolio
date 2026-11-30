"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/jay.websitedeveloper/",
    icon: (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
      />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jay-sharma-647687272/",
    icon: (
      <>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z"
        />
        <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
      </>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/Jaygithubs",
    icon: (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z"
      />
    ),
  },
];

const serviceLinks = [
  { label: "Crafted Websites", href: "#services" },
  { label: "Website Redesign", href: "#services" },
  { label: "eCommerce Design", href: "#services" },
  { label: "CMS & Dynamic Sites", href: "#services" },
];

const importantLinks = [
  { label: "My work", href: "#myworks" },
  { label: "About me", href: "#aboutme" },
  { label: "My Experience", href: "#experience" },
  { label: "FAQ's", href: "#faq" },
];

const contactLinks = [
  { label: "Email: jaywebdeveloper@gmail.com", href: "mailto:jaywebdeveloper@gmail.com" },
  { label: "Phone: +91 8953338875", href: "tel:+918953338875" },
];

const columnTitle = "mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-2";
const columnLink =
  "block rounded-lg py-1.5 text-muted transition-all duration-300 hover:translate-x-1 hover:text-fg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-bg"
    >
      {/* Background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-3 md:gap-10 md:px-10"
      >
        {/* Column 1: Social + Services */}
        <motion.div variants={fadeUp} className="space-y-10">
          <div className="space-y-3">
            {socials.slice(0, 1).map((social) => (
              <SocialCard key={social.name} {...social} />
            ))}
          </div>

          <div>
            <h3 className={columnTitle}>Services</h3>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={columnLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Column 2: LinkedIn + Important Links */}
        <motion.div variants={fadeUp} className="space-y-10">
          <div className="space-y-3">
            {socials.slice(1, 2).map((social) => (
              <SocialCard key={social.name} {...social} />
            ))}
          </div>

          <div>
            <h3 className={columnTitle}>Important Links</h3>
            <ul>
              {importantLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={columnLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Column 3: GitHub + Contact */}
        <motion.div variants={fadeUp} className="space-y-10">
          <div className="space-y-3">
            {socials.slice(2, 3).map((social) => (
              <SocialCard key={social.name} {...social} />
            ))}
          </div>

          <div>
            <h3 className={columnTitle}>Contact</h3>
            <ul>
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${columnLink} break-all`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted md:flex-row md:px-10">
          <p>© {currentYear}. All rights reserved.</p>
          <Link
            href="#home"
            className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-fg"
          >
            Back to top
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}

function SocialCard({
  name,
  href,
  icon,
}: {
  name: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-fg ring-1 ring-border">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            width="20"
            height="20"
            aria-hidden="true"
          >
            {icon}
          </svg>
        </span>
        <span className="font-display text-lg font-semibold text-fg">{name}</span>
      </span>
      <span
        aria-hidden="true"
        className="text-xl text-accent-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      >
        ↗
      </span>
    </a>
  );
}
