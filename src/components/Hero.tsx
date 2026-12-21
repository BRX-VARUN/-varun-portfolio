"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const onIntroComplete = () => setIntroComplete(true);
    if (document.documentElement.dataset.portfolioIntroDone === "true") onIntroComplete();
    window.addEventListener("portfolio:intro-name-arrived", onIntroComplete);
    return () => window.removeEventListener("portfolio:intro-name-arrived", onIntroComplete);
  }, []);

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.72, ease } },
  };
  const titleReveal = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0 } },
  };

  return (
    <section id="hero" className="hero-stage relative flex min-h-screen min-h-[100svh] items-center overflow-hidden px-4 pb-24 pt-28 sm:px-6 lg:pb-20 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050811]/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#060812]/85 to-transparent" />
      <div aria-hidden="true" className="hero-ghost-mark">V</div>
      <div aria-hidden="true" className="absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/20 xl:flex"><span>01</span><span className="h-20 w-px bg-gradient-to-b from-cyan-200/50 to-transparent" /><span className="[writing-mode:vertical-rl]">Personal site / 2026</span></div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div initial="hidden" animate={introComplete ? "visible" : "hidden"} className="max-w-3xl">
          <motion.div variants={reveal} className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-100/[0.045] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100/75 sm:text-xs">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" /></span>
              Building toward AI / ML
            </span>
            <span className="text-xs tracking-wide text-white/35">Diploma in Computer Science &amp; Engineering</span>
          </motion.div>

          <motion.p variants={reveal} className="mb-2 text-xs font-medium uppercase tracking-[0.35em] text-white/40 sm:text-sm">Hello, I&apos;m</motion.p>
          <motion.h1 variants={titleReveal} className="font-display text-[clamp(4.25rem,15vw,9.8rem)] font-semibold uppercase leading-[0.78] tracking-[-0.09em] text-white">
            <span data-intro-first-letter className="mr-[-0.09em] inline-block">V</span><span className="inline-block">ARUN</span><span className="text-cyan-300">.</span>
          </motion.h1>
          <motion.div variants={reveal} className="mt-7 flex items-center gap-4 sm:mt-9">
            <span className="h-px w-10 bg-gradient-to-r from-cyan-300 to-violet-400 sm:w-16" />
            <h2 className="font-display text-lg font-medium tracking-tight text-white/80 sm:text-2xl">Aspiring AI/ML Engineer</h2>
          </motion.div>
          <motion.p variants={reveal} className="mt-5 max-w-xl text-sm leading-7 text-slate-300/65 sm:text-base sm:leading-8">
            I&apos;m studying computer science at KPGU and exploring how thoughtful software and machine learning can become useful tools people can reach on the web.
          </motion.p>

          <motion.div variants={reveal} className="mt-8 flex flex-col gap-3 min-[430px]:flex-row sm:mt-10">
            <a href="#projects" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-cyan-200/25 bg-cyan-100/[0.09] px-5 text-sm font-semibold text-cyan-50 shadow-[0_0_36px_rgba(34,211,238,0.08)] transition duration-300 hover:border-cyan-100/50 hover:bg-cyan-100/[0.14] hover:shadow-[0_0_42px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
              Explore projects <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-5 text-sm font-medium text-white/70 transition duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50">
              Contact me <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>
          <motion.div variants={reveal} className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
            <span className="relative flex h-2 w-2 shrink-0"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-30" /><span className="relative h-2 w-2 rounded-full bg-emerald-300" /></span>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/35">Currently exploring</p>
            <span className="h-3 w-px bg-white/10" />
            <p className="text-xs text-white/60">Python <span className="text-cyan-300/60">/</span> ML foundations <span className="text-cyan-300/60">/</span> interface design</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : 0.98 }}
          animate={introComplete ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.08, ease }}
          className="relative mx-auto w-full max-w-[510px] lg:ml-auto"
          aria-hidden="true"
        >
          <div className="absolute -inset-8 rounded-full bg-blue-500/[0.055] blur-3xl sm:-inset-14" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/[0.09] bg-[#080d18]/65 p-4 shadow-[0_32px_100px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:rounded-[2.25rem] sm:p-6">
            <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(121,170,255,.075),transparent_36%,transparent_68%,rgba(129,92,255,.055))]" />
            <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-4">
              <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-100/[0.06] text-cyan-200"><BrainCircuit className="h-4 w-4" /></span><span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">Curiosity / Systems</span></div>
              <Sparkles className="h-4 w-4 text-violet-200/55" />
            </div>

            <div className="relative mx-auto my-2 grid aspect-square w-full max-w-[330px] place-items-center sm:my-4">
              <span className="hero-crosshair hero-crosshair-a" />
              <span className="hero-crosshair hero-crosshair-b" />
              <span className="absolute right-[3%] top-[8%] font-mono text-[8px] tracking-[0.18em] text-cyan-100/30">SYS.01 / ACTIVE</span>
              <motion.div className="absolute inset-[8%] rounded-full border border-cyan-100/[0.09]" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 78, repeat: Infinity, ease: "linear" }} />
              <motion.div className="absolute inset-[19%] rounded-full border border-dashed border-violet-100/[0.11]" animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 98, repeat: Infinity, ease: "linear" }} />
              <div className="absolute inset-[29%] rounded-full bg-[radial-gradient(circle,rgba(54,116,206,.22),rgba(25,55,107,.11)_48%,transparent_72%)]" />
              <motion.div className="absolute h-24 w-24 rounded-full bg-cyan-400/[0.12] blur-2xl sm:h-32 sm:w-32" animate={reduceMotion ? undefined : { opacity: [0.48, 0.72, 0.48], scale: [0.92, 1.08, 0.92] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
              <div className="relative grid h-20 w-20 place-items-center rounded-[1.6rem] border border-cyan-100/20 bg-[#0b1626]/90 text-cyan-100 shadow-[0_0_55px_rgba(56,189,248,0.13),inset_0_0_25px_rgba(56,189,248,0.04)] sm:h-24 sm:w-24">
                <Code2 className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.35} />
              </div>
              <div className="absolute left-[9%] top-[23%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(165,243,252,.9)]" />
              <div className="absolute right-[12%] top-[35%] h-1.5 w-1.5 rounded-full bg-violet-200 shadow-[0_0_12px_rgba(221,214,254,.8)]" />
              <div className="absolute bottom-[18%] left-[28%] h-1.5 w-1.5 rounded-full bg-blue-200 shadow-[0_0_12px_rgba(191,219,254,.8)]" />
              <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 300 300" fill="none"><path d="M70 86 150 150 228 112M150 150 100 225" stroke="url(#hero-lines)" strokeWidth="1" strokeDasharray="3 7"/><defs><linearGradient id="hero-lines" x1="70" y1="86" x2="228" y2="225" gradientUnits="userSpaceOnUse"><stop stopColor="#67e8f9"/><stop offset="1" stopColor="#c4b5fd"/></linearGradient></defs></svg>
              <span className="absolute left-0 top-[18%] rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/40">Learn</span>
              <span className="absolute bottom-[12%] right-[2%] rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/40">Build</span>
            </div>

            <div className="relative grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 text-center">
              {["AI / ML", "Software", "The Web"].map((label, index) => <div key={label} className="border-r border-white/[0.06] last:border-0"><p className="mb-1 text-[8px] uppercase tracking-[0.18em] text-white/30">0{index + 1}</p><p className="text-[10px] font-medium tracking-wide text-white/65 sm:text-xs">{label}</p></div>)}
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-white/35 transition hover:text-white/70" aria-label="Scroll to About">
        Scroll to explore <span className="h-8 w-px bg-gradient-to-b from-cyan-200/60 to-transparent" />
      </a>
    </section>
  );
}

