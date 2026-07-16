"use client";

import { Reveal } from "./Reveal";
import { BridgeDiagram } from "./BridgeDiagram";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24 border-b border-[var(--line)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-24 w-[360px] h-[360px] rounded-full bg-[var(--emerald)]/8 blur-[110px]"
      />
      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-start">
          <Reveal className="space-y-5">
            <p className="text-[1.18rem] text-[var(--ink)]">
              Ekasi Business Academy is a South African business development and skills
              empowerment company committed to equipping individuals, entrepreneurs,
              students, and small businesses with the knowledge, skills, and support they
              need to succeed in today&apos;s economy.
            </p>
            <p className="text-[1.05rem] text-[var(--ink-soft)]">
              Founded with a vision to drive economic transformation in township and
              underserved communities, we provide practical training, business mentorship,
              entrepreneurship development, employability support, and workplace learning
              programmes that create meaningful opportunities for growth.
            </p>
            <p className="text-[1.05rem] text-[var(--ink-soft)]">
              We believe that education, innovation, and entrepreneurship are powerful tools
              for reducing unemployment, creating sustainable businesses, and improving
              livelihoods. Through strategic partnerships with government institutions,
              higher education institutions, SETAs, private sector organisations, and
              community stakeholders, we continue to create opportunities that promote
              employment, entrepreneurship, and inclusive economic growth.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grain relative overflow-hidden bg-[var(--navy)] text-[var(--paper)] rounded-2xl px-7 sm:px-8 pt-9 pb-7 border-t-4 border-[var(--navy-bright)]">
              <div className="relative z-10">
                <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--emerald-bright)] block mb-1.5">
                  Our approach
                </span>
                <h3 className="font-display font-semibold text-[1.15rem] max-w-[26ch] mb-6">
                  Bridging the gap between learning and real-world application
                </h3>
                <BridgeDiagram />
                <div className="flex justify-between mt-3.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[var(--paper)]/60">
                  <span>Classroom learning</span>
                  <span>Practical, real-world application</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
