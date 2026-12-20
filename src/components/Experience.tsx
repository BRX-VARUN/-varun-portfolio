"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTouchInput } from "@/lib/useTouchInput";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";

type Project = {
  id: string;
  title: string;
  eyebrow: string;
  tag: string;
  description: string;
  accent: string;
  sections: { title: string; body?: string; items?: string[] }[];
  links?: { label: string; href: string }[];
  stack?: string[];
};

const projects: Project[] = [
  {
    id: "aiml",
    title: "AI/ML Learning",
    eyebrow: "Learning journey · Tejas KP AI Software",
    tag: "AI / ML",
    description:
      "Building a strong foundation in artificial intelligence and machine learning as I work toward becoming an AI/ML engineer.",
    accent: "from-indigo-500/20 via-violet-500/10 to-transparent",
    sections: [
      {
        title: "What I’m working toward",
        body: "I want to understand how machine learning systems learn from data, how to evaluate their results, and how to turn useful AI ideas into tools people can actually use.",
      },
      {
        title: "My learning approach",
        items: [
          "Build up the core ideas behind AI and machine learning",
          "Practice by applying concepts to small, understandable examples",
          "Pay attention to how a model’s results are tested and improved",
          "Explore ways to make AI capabilities available through web tools",
        ],
      },
      {
        title: "Why this matters to me",
        body: "My long-term aim is to become an AI/ML engineer. I’m especially interested in the point where machine learning meets web development, so that useful AI features can be reached through a simple browser experience.",
      },
    ],
    links: [{ label: "Tejas KP AI Software", href: "https://tejaskpaisoftware.com/" }],
  },
  {
    id: "nexus-ai",
    title: "Nexus AI",
    eyebrow: "Academic project",
    tag: "AI Chatbot",
    description:
      "A straightforward AI chatbot made as an academic project. It gives users a chat interface where they can ask questions and receive AI-generated responses.",
    accent: "from-cyan-500/20 via-blue-500/10 to-transparent",
    sections: [
      {
        title: "The idea",
        body: "Nexus AI explores a familiar way to interact with artificial intelligence: ask a question in a conversation and get a response in the same place. The project keeps the experience centered on the conversation instead of adding unnecessary complexity.",
      },
      {
        title: "How the experience works",
        items: [
          "The user enters a question in the chat",
          "The question is sent for an AI-generated response",
          "The response appears in the conversation so the user can continue asking questions",
        ],
      },
      {
        title: "What the project explores",
        body: "The project brings together a clear chat interface and AI responses. It was a chance to explore how people can communicate with an AI tool through a simple, familiar web experience.",
      },
    ],
  },
  {
    id: "visualflow",
    title: "VisualFlow Studio",
    eyebrow: "Personal project · Visual programming workspace",
    tag: "Code ↔ Flowchart ↔ Algorithm",
    description:
      "A browser-based visual programming workspace where code, flowcharts, and numbered algorithms are three editable views of the same program.",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    sections: [
      {
        title: "One program, three editable views",
        body: "VisualFlow Studio uses one shared statement tree as its intermediate representation. Editing code updates the flowchart and algorithm; editing the algorithm updates the other views; and changing the flowchart updates both text views. The view being edited stays untouched while its sibling views regenerate, so your cursor and in-progress text aren’t constantly rewritten.",
      },
      {
        title: "Flowchart editing",
        items: [
          "Draws 30 flowchart symbols, including decisions, loops, data, storage, and connectors",
          "Edit a node’s meaning, label, or symbol; insert, duplicate, move, and delete statements",
          "Pan and zoom around the canvas, with layout recalculated from the program structure",
          "Keeps the last valid diagram visible while text contains a parse error",
        ],
      },
      {
        title: "Run and step through programs",
        body: "The Code view supports the project’s pseudocode, JavaScript, and a working subset of Python. Programs can take queued input, run with output and variable results, or step through execution. During a step-through, the active source line and matching flowchart node are highlighted. Errors point back to the line that caused them.",
      },
      {
        title: "Project analysis and export",
        items: [
          "Includes project tools for exploring source folders and ZIP files, with data-flow and entity-relationship diagrams",
          "Exports code and algorithms as text, flowcharts as SVG or PNG, and source in Python, JavaScript/TypeScript, Java, Dart, and C++",
          "Runs locally from a small static app, with no npm install or build step required",
        ],
      },
      {
        title: "Implementation",
        body: "The app is built from classic JavaScript files with HTML and CSS. Its parser, generator, shared program model, layout engine, renderer, editor, and runner are separated into focused modules.",
      },
    ],
    stack: ["JavaScript", "HTML", "CSS", "Python", "SVG"],
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Experience() {
  const touchInput = useTouchInput();
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const activeProject = activeIndex === null ? null : projects[activeIndex];

  const moveProject = useCallback((direction: -1 | 1) => {
    if (activeIndex === null) return;
    const nextIndex = activeIndex + direction;
    if (nextIndex < 0 || nextIndex >= projects.length) {
      setActiveIndex(null);
      return;
    }
    setActiveIndex(nextIndex);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") moveProject(1);
      if (event.key === "ArrowLeft") moveProject(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, moveProject]);

  const handleDetailWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    const atBottom = element.scrollTop + element.clientHeight >= element.scrollHeight - 4;
    const atTop = element.scrollTop <= 1;
    const scrollingForward = event.deltaY > 0 && atBottom;
    const scrollingBack = event.deltaY < 0 && atTop;

    if (scrollingForward || scrollingBack) {
      event.preventDefault();
      moveProject(scrollingForward ? 1 : -1);
    }
  };

  return (
    <section id="experience" ref={sectionRef} className="relative scroll-mt-20 py-24 sm:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/60 sm:text-xs">Journey / 02</p>
          <h2 className="section-heading mb-4">Learning <span className="text-white/35">in practice.</span></h2>
          <p className="section-subheading">
            Learning AI/ML and building toward useful AI-powered web tools
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-white/[0.07] md:left-8">
            <motion.div className="w-full bg-accent origin-top" style={{ height: lineHeight }} />
          </div>

          <div className="space-y-8 md:space-y-10">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="relative pl-8 md:pl-20"
              >
                <div className="absolute left-[-4px] md:left-[28px] top-8 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-background" />
                <motion.button
                  layoutId={touchInput ? undefined : `learning-project-${project.id}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative block w-full overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#090e19]/70 p-5 text-left shadow-[0_22px_65px_rgba(0,0,0,.15)] backdrop-blur-none ${touchInput ? "" : "sm:backdrop-blur-lg transition-[border-color,background-color] hover:border-cyan-100/20 hover:bg-[#0b1220]/85"} sm:rounded-[2rem] sm:p-7 md:p-8 ${activeIndex === index ? "invisible" : ""}`}
                  whileHover={touchInput ? undefined : { y: -3 }}
                  whileTap={touchInput ? undefined : { scale: 0.99 }}
                  aria-label={`Open details for ${project.title}`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-70`} />
                  <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                        {index === 0 ? <BrainCircuit className="h-5 w-5" /> : <Code2 className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{project.eyebrow}</p>
                        <h3 className="text-xl font-display font-bold text-foreground md:text-2xl">{project.title}</h3>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{project.description}</p>
                      </div>
                    </div>
                    <span className="ml-16 inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent sm:ml-4">
                      Explore project <ArrowUpRight className={touchInput ? "h-4 w-4" : "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"} />
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            className={`fixed inset-0 z-[120] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-none sm:items-center sm:bg-slate-950/55 sm:p-5 ${touchInput ? "" : "sm:backdrop-blur-xl"} md:p-8`}
            initial={touchInput ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: touchInput ? 0.18 : 0.28 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveIndex(null);
            }}
            role="presentation"
          >
            <motion.article
              key={activeProject.id}
              layoutId={touchInput ? undefined : `learning-project-${activeProject.id}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${activeProject.id}-title`}
              initial={touchInput ? { opacity: 0, y: 12 } : { opacity: 0.65, y: 70, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={touchInput ? { opacity: 0, y: 8 } : { opacity: 0, y: 60, scale: 0.96 }}
              transition={touchInput ? { type: "tween", duration: 0.18 } : { type: "spring", stiffness: 250, damping: 28, mass: 0.8 }}
              className="relative flex h-[100dvh] w-full max-w-4xl origin-bottom flex-col overflow-hidden rounded-t-[2rem] border border-white/10 bg-background pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] shadow-[0_30px_120px_rgba(0,0,0,0.65)] sm:h-[min(84dvh,820px)] sm:rounded-[2rem] sm:pb-0 sm:pt-0"
            >
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeProject.accent}`} />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-accent/15 blur-[90px]"
                animate={reduceMotion || touchInput ? undefined : { x: [0, -55, 0], y: [0, 45, 0], scale: [1, 1.15, 1] }}
                transition={reduceMotion || touchInput ? undefined : { duration: 9, ease: "easeInOut", repeat: Infinity }}
              />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-52 -left-32 h-[28rem] w-[28rem] rounded-full border border-accent/10"
                animate={reduceMotion || touchInput ? undefined : { rotate: 360, scale: [1, 1.08, 1] }}
                transition={reduceMotion || touchInput ? undefined : { rotate: { duration: 36, ease: "linear", repeat: Infinity }, scale: { duration: 7, ease: "easeInOut", repeat: Infinity } }}
              />
              <header className="relative flex items-start justify-between gap-5 border-b border-border/70 px-6 pb-5 pt-7 sm:px-9 sm:pb-6 sm:pt-9">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{activeProject.eyebrow}</p>
                  <h3 id={`${activeProject.id}-title`} className="text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">{activeProject.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{activeProject.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card/70 text-muted transition hover:bg-card hover:text-foreground"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              <motion.div
                key={`${activeProject.id}-body`}
                data-lenis-prevent-wheel
                data-lenis-prevent-touch
                onWheel={handleDetailWheel}
                className="relative min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 py-6 sm:px-9 sm:py-8"
                initial={touchInput ? { opacity: 0, y: 8 } : { opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={touchInput ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={touchInput ? { duration: 0.2 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="space-y-8 pb-2">
                  {activeProject.sections.map((section, sectionIndex) => (
                    <motion.section
                      key={section.title}
                      initial={touchInput ? false : { opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.08 + sectionIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-xs font-bold tabular-nums text-accent">0{sectionIndex + 1}</span>
                        <h4 className="text-lg font-semibold text-foreground sm:text-xl">{section.title}</h4>
                      </div>
                      {section.body && <p className="max-w-3xl pl-8 leading-relaxed text-muted">{section.body}</p>}
                      {section.items && (
                        <ul className="mt-1 space-y-3 pl-8">
                          {section.items.map((item) => (
                            <li key={item} className="flex gap-3 leading-relaxed text-muted">
                              <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.section>
                  ))}

                  {activeProject.stack && (
                    <section>
                      <h4 className="mb-3 text-lg font-semibold text-foreground">Built with</h4>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.stack.map((item) => (
                          <span key={item} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm text-accent">{item}</span>
                        ))}
                      </div>
                    </section>
                  )}

                  {activeProject.links && (
                    <div className="flex flex-wrap gap-3 border-t border-border/70 pt-5">
                      {activeProject.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition hover:bg-accent/20"
                        >
                          {link.label}<ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>

              <footer className="relative flex items-center justify-between border-t border-border/70 px-6 py-4 sm:px-9">
                <span className="text-xs text-muted">{activeIndex + 1} / {projects.length}<span className="hidden sm:inline"> · Scroll to continue</span></span>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => moveProject(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/70 text-muted transition hover:text-foreground" aria-label="Previous project">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  {activeIndex < projects.length - 1 ? (
                    <button type="button" onClick={() => moveProject(1)} className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-white transition hover:bg-accent-hover" aria-label="Next project">
                      Next <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button type="button" onClick={() => setActiveIndex(null)} className="inline-flex h-9 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-white transition hover:bg-accent-hover">
                      Close <ArrowDown className="h-4 w-4 rotate-180" />
                    </button>
                  )}
                </div>
              </footer>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

