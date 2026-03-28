"use client";

import { motion, useReducedMotion } from "framer-motion";

const shapes = [
  {
    className:
      "left-[-6rem] top-24 h-60 w-60 rounded-[38%] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.42),transparent_28%),linear-gradient(180deg,rgba(137,167,255,0.34),rgba(18,28,56,0.2))]",
    duration: 18,
    offset: 18,
  },
  {
    className:
      "right-[8%] top-[18rem] h-44 w-44 rounded-[42%] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.28),transparent_26%),linear-gradient(180deg,rgba(90,228,199,0.3),rgba(12,24,30,0.16))]",
    duration: 16,
    offset: -14,
  },
  {
    className:
      "left-[14%] top-[56rem] h-36 w-36 rounded-full bg-[radial-gradient(circle_at_32%_30%,rgba(255,255,255,0.4),transparent_28%),linear-gradient(180deg,rgba(248,195,122,0.24),rgba(20,18,10,0.08))]",
    duration: 14,
    offset: 12,
  },
  {
    className:
      "right-[-3rem] bottom-[18rem] h-72 w-72 rounded-[32%] bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent_32%),linear-gradient(180deg,rgba(137,167,255,0.22),rgba(90,228,199,0.1))]",
    duration: 24,
    offset: 20,
  },
];

export function AmbientScene() {
  const reducedMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.04),transparent_34%)]" />
      {shapes.map((shape) => (
        <motion.div
          key={shape.className}
          className={`absolute blur-[2px] opacity-80 ${shape.className}`}
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, shape.offset, 0],
                  rotate: [0, 8, -6, 0],
                  scale: [1, 1.04, 1],
                }
          }
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <motion.div
        className="absolute inset-x-[18%] top-[24rem] h-px bg-gradient-to-r from-transparent via-white/16 to-transparent"
        animate={reducedMotion ? undefined : { opacity: [0.3, 0.8, 0.3], scaleX: [0.92, 1, 0.92] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
