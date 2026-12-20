"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTouchInput } from "@/lib/useTouchInput";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Check,
  Layers3,
  X,
} from "lucide-react";
import ProjectCard, { ProjectPreview } from "./ProjectCard";

type Project = {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tech: string[];
  gradient: string;
  accent: string;
  github?: string;
  live?: string;
  sections: { title: string; text?: string; items?: string[] }[];
};

const projects: Project[] = [
  {
    title: "Nexus AI",
    category: "Academic project",
    description:
      "An academic AI chatbot project with a simple conversational interface for asking questions and receiving AI-generated responses.",
    longDescription:
      "Nexus AI explores a familiar way to interact with artificial intelligence: ask a question in a conversation and get a response in the same place. The project focuses on keeping the experience clear and centered on the conversation, giving users a straightforward way to continue asking questions.",
    tech: [],
    gradient: "bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10",
    accent: "text-cyan-300",
    sections: [
      {
        title: "The idea",
        text: "Nexus AI explores a familiar way to interact with artificial intelligence: ask a question in a conversation and get a response in the same place. The experience stays focused on the conversation instead of adding unnecessary complexity.",
      },
      {
        title: "How it works",
        items: [
          "The user enters a question in the chat interface.",
          "The question is sent for an AI-generated response.",
          "The response appears in the conversation, ready for a follow-up question.",
        ],
      },
      {
        title: "What I explored",
        text: "The project brings together a clear chat interface and AI responses. It was an opportunity to explore how people can interact with an AI tool through a simple, familiar experience.",
      },
    ],
  },
  {
    title: "VisualFlow Studio",
    category: "Visual programming workspace",
    description:
      "A visual programming workspace where code, flowcharts, and numbered algorithms stay in sync as three editable views of one program.",
    longDescription:
      "VisualFlow Studio is a browser-based programming workspace built around a shared statement tree. Edit pseudocode, the flowchart, or the numbered algorithm and the other views update from the same program model. It supports 30 flowchart symbols, direct diagram editing, pseudocode and JavaScript/Python run modes, queued input, line-aware errors, and step-through execution that highlights the matching flowchart node.",
    tech: ["JavaScript", "HTML", "CSS", "Python", "SVG"],
    gradient: "bg-gradient-to-br from-emerald-500/10 via-transparent to-teal-500/10",
    accent: "text-emerald-300",
    live: "https://brx-varun.github.io/-visualflow-studio/",
    github: "https://github.com/BRX-VARUN/-visualflow-studio",
    sections: [
      {
        title: "One program, three editable views",
        text: "The app uses one shared statement tree as its intermediate representation. Edit code, the flowchart, or the numbered algorithm and the other views update from that same model. The view you are typing in stays untouched, preserving in-progress text and cursor position.",
      },
      {
        title: "Build and edit flowcharts",
        items: [
          "Draws 30 flowchart symbols, covering decisions, loops, data, storage, and connectors.",
          "Edit a node’s meaning, label, and symbol; insert, duplicate, move, or delete statements.",
          "Pan and zoom around the canvas while layout recalculates from the program structure.",
          "Keeps the last valid diagram visible while edited text has a parse error.",
        ],
      },
      {
        title: "Run and step through code",
        text: "The Code view supports pseudocode, JavaScript, and a working subset of Python. Programs can use queued input, show output and variable values, or run step by step. During a step-through, the active source line and matching flowchart node are highlighted, and errors point back to the line that caused them.",
      },
      {
        title: "Explore and export projects",
        items: [
          "Includes source-folder and ZIP exploration, plus data-flow and entity-relationship diagrams.",
          "Exports text, SVG, PNG, and source code in Python, JavaScript/TypeScript, Java, Dart, and C++.",
          "Runs locally as a static app with no npm install or build step.",
        ],
      },
    ],
  },
];

