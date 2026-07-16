"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const headlineWords = [
  "Empowering",
  "People.",
  "Building",
  "Businesses.",
];
const accentWords = ["Transforming", "Communities."];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const word = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const metaItems = [
  { label: "Focus", value: "Township & underserved communities" },
  { label: "Approach", value: "Training, mentorship, workplace learning" },
  { label: "Partners", value: "Government · Higher education · SETAs · Private sector" },
];

export function Hero() {
  return (
    <section className="relative min-h-[560px] sm:min-h-[680px] lg:min-h-[760px] overflow-hidden text-[var(--paper)]">
      <Image
        src="/hero.png"
        alt="A mentor and entrepreneur reviewing a business plan together on a laptop at Ekasi Business Academy"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_38%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[var(--navy-deep)]/94 via-[var(--navy-deep)]/60 to-[var(--navy-deep)]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/75 via-transparent to-transparent"
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6 sm:px-7 min-h-[560px] sm:min-h-[680px] lg:min-h-[760px] flex flex-col justify-end pb-12 sm:pb-14 pt-28">
        <div className="max-w-[640px]">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--emerald-bright)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald-bright)]" />
            Business Development &amp; Skills Empowerment · South Africa
          </motion.span>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-display font-extrabold leading-[1.04] mt-4 max-w-[16ch] text-[clamp(2.2rem,5vw,3.8rem)] tracking-tight"
          >
            {headlineWords.map((w, i) => (
              <motion.span key={i} variants={word} className="inline-block mr-[0.28ch]">
                {w}
              </motion.span>
            ))}{" "}
            {accentWords.map((w, i) => (
              <motion.span
                key={i}
                variants={word}
                className="inline-block mr-[0.28ch] text-[var(--emerald-bright)]"
              >
                {w}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-5 max-w-[50ch] text-[clamp(1.02rem,1.4vw,1.2rem)] text-[var(--paper)]/90"
          >
            Ekasi Business Academy equips individuals, entrepreneurs, students, and small
            businesses with the practical skills, mentorship, and support they need to succeed
            in today&apos;s economy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex flex-wrap items-center gap-4 mt-9"
          >
            <a
              href="#services"
              className="inline-flex items-center rounded-full bg-[var(--emerald-bright)] px-7 py-3.5 font-display font-semibold text-[14.5px] text-[var(--navy-deep)] transition-transform hover:scale-[1.03] hover:bg-[var(--paper)]"
            >
              Explore our programmes
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-[var(--line-on-dark)] px-7 py-3.5 font-display font-semibold text-[14.5px] text-[var(--paper)] transition-colors hover:border-[var(--emerald-bright)] hover:text-[var(--emerald-bright)]"
            >
              Partner with us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="flex flex-wrap gap-x-8 gap-y-5 mt-11"
          >
            {metaItems.map((m) => (
              <div key={m.label} className="border-l-2 border-[var(--emerald-bright)]/70 pl-3.5">
                <span className="font-mono text-[11.5px] tracking-[0.1em] uppercase text-[var(--paper)]/60 block mb-1">
                  {m.label}
                </span>
                <span className="font-display font-medium text-[13.5px]">{m.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
