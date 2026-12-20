"use client";

import { motion, useReducedMotion } from "framer-motion";

const skills = ["C", "Java", "Python", "JavaScript", "TypeScript", "HTML", "React", "Next.js", "Node.js", "Git", "GitHub"];

export default function Marquee() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative overflow-hidden border-y border-white/[0.055] bg-[#070b13]/55 py-4 sm:py-5" aria-label="Technologies">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#070b13] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#070b13] to-transparent sm:w-28" />
      <motion.div
        className="flex w-max items-center gap-5 sm:gap-8"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={reduceMotion ? undefined : { duration: 46, repeat: Infinity, ease: "linear" }}
      >
        {[...skills, ...skills].map((skill, index) => (
          <span key={`${skill}-${index}`} className="inline-flex items-center gap-2.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-cyan-100/75 sm:text-xs">
            <span className="h-1 w-1 rounded-full bg-cyan-200/45" />{skill}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

