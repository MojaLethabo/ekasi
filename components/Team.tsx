"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const team = [
  {
    name: "Ngwako Comfort Sebone",
    role: "Mentor & Coach",
    src: "/team/Comfort Ngwako sebone.jpeg",
  },
  {
    name: "Tumelo Boya",
    role: "Project Manager",
    src: "/team/Tumelo boya.jpeg",
  },
  {
    name: "Mduduzi Gama",
    role: "Facilitator",
    src: "/team/Mduduzi Gama.jpeg",
  },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Team() {
  return (
    <section id="team" className="relative overflow-hidden py-20 sm:py-24 border-b border-[var(--line)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-[-10%] w-[380px] h-[380px] rounded-full bg-[var(--emerald)]/8 blur-[120px]"
      />
      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-7">
        <Reveal className="max-w-[640px] mb-12">
          <span className="font-mono text-[12.5px] tracking-[0.14em] uppercase text-[var(--navy-bright)] block mb-3">
            Who we are
          </span>
          <h2 className="font-display font-bold text-[clamp(1.7rem,3vw,2.4rem)] leading-tight">
            Meet the team
          </h2>
          <p className="mt-4 text-[1.05rem] text-[var(--ink-soft)]">
            A small, hands-on team dedicated to guiding entrepreneurs, students, and
            partner organisations through every stage of growth.
          </p>
        </Reveal>

        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariant}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--paper)] overflow-hidden hover:border-[var(--emerald)]/30 hover:shadow-[0_16px_36px_rgba(13,7,75,0.08)] transition-all"
            >
              <div className="relative h-64 border-b-4 border-[var(--navy-bright)] overflow-hidden">
                <Image
                  src={member.src}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="px-6 sm:px-7 py-6">
                <h3 className="font-display font-semibold text-[1.05rem]">{member.name}</h3>
                <span className="mt-1 block font-mono text-[11.5px] tracking-[0.06em] uppercase text-[var(--emerald)]">
                  {member.role}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
