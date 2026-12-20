"use client";

import { useEffect, useRef } from "react";

export default function Atmosphere() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 900px)");
    if (!scene || reducedMotion.matches || !finePointer.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let scroll = 0;
    const updateScene = () => {
      scene.style.setProperty("--pointer-x", `${x}px`);
      scene.style.setProperty("--pointer-y", `${y}px`);
      scene.style.setProperty("--scroll-y", `${scroll}px`);
      frame = 0;
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateScene);
    };
    const move = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth - 0.5) * 12;
      y = (event.clientY / window.innerHeight - 0.5) * 12;
      scheduleUpdate();
    };
    const onScroll = () => {
      scroll = -Math.min(window.scrollY * 0.018, 28);
      scheduleUpdate();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={sceneRef} className="ambient-scene" aria-hidden="true">
      <div className="ambient-aurora ambient-aurora-a" />
      <div className="ambient-aurora ambient-aurora-b" />
      <div className="ambient-grid" />
      <div className="ambient-architecture ambient-architecture-a" />
      <div className="ambient-architecture ambient-architecture-b" />
      <div className="ambient-atmosphere-grain" />
    </div>
  );
}

