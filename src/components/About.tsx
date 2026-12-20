"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Code,
  Braces,
  GitBranch,
  Terminal,
  Globe,
  Cpu,
  FileCode,
} from "lucide-react";

const skills = [
  { name: "Java", icon: Code2, color: "text-orange-400" },
  { name: "Python", icon: Terminal, color: "text-blue-400" },
  { name: "JavaScript/TS", icon: FileCode, color: "text-yellow-400" },
  { name: "React/Next.js", icon: Globe, color: "text-cyan-400" },
  { name: "Node.js", icon: Cpu, color: "text-green-400" },
  { name: "HTML", icon: Braces, color: "text-orange-400" },
  { name: "C", icon: Code, color: "text-indigo-400" },
  { name: "Git/GitHub", icon: GitBranch, color: "text-purple-400" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function About() {
  return (
    <section id="about" className="relative py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          {/* Bio */}
          <div className="space-y-6">
            <motion.h2
              variants={itemVariants}
              className="section-heading"
            >
              About <span className="text-accent">Me</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="section-subheading"
            >
              A Diploma in CSE student working toward a future in AI/ML
              engineering and web-based AI product development.
            </motion.p>
            <motion.p variants={itemVariants} className="text-muted leading-relaxed">
              I&apos;m pursuing a Diploma in Computer Science and Engineering at KPGU in Vadodara. My goal is to grow into an AI/ML engineer by learning the foundations and putting them into practice.
            </motion.p>
            <motion.p variants={itemVariants} className="text-muted leading-relaxed">
              I&apos;m especially interested in making AI useful through web
              tools: experiences people can open in a browser and use to solve
              real problems.
            </motion.p>
          </div>

          {/* Skills Bento Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-4 flex flex-col items-center justify-center gap-3 aspect-square cursor-pointer group"
              >
                <skill.icon
                  className={`w-8 h-8 ${skill.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                />
                <span className="text-xs text-muted text-center font-medium leading-tight">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
