"use client";

import type { KeyboardEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  GitBranch,
  Send,
  Sparkles,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  live?: string;
  gradient: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

function NexusPreview({ large = false }: { large?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-cyan-300/10 bg-[#0b1020]/90 p-3", large ? "h-[180px] sm:h-[220px] sm:p-5" : "h-[116px] sm:h-[124px]")}>
      <motion.div
        className="absolute -right-8 -top-14 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ x: [0, -12, 0], y: [0, 10, 0], scale: [1, 1.18, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative flex items-center gap-2 border-b border-white/10 pb-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-300/15 text-cyan-200">
          <Bot className="h-3.5 w-3.5" />
        </div>
        <span className="text-[10px] font-semibold tracking-[0.16em] text-white/80">NEXUS AI</span>
        <span className="ml-auto flex items-center gap-1 text-[9px] text-emerald-300/80">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> READY
        </span>
      </div>
      <div className="relative mt-2.5 flex flex-col gap-1.5">
        <motion.div
          initial={{ opacity: 0.65, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-fit max-w-[72%] rounded-xl rounded-tl-sm border border-white/5 bg-white/[0.07] px-2.5 py-1.5 text-[9px] text-slate-200/80"
        >
          Ask a question to get started...
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, x: 7 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="ml-auto flex w-fit max-w-[72%] items-center gap-1.5 rounded-xl rounded-tr-sm border border-cyan-300/15 bg-cyan-300/10 px-2.5 py-1.5 text-[9px] text-cyan-100/90"
        >
          <Sparkles className="h-3 w-3" /> Let&apos;s explore an idea
        </motion.div>
      </div>
      <div className="absolute bottom-2.5 left-3 right-3 flex h-5 items-center rounded-md border border-white/10 bg-white/[0.035] px-2 text-[8px] text-white/30">
        Write a message <span className="ml-auto flex h-3.5 w-3.5 items-center justify-center rounded bg-cyan-300/20 text-cyan-200"><Send className="h-2 w-2" /></span>
      </div>
    </div>
  );
}

function VisualFlowPreview({ large = false }: { large?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-violet-300/15 bg-[#100d20] p-3", large ? "h-[180px] sm:h-[220px] sm:p-5" : "h-[116px] sm:h-[124px]")}>
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(167,139,250,.14)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,.14)_1px,transparent_1px)] [background-size:20px_20px]" />
      <motion.div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative mb-2 flex items-center gap-2"><Workflow className="h-3.5 w-3.5 text-fuchsia-200" /><span className="text-[9px] font-semibold tracking-[0.14em] text-violet-100/80">VISUALFLOW <span className="text-fuchsia-300">/</span> LIVE WORKSPACE</span><span className="ml-auto rounded-full border border-lime-300/20 bg-lime-300/10 px-2 py-0.5 text-[7px] tracking-wider text-lime-200">SYNCED</span></div>
      <div className={cn("relative grid grid-cols-3 gap-1.5", large ? "h-[132px] sm:h-[158px] sm:gap-3" : "h-[76px]")}>
        <div className="rounded-lg border border-sky-300/15 bg-[#080b17]/80 p-2"><div className="mb-2 flex items-center gap-1"><span className="h-1 w-1 rounded-full bg-fuchsia-300"/><span className="text-[6px] tracking-widest text-white/35">CODE</span></div><div className="space-y-1 font-mono text-[7px] leading-none"><p className="text-violet-200">If score &gt; 0</p><p className="pl-1 text-sky-200/80">Display result</p><p className="text-fuchsia-200/70">Else</p></div></div>
        <div className="relative flex flex-col items-center justify-center gap-1 rounded-lg border border-fuchsia-300/15 bg-[#130c22]/80 p-1"><span className="absolute -left-2 top-1/2 h-px w-3 bg-fuchsia-300/40"/><span className="absolute -right-2 top-1/2 h-px w-3 bg-sky-300/40"/><div className="rounded-md border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-[7px] text-sky-100">START</div><div className="h-2 w-px bg-fuchsia-300/60"/><div className="rounded-lg border border-fuchsia-300/35 bg-fuchsia-300/10 px-2 py-1.5 text-[7px] text-fuchsia-100">score &gt; 0?</div><div className="flex items-center gap-1 text-[6px] text-lime-200"><GitBranch className="h-2 w-2"/> BRANCH</div></div>
        <div className="rounded-lg border border-amber-300/15 bg-[#100d17]/80 p-2"><div className="mb-2 text-[6px] tracking-widest text-white/35">ALGORITHM</div><div className="space-y-1 font-mono text-[7px] leading-none text-amber-100/70"><p>01 Start</p><p>02 Check score</p><p>03 Show result</p></div></div>
      </div>
    </div>
  );
}
export function ProjectPreview({ title, large = false }: { title: string; large?: boolean }) {
  return title === "Nexus AI" ? <NexusPreview large={large} /> : <VisualFlowPreview large={large} />;
}

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const isNexus = project.title === "Nexus AI";
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div
      layoutId={`featured-project-${project.title}`}
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -7, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} project details`}
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#10121b]/90 text-left shadow-[0_18px_50px_rgba(0,0,0,0.18)]",
        "cursor-pointer transition-[border-color,box-shadow] duration-500 hover:border-accent/40 hover:shadow-[0_24px_70px_rgba(99,102,241,0.15)]"
      )}
    >
      <div className={cn("pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100", project.gradient)} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-[70px]"
        animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: isNexus ? 7 : 9, ease: "easeInOut", repeat: Infinity, delay: index * 0.3 }}
      />

      <div className="relative z-10 flex h-full flex-col p-4 sm:p-5">
        <ProjectPreview title={project.title} />

        <div className="mb-2 mt-3 flex min-h-[22px] flex-wrap items-center gap-1.5">
          {isNexus && <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-cyan-100/80">ACADEMIC PROJECT</span>}
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech} className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent/90">{tech}</span>
          ))}
          {project.tech.length > 3 && <span className="text-[10px] text-muted">+{project.tech.length - 3}</span>}
        </div>

        <h3 className="mb-1.5 text-xl font-display font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
          {project.title}
        </h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">{project.description}</p>

        <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">Explore project</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:text-accent">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
