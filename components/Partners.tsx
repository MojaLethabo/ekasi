"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const partners = [
  { name: "DZG Konsult", src: "/partners/dzg.jpeg" },
  { name: "Ikhwezi Training Institute", src: "/partners/ikhwezi.png" },
  { name: "The Tony Elumelu Foundation", src: "/partners/images.jpg" },
  { name: "University of Johannesburg", src: "/partners/university-of-johannesburg-logo.png" },
  { name: "Zwonaka MLM Holdings", src: "/partners/zwonaka.jpeg" },
];

const trackItems = [...partners, ...partners];
const SPEED_PX_PER_SEC = 34;

export function Partners() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);

  const applyTransform = () => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${offsetRef.current}px)`;
    }
  };

  const goTo = (i: number) => {
    const idx = (i + partners.length) % partners.length;
    setActive(idx);
    const track = trackRef.current;
    const child = track?.children[idx] as HTMLElement | undefined;
    if (!track || !child) return;

    pausedRef.current = true;
    track.style.transition = "transform 0.6s cubic-bezier(0.22,1,0.36,1)";
    offsetRef.current = child.offsetLeft;
    applyTransform();

    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => {
      track.style.transition = "";
      pausedRef.current = false;
    }, 700);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current) {
        offsetRef.current += (SPEED_PX_PER_SEC * dt) / 1000;
        const half = track.scrollWidth / 2;
        if (half > 0 && offsetRef.current >= half) {
          offsetRef.current -= half;
        }
        applyTransform();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const syncActive = setInterval(() => {
      const half = track.scrollWidth / 2;
      if (half <= 0) return;
      const cardSpan = half / partners.length;
      const idx = Math.round(offsetRef.current / cardSpan) % partners.length;
      setActive(((idx % partners.length) + partners.length) % partners.length);
    }, 250);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(syncActive);
    };
  }, []);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => {
      pausedRef.current = false;
    }, 300);
  };

  return (
    <section id="partners" className="py-20 sm:py-24 border-b border-[var(--line)]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
            Who we work with
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)]">
            Supporting partners
          </h2>
          <p className="mt-4 text-[1.05rem] text-[var(--ink-soft)]">
            We&apos;re proud to work alongside institutions, foundations, and organisations
            that share our commitment to skills development and entrepreneurship.
          </p>
        </Reveal>

        <div
          onMouseEnter={pause}
          onMouseLeave={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
          className="marquee-fade overflow-hidden"
        >
          <div ref={trackRef} className="flex gap-5 will-change-transform">
            {trackItems.map((p, i) => (
              <div
                key={`${p.name}-${i}`}
                className="shrink-0 w-[210px] sm:w-[240px] h-[128px] rounded-2xl border border-[var(--line)] bg-[var(--paper)] shadow-sm flex items-center justify-center p-6"
              >
                <div className="relative w-full h-full">
                  <Image src={p.src} alt={p.name} fill sizes="240px" className="object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            type="button"
            aria-label="Previous partner"
            onClick={() => goTo(active - 1)}
            className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink)] transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {partners.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-label={`Go to ${p.name}`}
                aria-current={i === active}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-[var(--emerald)]" : "w-2 bg-[var(--line)]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next partner"
            onClick={() => goTo(active + 1)}
            className="w-9 h-9 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--ink)] transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
