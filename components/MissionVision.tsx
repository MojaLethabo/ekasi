"use client";

import { Reveal } from "./Reveal";

export function MissionVision() {
  return (
    <section id="mission" className="py-20 sm:py-24 border-b border-[var(--line)]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
            What drives us
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)]">
            Mission &amp; vision
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Reveal>
            <div className="bg-[var(--navy)] text-[var(--paper)] h-full rounded-2xl px-8 sm:px-10 py-11">
              <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--emerald-bright)] block mb-4">
                Our mission
              </span>
              <p className="font-display font-medium leading-snug text-[clamp(1.15rem,2vw,1.5rem)]">
                To empower individuals, entrepreneurs, and organisations through quality
                training, mentorship, innovation, and business development programmes that
                create sustainable economic opportunities.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="bg-[var(--emerald)] text-[var(--paper)] h-full rounded-2xl px-8 sm:px-10 py-11">
              <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-soft)] block mb-4">
                Our vision
              </span>
              <p className="font-display font-medium leading-snug text-[clamp(1.15rem,2vw,1.5rem)]">
                To become South Africa&apos;s leading township-based business academy —
                recognised for developing entrepreneurs, building skilled professionals, and
                transforming communities through education, enterprise development, and
                innovation.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
