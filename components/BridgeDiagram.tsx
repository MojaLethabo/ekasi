"use client";

import { motion } from "framer-motion";

/** Signature illustration: a bridge connecting the classroom to real-world
 * application — the literal shape of the academy's stated approach. */
export function BridgeDiagram() {
  const towerDraw = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1 },
  };

  return (
    <motion.svg
      viewBox="0 0 340 170"
      className="w-full h-auto"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <defs>
        <linearGradient id="bridge-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34b571" />
          <stop offset="100%" stopColor="#322aac" />
        </linearGradient>
      </defs>

      <motion.line
        x1="20" y1="120" x2="320" y2="120"
        stroke="rgba(247,244,236,0.16)" strokeWidth="1"
        variants={towerDraw}
        transition={{ duration: 0.6 }}
      />

      <motion.g variants={towerDraw} transition={{ duration: 0.7 }}>
        <rect x="12" y="70" width="56" height="50" fill="none" stroke="url(#bridge-gradient)" strokeWidth="2" />
        <line x1="12" y1="85" x2="68" y2="85" stroke="url(#bridge-gradient)" strokeWidth="1.4" />
        <line x1="40" y1="70" x2="40" y2="120" stroke="url(#bridge-gradient)" strokeWidth="1.4" />
      </motion.g>

      <motion.g variants={towerDraw} transition={{ duration: 0.7, delay: 0.15 }}>
        <rect x="272" y="55" width="56" height="65" fill="none" stroke="url(#bridge-gradient)" strokeWidth="2" />
        <line x1="272" y1="80" x2="328" y2="80" stroke="url(#bridge-gradient)" strokeWidth="1.4" />
        <line x1="272" y1="100" x2="328" y2="100" stroke="url(#bridge-gradient)" strokeWidth="1.4" />
      </motion.g>

      <motion.path
        d="M68 100 Q170 40 272 90"
        fill="none" stroke="url(#bridge-gradient)" strokeWidth="2.5"
        variants={towerDraw}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />

      {[
        [90, 103, 88], [120, 80, 66], [150, 65, 52],
        [185, 60, 48], [220, 68, 55], [250, 82, 70],
      ].map(([x, y1, y2], i) => (
        <motion.line
          key={x}
          x1={x} y1={y1} x2={x} y2={y2}
          stroke="url(#bridge-gradient)" strokeWidth="1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.9 + i * 0.06 }}
        />
      ))}
    </motion.svg>
  );
}
