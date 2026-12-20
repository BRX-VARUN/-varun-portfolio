"use client";

import { motion } from "framer-motion";

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Java",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "AWS",
  "TensorFlow",
  "PyTorch",
  "scikit-learn",
  "LangChain",
  "Git",
  "Figma",
];

export default function Marquee() {
  return (
    <div className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10" />
      <motion.div
        className="flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {[...techStack, ...techStack].map((tech, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-muted whitespace-nowrap hover:text-accent transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}