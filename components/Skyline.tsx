"use client";

import { motion } from "framer-motion";

/**
 * A rooftop skyline motif referencing "ekasi" (township) — used as a
 * recurring bookend in the hero and footer. Two offset layers create depth.
 */
export function Skyline({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "footer";
}) {
  const back =
    "M0,120 0,90 30,90 30,105 70,105 70,80 110,80 110,105 160,105 160,95 210,95 210,105 260,105 260,85 300,85 300,105 350,105 350,92 400,92 400,105 450,105 450,78 490,78 490,105 540,105 540,98 590,98 590,105 640,105 640,88 690,88 690,105 730,105 730,95 780,95 780,105 830,105 830,82 870,82 870,105 920,105 920,96 970,96 970,105 1020,105 1020,86 1060,86 1060,105 1110,105 1110,92 1150,92 1150,105 1200,105 1200,120";
  const front =
    "M0,120 0,72 40,72 40,50 80,50 80,72 130,72 130,40 160,20 190,40 190,72 250,72 250,58 300,58 300,30 320,30 320,58 380,58 380,72 430,72 430,45 460,45 460,72 520,72 520,55 560,55 560,72 620,72 620,35 650,15 680,35 680,72 740,72 740,60 790,60 790,72 850,72 850,42 880,42 880,72 940,72 940,55 985,55 985,25 1015,25 1015,55 1060,55 1060,72 1110,72 1110,48 1150,48 1150,72 1200,72 1200,120";

  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full block">
        <defs>
          <linearGradient id={`skyline-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34b571" />
            <stop offset="100%" stopColor="#322aac" />
          </linearGradient>
        </defs>
        <motion.polygon
          points={back}
          fill={`url(#skyline-${variant})`}
          opacity={variant === "hero" ? 0.32 : 0.25}
          initial={{ y: 16, opacity: 0 }}
          whileInView={{ y: 0, opacity: variant === "hero" ? 0.32 : 0.25 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.polygon
          points={front}
          fill={`url(#skyline-${variant})`}
          opacity={variant === "hero" ? 0.85 : 0.5}
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: variant === "hero" ? 0.85 : 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
