"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type IntroStage = "joining" | "loading" | "settling" | "complete";

export default function Preloader() {
  const [stage, setStage] = useState<IntroStage>("joining");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timers = reduceMotion
      ? [window.setTimeout(() => setStage("complete"), 150)]
      : [
          window.setTimeout(() => setStage("loading"), 900),
          window.setTimeout(() => setStage("settling"), 1650),
          window.setTimeout(() => setStage("complete"), 2350),
        ];

    return () => timers.forEach(window.clearTimeout);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {stage !== "complete" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-background"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex h-44 w-40 items-center justify-center sm:h-52 sm:w-48">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 100, rotate: 0, scaleY: 0.55 }}
              animate={{
                opacity: stage === "settling" ? 0 : 1,
                x: 0,
                rotate: -24,
                scaleY: 1,
              }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 h-28 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-violet-300 via-accent to-cyan-300 shadow-[0_0_22px_rgba(129,140,248,0.75)] sm:h-36 sm:w-2.5"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -100, rotate: 0, scaleY: 0.55 }}
              animate={{
                opacity: stage === "settling" ? 0 : 1,
                x: 0,
                rotate: 24,
                scaleY: 1,
              }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 h-28 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-violet-300 via-accent to-cyan-300 shadow-[0_0_22px_rgba(129,140,248,0.75)] sm:h-36 sm:w-2.5"
            />

            <motion.span
              layoutId="portfolio-brand-v"
              initial={{ opacity: 0, scale: 0.78, filter: "drop-shadow(0 0 0px rgba(129,140,248,0))" }}
              animate={{
                opacity: stage === "settling" ? 1 : 0,
                scale: stage === "settling" ? 1 : 0.78,
                filter: stage === "settling"
                  ? "drop-shadow(0 0 24px rgba(129,140,248,0.95))"
                  : "drop-shadow(0 0 0px rgba(129,140,248,0))",
              }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 inline-block font-display text-7xl font-bold leading-none text-accent sm:text-8xl"
            >
              V
            </motion.span>

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{
                opacity: stage === "loading" ? 1 : 0,
                scaleX: stage === "loading" ? 1 : 0,
              }}
              transition={{ duration: 0.48, ease: "easeOut" }}
              className="absolute bottom-3 h-px w-28 origin-left bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_10px_rgba(103,232,249,0.8)] sm:w-36"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

