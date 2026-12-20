"use client";

import { motion, useAnimate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [scope, animate] = useAnimate();
  const [complete, setComplete] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    document.documentElement.dataset.portfolioIntroDone = "false";

    const run = async () => {
      const logo = scope.current?.querySelector("[data-loading-v]") as HTMLElement | undefined;
      if (!logo) return;
      const destination = document.querySelector<HTMLElement>("[data-intro-first-letter]");

      if (!reduceMotion) {
        await Promise.all([
          animate(logo, { scale: [1, 1.045, 1], filter: ["drop-shadow(0 0 8px rgba(89,169,255,.24))", "drop-shadow(0 0 20px rgba(89,169,255,.62))", "drop-shadow(0 0 10px rgba(89,169,255,.32))"] }, {
            duration: 1.15,
            ease: "easeInOut",
          }),
          animate("[data-loading-line]", { scaleX: [0.12, 1] }, { duration: 1.05, ease: [0.22, 1, 0.36, 1] }),
        ]);
      }
      if (cancelled) return;

      await document.fonts.ready;
      logo.style.transformOrigin = "top left";
      const sourceRect = logo.getBoundingClientRect();
      const targetRect = destination?.getBoundingClientRect();
      if (targetRect && sourceRect.width > 0 && sourceRect.height > 0) {
        await Promise.all([
          animate(logo, {
            x: targetRect.left - sourceRect.left,
            y: targetRect.top - sourceRect.top,
            scaleX: targetRect.width / sourceRect.width,
            scaleY: targetRect.height / sourceRect.height,
            filter: "drop-shadow(0 0 4px rgba(89,169,255,.28))",
          }, { duration: reduceMotion ? 0 : 0.95, ease: [0.68, 0, 0.22, 1] }),
          animate("[data-loading-line]", { opacity: 0 }, { duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }),
        ]);
      }
      if (cancelled) return;

      document.documentElement.dataset.portfolioIntroDone = "true";
      window.dispatchEvent(new Event("portfolio:intro-name-arrived"));
      setComplete(true);
    };

    void run();
    return () => { cancelled = true; };
  }, [animate, reduceMotion, scope]);

  if (complete) return null;

  return (
    <motion.div
      ref={scope}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#03060d]"
      aria-label="Loading portfolio"
      role="status"
    >
      <motion.span
        data-loading-v
        style={{ transformOrigin: "center" }}
        className="inline-block font-display text-[clamp(6rem,18vw,10rem)] font-semibold uppercase leading-[0.78] tracking-[-0.09em] text-white"
        aria-hidden="true"
      >
        V
      </motion.span>
      <div className="absolute left-1/2 top-[calc(50%+5.8rem)] -translate-x-1/2">
        <motion.div data-loading-line className="h-px w-20 origin-left bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent shadow-[0_0_12px_rgba(103,232,249,.55)]" />
      </div>
    </motion.div>
  );
}

