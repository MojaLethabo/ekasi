"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const audiences = [
  { tag: "Students", copy: "Preparing for the workplace with practical, job-ready skills." },
  { tag: "Graduates", copy: "Seeking employment through career readiness and job placement support." },
  { tag: "Entrepreneurs", copy: "Starting or growing a business with hands-on mentorship." },
  { tag: "Organisations", copy: "Seeking a trusted training and programme implementation partner." },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const row = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-24 border-b border-[var(--line)]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          <Reveal className="space-y-4.5">
            <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-1">
              Why choose us
            </span>
            <p className="text-[1.08rem] text-[var(--ink-soft)]">
              We combine practical experience, industry knowledge, and a passion for
              community development to deliver programmes that make a measurable difference.
            </p>
            <p className="text-[1.08rem] text-[var(--ink-soft)]">
              Our focus extends beyond training — we{" "}
              <strong className="text-[var(--ink)] font-semibold">
                mentor, guide, and support
              </strong>{" "}
              individuals and businesses throughout their entire growth journey.
            </p>
            <p className="text-[1.08rem] text-[var(--ink-soft)]">
              Whether you&apos;re a student preparing for the workplace, a graduate seeking
              employment, an entrepreneur growing a business, or an organisation looking for
              a trusted implementation partner — Ekasi Business Academy is committed to
              helping you achieve lasting success.
            </p>
          </Reveal>

          <motion.div
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {audiences.map((a) => (
              <motion.div
                key={a.tag}
                variants={row}
                className="flex items-center gap-4 py-4.5 border-t border-[var(--line)] last:border-b"
              >
                <span className="inline-flex justify-center items-center rounded-full bg-[var(--navy-soft)] text-[var(--navy-bright)] font-mono text-[11px] tracking-[0.06em] uppercase font-medium px-3.5 py-1.5 w-[104px] shrink-0 text-center">
                  {a.tag}
                </span>
                <p className="m-0 text-[1rem] text-[var(--ink-soft)]">{a.copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
