"use client";

import { motion } from "framer-motion";
import { Braces, Code2, Cpu, FileCode2, GitBranch, Globe2, Terminal } from "lucide-react";

const groups = [
  {
    title: "Languages",
    skills: [
      { name: "C", icon: Code2, color: "text-sky-200" },
      { name: "Java", icon: Code2, color: "text-orange-200" },
      { name: "Python", icon: Terminal, color: "text-blue-200" },
      { name: "JavaScript / TypeScript", icon: FileCode2, color: "text-amber-200" },
    ],
  },
  {
    title: "Web",
    skills: [
      { name: "HTML", icon: Braces, color: "text-orange-200" },
      { name: "React / Next.js", icon: Globe2, color: "text-cyan-200" },
      { name: "Node.js", icon: Cpu, color: "text-emerald-200" },
    ],
  },
  {
    title: "Workflow",
    skills: [{ name: "Git / GitHub", icon: GitBranch, color: "text-violet-200" }],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          <motion.div variants={reveal} className="mb-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/60 sm:mb-14 sm:text-xs"><span className="h-px w-8 bg-cyan-300/50" />About / 01</motion.div>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <motion.div variants={reveal} className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0a101c]/65 p-6 shadow-[0_28px_80px_rgba(0,0,0,.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-400/[0.08] blur-3xl" />
              <div className="relative">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-white/35">The person behind the code</p>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Curious by <span className="text-cyan-200">design.</span></h2>
                <p className="mt-6 text-sm leading-7 text-slate-300/70 sm:text-base sm:leading-8">I&apos;m pursuing a Diploma in Computer Science and Engineering at Drs. Kiran and Pallavi Patel Global University in Vadodara. I&apos;m working toward AI/ML engineering by learning the foundations and putting them into practice.</p>
                <p className="mt-4 text-sm leading-7 text-slate-300/70 sm:text-base sm:leading-8">I&apos;m especially interested in software that makes complex ideas easier to use—from thoughtful web experiences to useful AI tools.</p>
                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6">
                  <div><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">Studying</p><p className="mt-2 text-sm font-medium text-white/75">Computer Science</p></div>
                  <div><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/30">Based at</p><p className="mt-2 text-sm font-medium text-white/75">KPGU · Vadodara</p></div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={reveal} className="rounded-[1.75rem] border border-white/[0.07] bg-white/[0.018] p-5 backdrop-blur-md sm:rounded-[2rem] sm:p-8 lg:p-9">
              <div className="mb-6 flex items-end justify-between gap-3 border-b border-white/[0.08] pb-5 sm:mb-8">
                <div><p className="text-xs font-medium uppercase tracking-[0.18em] text-white/35">Toolkit</p><h3 className="mt-2 font-display text-2xl font-semibold text-white">Things I&apos;m learning with</h3></div>
                <span className="mb-1 hidden text-[9px] uppercase tracking-[0.2em] text-white/25 sm:block">Languages / Web / Workflow</span>
              </div>
              <div className="space-y-7">
                {groups.map((group, groupIndex) => (
                  <div key={group.title}>
                    <div className="mb-3 flex items-center gap-3"><span className="font-mono text-[10px] text-cyan-200/45">0{groupIndex + 1}</span><h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">{group.title}</h4></div>
                    <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                      {group.skills.map((skill) => (
                        <motion.div key={skill.name} whileHover={{ y: -2, borderColor: "rgba(165,243,252,.22)" }} transition={{ duration: 0.2 }} className="group flex min-h-12 items-center gap-3 rounded-xl border border-white/[0.06] bg-[#070b13]/45 px-3.5 py-2.5">
                          <skill.icon className={`h-4 w-4 shrink-0 ${skill.color} opacity-75 transition-opacity group-hover:opacity-100`} strokeWidth={1.7} />
                          <span className="text-xs font-medium text-white/65 transition-colors group-hover:text-white/90">{skill.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

