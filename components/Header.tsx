"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#mission", label: "Mission" },
  { href: "#values", label: "Values" },
  { href: "#why", label: "Why Us" },
  { href: "#team", label: "Team" },
  { href: "#partners", label: "Partners" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b bg-[var(--paper)]/92 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "border-[var(--line)] shadow-[0_4px_24px_rgba(13,7,75,0.06)]" : "border-transparent"
      }`}
    >
      <div className="max-w-[1120px] mx-auto flex items-center justify-between px-6 sm:px-7 py-4">
        <a href="#" className="shrink-0">
          <Image
            src="/logo/logo.png"
            alt="Ekasi Business Academy"
            width={684}
            height={195}
            priority
            className="h-9 sm:h-10 w-auto"
          />
        </a>

        <nav aria-label="Section navigation" className="hidden md:flex gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`relative font-mono text-[12.5px] tracking-[0.08em] uppercase pb-1.5 transition-colors ${
                active === l.href
                  ? "text-[var(--ink)]"
                  : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[var(--emerald)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full bg-[var(--navy)] px-5 py-2.5 font-mono text-[12px] tracking-[0.06em] uppercase text-[var(--paper)] font-medium border border-[var(--navy)] transition-colors hover:bg-[var(--emerald)] hover:border-[var(--emerald)]"
        >
          Partner with us
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative w-9 h-9 flex items-center justify-center -mr-1.5"
        >
          <span
            className={`absolute h-[1.5px] w-6 bg-[var(--ink)] transition-transform duration-300 ${
              open ? "rotate-45" : "-translate-y-[6px]"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-6 bg-[var(--ink)] transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-[1.5px] w-6 bg-[var(--ink)] transition-transform duration-300 ${
              open ? "-rotate-45" : "translate-y-[6px]"
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Section navigation, mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[var(--line)] bg-[var(--paper)]"
          >
            <div className="max-w-[1120px] mx-auto px-6 sm:px-7 py-2 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`font-display text-[15px] py-3.5 border-b border-[var(--line)] last:border-b-0 ${
                    active === l.href ? "font-semibold text-[var(--emerald)]" : "font-medium text-[var(--ink)]"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 mb-5 inline-flex items-center justify-center rounded-full bg-[var(--navy)] px-5 py-3 font-mono text-[12px] tracking-[0.06em] uppercase text-[var(--paper)] font-medium"
              >
                Partner with us
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
