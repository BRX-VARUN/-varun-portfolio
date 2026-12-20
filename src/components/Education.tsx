"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="section-heading mb-4">
            <span className="text-accent">Education</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="glass rounded-2xl p-8 gradient-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-accent" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold">
                  Diploma in Computer Science and Engineering (CSE)
                </h3>
                <p className="text-accent font-medium">
                  Drs. Kiran and Pallavi Patel Global University (KPGU)
                </p>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="w-4 h-4" />
                  <span>Vadodara, Gujarat</span>
                </div>
                <p className="text-muted mt-4">
                  Currently pursuing my diploma while building a foundation in
                  computer science. I&apos;m working toward a career in AI/ML
                  engineering and hope to create useful AI tools for the web.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
