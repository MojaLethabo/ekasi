"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const values = [
  { glyph: "E", title: "Empowerment", copy: "Equipping people with knowledge and practical skills." },
  { glyph: "In", title: "Integrity", copy: "Acting with honesty, transparency, and accountability." },
  { glyph: "Iv", title: "Innovation", copy: "Embracing creative solutions for modern challenges." },
  { glyph: "Ex", title: "Excellence", copy: "Delivering high-quality programmes and professional service." },
  { glyph: "Cl", title: "Collaboration", copy: "Building strong partnerships for greater impact." },
  { glyph: "Cd", title: "Community development", copy: "Creating lasting social and economic value." },
  { glyph: "Ic", title: "Inclusivity", copy: "Ensuring opportunities are accessible to everyone." },
];

const accents = ["var(--emerald)", "var(--navy-bright)"];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const row = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Values() {
  return (
    <section id="values" className="relative overflow-hidden py-20 sm:py-24 border-b border-[var(--line)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[-8%] w-[380px] h-[380px] rounded-full bg-[var(--navy-bright)]/8 blur-[120px]"
      />
      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
            What we stand for
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)]">
            Our core values
          </h2>
        </Reveal>

        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 md:gap-x-14"
        >
          {values.map((v, i) => {
            const accent = accents[i % accents.length];
            return (
              <motion.div
                key={v.title}
                variants={row}
                className="grid grid-cols-[auto_1fr] gap-4.5 py-5.5 border-t border-[var(--line)]"
              >
                <div
                  style={{ borderColor: accent, color: accent }}
                  className="w-[34px] h-[34px] rounded-full border-[1.5px] flex items-center justify-center font-display font-bold text-[13px] shrink-0"
                >
                  {v.glyph}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[1.02rem] mb-1">{v.title}</h3>
                  <p className="text-[0.98rem] text-[var(--ink-soft)] m-0">{v.copy}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
