"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const services = [
  {
    title: "Business mentorship & coaching",
    icon: (
      <path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    ),
    extra: <path d="M14 3v5h5M8 13h8M8 17h5" />,
  },
  {
    title: "Entrepreneurship development programmes",
    icon: <path d="M12 3 2 8l10 5 10-5-10-5Z" />,
    extra: <path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />,
  },
  {
    title: "Skills development & training",
    icon: <circle cx="12" cy="8" r="3.2" />,
    extra: <path d="M5 20c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5" />,
  },
  {
    title: "Internship & workplace learning programme management",
    icon: <rect x="3" y="7" width="18" height="13" rx="1.5" />,
    extra: <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />,
  },
  {
    title: "Work-integrated learning (WIL) coordination",
    icon: <path d="M4 21V9l8-5 8 5v12" />,
    extra: <path d="M9 21v-6h6v6" />,
  },
  {
    title: "Graduate employability & career readiness support",
    icon: <path d="M12 21c4-3.2 7-6.4 7-10a7 7 0 1 0-14 0c0 3.6 3 6.8 7 10Z" />,
    extra: <circle cx="12" cy="11" r="2.4" />,
  },
  {
    title: "CV writing, interview preparation & job readiness",
    icon: <path d="M6 3h9l3 3v15H6z" />,
    extra: <path d="M9 8h6M9 12h6M9 16h4" />,
  },
  {
    title: "Business consulting & advisory services",
    icon: <path d="M3 21h18" />,
    extra: <path d="M5 21V10l7-6 7 6v11M10 21v-6h4v6" />,
  },
  {
    title: "SMME development & capacity building",
    icon: <path d="M3 17 9 11l4 4 8-8" />,
    extra: <path d="M15 6h6v6" />,
  },
  {
    title: "Project management & programme administration",
    icon: <rect x="3" y="4" width="18" height="17" rx="1.5" />,
    extra: <path d="M3 9h18M8 2v4M16 2v4" />,
  },
];

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const card = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-20 sm:py-24 border-b border-[var(--line)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[400px] h-[400px] rounded-full bg-[var(--navy-bright)]/8 blur-[120px]"
      />
      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
            What we do
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">
            A full spectrum of training, mentorship and programme delivery
          </h2>
          <p className="mt-4 text-[1.05rem] text-[var(--ink-soft)]">
            From first-time entrepreneurs to graduates entering the workplace, our services
            meet people where they are and support them through every stage of growth.
          </p>
        </Reveal>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={card}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--paper)] hover:border-[var(--emerald)]/30 hover:shadow-[0_16px_36px_rgba(13,7,75,0.08)] px-6 sm:px-7 py-7 min-h-[168px] flex flex-col gap-3.5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-[var(--emerald)]/10 group-hover:bg-[var(--navy-bright)]/12 flex items-center justify-center transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--emerald)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5.5 h-5.5 transition-colors group-hover:stroke-[var(--navy-bright)]"
                >
                  {s.icon}
                  {s.extra}
                </svg>
              </div>
              <h3 className="font-display font-semibold text-[1.02rem] leading-snug">
                {s.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
