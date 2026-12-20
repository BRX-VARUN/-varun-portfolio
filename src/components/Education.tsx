"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-24 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/60 sm:text-xs">Education / 04</p>
          <h2 className="section-heading mb-10 sm:mb-14">Learning with <span className="text-white/35">intention.</span></h2>

          <div className="relative max-w-4xl pl-6 sm:pl-10">
            <div className="absolute bottom-8 left-[7px] top-8 w-px bg-gradient-to-b from-cyan-200/50 via-blue-200/15 to-transparent sm:left-[15px]" />
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[1.6rem] border border-white/[0.08] bg-[#090e19]/72 p-5 shadow-[0_26px_80px_rgba(0,0,0,.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-10"
            >
              <span className="absolute -left-[23px] top-9 h-3 w-3 rounded-full border-2 border-cyan-200/80 bg-[#080c16] shadow-[0_0_16px_rgba(103,232,249,.45)] sm:-left-[31px]" />
              <div className="flex flex-col gap-6 sm:flex-row sm:gap-7">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[0.06] text-cyan-100/80 sm:h-14 sm:w-14"><GraduationCap className="h-6 w-6" strokeWidth={1.5} /></div>
                <div className="min-w-0">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-100/55">Currently pursuing</p>
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">Diploma in Computer Science and Engineering</h3>
                  <p className="mt-3 text-sm font-medium text-white/65">Drs. Kiran and Pallavi Patel Global University (KPGU)</p>
                  <p className="mt-2 inline-flex items-center gap-2 text-xs text-white/40"><MapPin className="h-3.5 w-3.5" />Vadodara, Gujarat</p>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300/65">Building a foundation in computer science while working toward AI/ML engineering and exploring useful AI tools for the web.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