export default function Projects() {
  const touchInput = useTouchInput();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const selected = selectedProject === null ? null : projects[selectedProject];

  const moveProject = useCallback((direction: -1 | 1) => {
    if (selectedProject === null) return;
    const next = selectedProject + direction;
    if (next < 0 || next >= projects.length) {
      setSelectedProject(null);
      return;
    }
    setSelectedProject(next);
  }, [selectedProject]);

  useEffect(() => {
    if (selectedProject === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
      if (event.key === "ArrowRight") moveProject(1);
      if (event.key === "ArrowLeft") moveProject(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, moveProject]);

  return (
    <section id="projects" className="relative scroll-mt-20 py-24 sm:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-end justify-between gap-6 sm:mb-14"
        >
          <div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/60 sm:text-xs">Selected work / 03</p><h2 className="section-heading">Projects <span className="text-white/35">&amp; experiments</span></h2><p className="section-subheading mt-4">A pair of projects exploring AI conversations and visual programming.</p></div>
          <span className="mb-2 hidden font-mono text-[10px] tracking-[0.2em] text-white/25 lg:block">02 PROJECTS</span>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-[340px] lg:gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onClick={() => setSelectedProject(index)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && selectedProject !== null && (
          <motion.div
            className={`fixed inset-0 z-[120] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-none sm:items-center sm:bg-slate-950/65 sm:p-5 ${touchInput ? "" : "sm:backdrop-blur-xl"} md:p-8`}
            initial={touchInput ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: touchInput ? 0.18 : 0.28 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.div
              key={selected.title}
              layoutId={touchInput ? undefined : `featured-project-${selected.title}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="featured-project-title"
              initial={touchInput ? { opacity: 0, y: 12 } : { opacity: 0.72, y: 64, scale: 0.96, rotateX: 5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={touchInput ? { opacity: 0, y: 8 } : { opacity: 0, y: 52, scale: 0.97, rotateX: -3 }}
              transition={touchInput ? { type: "tween", duration: 0.18 } : { type: "spring", stiffness: 220, damping: 26, mass: 0.8 }}
              className="relative flex h-[100dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[1.5rem] border border-white/10 bg-[#0c0e16] pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] shadow-[0_30px_140px_rgba(0,0,0,0.72)] sm:h-[min(88dvh,900px)] sm:rounded-[2rem] sm:pb-0 sm:pt-0"
              style={touchInput ? undefined : { transformPerspective: 1400 }}
            >
              <div className={selected.gradient + " pointer-events-none absolute inset-0 opacity-80"} />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-[100px]"
                animate={touchInput ? undefined : { x: [0, -40, 0], y: [0, 30, 0], scale: [0.9, 1.18, 0.9] }}
                transition={touchInput ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

              <header className="relative flex shrink-0 items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-8 sm:py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white/70">
                    <Layers3 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/40">Project showcase</p>
                    <p className="text-xs font-medium text-white/75">{String(selectedProject + 1).padStart(2, "0")} <span className="text-white/30">/ {String(projects.length).padStart(2, "0")}</span></p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition hover:rotate-90 hover:border-white/25 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.title + "-content"}
                  data-lenis-prevent-wheel
                  data-lenis-prevent-touch
                  initial={touchInput ? { opacity: 0, y: 8 } : { opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={touchInput ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={touchInput ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(5px)" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
                >
                  <div className="grid min-h-full lg:grid-cols-[0.88fr_1.12fr]">
                    <aside className="relative flex flex-col justify-center border-b border-white/[0.08] p-5 sm:p-8 lg:sticky lg:top-0 lg:h-fit lg:min-h-full lg:border-b-0 lg:border-r">
                      <motion.div
                        initial={touchInput ? { opacity: 0 } : { opacity: 0, scale: 0.94, rotateY: -7 }}
                        animate={touchInput ? { opacity: 1 } : { opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                        style={touchInput ? undefined : { transformPerspective: 900 }}
                        className="relative"
                      >
                        <ProjectPreview title={selected.title} large />
                        <motion.div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl border border-white/[0.06]"
                          animate={touchInput ? undefined : { opacity: [0.25, 0.65, 0.25], scale: [0.985, 1.015, 0.985] }}
                          transition={touchInput ? undefined : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </motion.div>
                      {selected.tech.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {selected.tech.map((technology, index) => (
                            <motion.span
                              key={technology}
                              initial={touchInput ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.12 + index * 0.05 }}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/70"
                            >
                              {technology}
                            </motion.span>
                          ))}
                        </div>
                      )}
                      <div className="mt-5 flex items-center gap-2 text-xs text-white/45">
                        <span className={`h-1.5 w-1.5 rounded-full bg-current ${selected.accent}`} />
                        {selected.category}
                      </div>
                      {(selected.live || selected.github) && (
                        <div className="mt-6 flex flex-wrap gap-2">
                          {selected.live && <a href={selected.live} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-200"><ExternalLink className="h-3.5 w-3.5" /> Open live site</a>}
                          {selected.github && <a href={selected.github} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/10"><GitBranch className="h-3.5 w-3.5" /> GitHub repo</a>}
                        </div>
                      )}
                    </aside>

                    <main className="p-5 sm:p-8 lg:p-10">
                      <motion.p
                        initial={touchInput ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 }}
                        className={`mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] ${selected.accent}`}
                      >
                        Selected work <span className="text-white/25">/ 2026</span>
                      </motion.p>
                      <motion.h3
                        id="featured-project-title"
                        initial={touchInput ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
                        animate={touchInput ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="text-4xl font-display font-bold tracking-tight text-white sm:text-5xl"
                      >
                        {selected.title}<span className={selected.accent}>.</span>
                      </motion.h3>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/70 sm:text-base">{selected.longDescription}</p>

                      <div className="mt-8 space-y-6">
                        {selected.sections.map((section, sectionIndex) => (
                          <motion.section
                            key={section.title}
                            initial={touchInput ? false : { opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 + sectionIndex * 0.08 }}
                          >
                            <div className="mb-2 flex items-center gap-2.5">
                              <span className={`text-[10px] font-bold tabular-nums ${selected.accent}`}>0{sectionIndex + 1}</span>
                              <h4 className="text-sm font-semibold text-white/90 sm:text-base">{section.title}</h4>
                            </div>
                            {section.text && <p className="pl-7 text-xs leading-relaxed text-slate-300/65 sm:text-sm">{section.text}</p>}
                            {section.items && (
                              <ul className="space-y-2 pl-7">
                                {section.items.map((item) => (
                                  <li key={item} className="flex gap-2.5 text-xs leading-relaxed text-slate-300/70 sm:text-sm">
                                    <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${selected.accent}`} />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </motion.section>
                        ))}
                      </div>
                    </main>
                  </div>
                </motion.div>
              </AnimatePresence>

              <footer className="relative flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.08] bg-black/10 px-4 py-3 sm:px-8">
                <div className="flex items-center gap-2">
                  {projects.map((project, index) => (
                    <button
                      key={project.title}
                      type="button"
                      onClick={() => setSelectedProject(index)}
                      className={`h-1 rounded-full transition-all duration-300 ${index === selectedProject ? "w-9 bg-white/80" : "w-3 bg-white/20 hover:bg-white/40"}`}
                      aria-label={`Open ${project.title}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => moveProject(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-white/25 hover:bg-white/5 hover:text-white" aria-label="Previous project">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => moveProject(1)} className="group inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-slate-950 transition hover:bg-white/85">
                    {selectedProject === projects.length - 1 ? "Close showcase" : "Next project"}
                    {selectedProject === projects.length - 1 ? <X className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />}
                  </button>
                </div>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

