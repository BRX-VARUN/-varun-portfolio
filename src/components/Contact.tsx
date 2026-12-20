"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formState.name}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nFrom: ${formState.name}\nReply to: ${formState.email}`
    );
    setFeedback("Your email app should open with this message ready. Review it there and press Send.");
    window.location.href = `mailto:sutharvarun66@gmail.com?subject=${subject}&body=${body}`;
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com/BRX-VARUN",
      icon: () => (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
    {
      label: "Email",
      href: "mailto:sutharvarun66@gmail.com",
      icon: () => <Mail className="w-5 h-5" />,
    },
  ];

  return (
    <section id="contact" className="relative scroll-mt-20 py-24 sm:py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-200/60 sm:text-xs">Say hello / 05</p>
          <h2 className="section-heading mb-4">Let&apos;s <span className="text-white/35">connect.</span></h2>
          <p className="section-subheading">
            Have a project in mind or just want to say hi? I'd love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 rounded-[1.6rem] border border-white/[0.08] bg-[#090e19]/70 p-5 shadow-[0_24px_70px_rgba(0,0,0,.16)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-10">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className="peer w-full bg-transparent border-b border-border py-3 text-foreground placeholder-transparent focus:outline-none focus:border-accent transition-colors"
                  placeholder="Name"
                  required
                  autoComplete="name"
                />
                <label
                  htmlFor="name"
                  className={`absolute left-0 transition-all duration-300 ${
                    focusedField === "name" || formState.name
                      ? "-top-5 text-xs text-accent"
                      : "top-3 text-muted"
                  }`}
                >
                  Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="peer w-full bg-transparent border-b border-border py-3 text-foreground placeholder-transparent focus:outline-none focus:border-accent transition-colors"
                  placeholder="Email"
                  required
                  autoComplete="email"
                />
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all duration-300 ${
                    focusedField === "email" || formState.email
                      ? "-top-5 text-xs text-accent"
                      : "top-3 text-muted"
                  }`}
                >
                  Email
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className="peer w-full bg-transparent border-b border-border py-3 text-foreground placeholder-transparent focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Message"
                  required
                />
                <label
                  htmlFor="message"
                  className={`absolute left-0 transition-all duration-300 ${
                    focusedField === "message" || formState.message
                      ? "-top-5 text-xs text-accent"
                      : "top-3 text-muted"
                  }`}
                >
                  Message
                </label>
              </div>

              <MagneticButton
                type="submit"
                className="magnetic-btn-primary w-full"
              >
                <span className="flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </span>
              </MagneticButton>
              <p aria-live="polite" className="min-h-5 text-xs leading-relaxed text-cyan-100/60">{feedback}</p>
              <p className="text-xs text-white/35">The form opens your email app; your message is only sent after you press Send there.</p>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center gap-6 rounded-[1.6rem] border border-white/[0.07] bg-white/[0.018] p-5 sm:rounded-[2rem] sm:p-8 lg:p-9"
          >
            <p className="text-muted text-lg">
              A direct line, whenever you need it.
            </p>
            <div className="space-y-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/[0.06] bg-[#070b13]/45 p-4 transition duration-300 hover:border-cyan-100/20 hover:bg-white/[0.035]"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <span className="text-accent"><link.icon /></span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground group-hover:text-accent transition-colors">
                      {link.label}
                    </p>
                    <p className="break-all text-xs text-muted sm:text-sm">{link.href.replace("mailto:", "")}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

