"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE =
  'a, button, [data-magnetic], input, textarea, select, [role="button"]';

export default function CustomCursor() {
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // The bright core is locked to the pointer; only the outer lens has a tiny bit of weight.
  const ringX = useSpring(x, { stiffness: 1100, damping: 65, mass: 0.12 });
  const ringY = useSpring(y, { stiffness: 1100, damping: 65, mass: 0.12 });

  const handleMove = useCallback(
    (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setActive(true);
      setHovering(Boolean((event.target as HTMLElement).closest(INTERACTIVE)));
    },
    [x, y]
  );

  const handleLeave = useCallback(() => setActive(false), []);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!pointer.matches) return;

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMove, handleLeave]);

  return (
    <div aria-hidden="true" className={`custom-cursor ${active ? "is-visible" : ""}`}>
      <motion.div
        className={`cursor-lens ${hovering ? "is-hovering" : ""}`}
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.38 : 1, rotate: hovering ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.35 }}
      >
        <span className="cursor-lens-inner" />
        <span className="cursor-lens-tick cursor-lens-tick-a" />
        <span className="cursor-lens-tick cursor-lens-tick-b" />
      </motion.div>
      <motion.div
        className={`cursor-core ${hovering ? "is-hovering" : ""}`}
        style={{ x, y }}
        animate={{ scale: hovering ? 0.55 : 1 }}
        transition={{ type: "spring", stiffness: 700, damping: 35 }}
      />
    </div>
  );
}

