"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/info@ekasibusinessacademy.co.za";

const address = "617 Jobela Str, Naledi Ext 2, Soweto, Johannesburg, 1861";

const contactItems = [
  {
    label: "Email",
    value: "info@ekasibusinessacademy.co.za",
    href: "mailto:info@ekasibusinessacademy.co.za",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  {
    label: "Phone",
    value: "081 387 0966",
    href: "tel:+27813870966",
    icon: (
      <path d="M4 5c0-1.1.9-2 2-2h2l2 5-2 1.5a11 11 0 0 0 5.5 5.5L15 13l5 2v2c0 1.1-.9 2-2 2A16 16 0 0 1 4 5Z" />
    ),
  },
  {
    label: "Address",
    value: address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    icon: (
      <>
        <path d="M12 21c4-3.2 7-6.4 7-10a7 7 0 1 0-14 0c0 3.6 3 6.8 7 10Z" />
        <circle cx="12" cy="11" r="2.4" />
      </>
    ),
  },
];

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24 border-b border-[var(--line)]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-7">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16">
          <Reveal className="space-y-6">
            <div>
              <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
                Get in touch
              </span>
              <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">
                Contact us
              </h2>
              <p className="mt-4 text-[1.05rem] text-[var(--ink-soft)]">
                Have a question about our programmes, or want to explore a partnership?
                Send us a message and our team will get back to you.
              </p>
            </div>

            <div className="space-y-3.5">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Address" ? "_blank" : undefined}
                  rel={item.label === "Address" ? "noreferrer" : undefined}
                  className="flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--paper)] px-5 py-4 transition-colors hover:border-[var(--emerald)]/40"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--emerald)]/10 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <span className="block font-mono text-[10.5px] tracking-[0.08em] uppercase text-[var(--ink-soft)]">
                      {item.label}
                    </span>
                    <span className="font-display font-semibold text-[15px] text-[var(--ink)]">
                      {item.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] shadow-sm p-6 sm:p-8 space-y-5"
            >
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-soft)] mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2.5 text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-soft)] mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2.5 text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-soft)] mb-2">
                    Company <span className="normal-case text-[var(--ink-soft)]/60">(optional)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2.5 text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-soft)] mb-2">
                    Phone <span className="normal-case text-[var(--ink-soft)]/60">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2.5 text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--emerald)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--ink-soft)] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--paper)] px-4 py-2.5 text-[15px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--emerald)]"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center rounded-full bg-[var(--navy)] px-7 py-3 font-display font-semibold text-[14.5px] text-[var(--paper)] transition-colors hover:bg-[var(--emerald)] disabled:opacity-60"
                >
                  {status === "loading" ? "Sending…" : "Send message"}
                </button>

                {status === "success" && (
                  <span className="font-mono text-[12.5px] text-[var(--emerald)]">
                    Thanks — your message has been sent.
                  </span>
                )}
                {status === "error" && (
                  <span className="font-mono text-[12.5px] text-[var(--navy-bright)]">
                    Something went wrong — please email us directly.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
