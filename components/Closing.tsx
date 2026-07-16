"use client";

import { motion } from "framer-motion";
import { Skyline } from "./Skyline";

export function Closing() {
  return (
    <section className="grain relative overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 sm:px-7 pt-20 sm:pt-24 pb-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold leading-[1.15] max-w-[20ch] mx-auto text-[clamp(1.8rem,4vw,2.8rem)]"
        >
          Empowering Potential. Creating Opportunities.{" "}
          <span className="text-[var(--emerald-bright)]">Building the Future.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-[56ch] mx-auto mt-5 font-serif text-[1.05rem] text-[var(--paper)]/70"
        >
          Ekasi Business Academy — a business development and skills empowerment partner
          for South African communities.
        </motion.p>

        <footer className="border-t border-[var(--line-on-dark)] mt-14 pt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="font-display font-bold text-[19px] tracking-tight">
            EKASI<span className="text-[var(--emerald-bright)]">·</span>ACADEMY
          </div>
          <span className="font-mono text-[11.5px] tracking-[0.04em] text-[var(--paper)]/50">
            © 2026 Ekasi Business Academy. All rights reserved.
          </span>
        </footer>

        <Skyline variant="footer" className="w-full h-[46px] sm:h-[54px] mt-1.5" />
      </div>
    </section>
  );
}
