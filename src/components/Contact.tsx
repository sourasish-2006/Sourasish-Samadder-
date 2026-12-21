"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Code2 as Github,
  Briefcase as Linkedin,
  Camera as Instagram,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { GlassCard } from "./GlassCard";

const SOCIALS = [
  {
    label: "GitHub",
    icon: <Github size={20} />,
    href: "https://github.com/sourasish-2006",
  },
  {
    label: "LinkedIn",
    icon: <Linkedin size={20} />,
    href: "https://www.linkedin.com/in/sourasish-samadder-48b61432a/",
  },
  {
    label: "Instagram",
    icon: <Instagram size={20} />,
    href: "https://www.instagram.com/lowbatteryhuman_03/",
  },
];

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);
    // Replace this with your actual Web3Forms access key
    formData.append("access_key", "3c8f47ff-eb9e-4fd7-983c-466287dc459d");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-32 relative overflow-x-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side: Text and Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <h2 className="text-[clamp(2.2rem,6vw,4.5rem)] font-bold tracking-tighter leading-[1.02] mb-5 sm:mb-6 text-foreground">
                LET&apos;S BUILD{" "}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-purple">
                  SOMETHING.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-foreground-muted mb-8 sm:mb-10 max-w-md leading-relaxed">
                I&apos;m currently looking for new opportunities, hackathon
                teams, and exciting projects. Whether you have a question or
                just want to say hi, I&apos;ll try my best to get back to you!
              </p>
            </motion.div>

            <div className="space-y-6">
              <motion.a
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 }}
                href="mailto:samaddersourasish2006@gmail.com"
                className="flex items-center gap-4 text-foreground-muted hover:text-brand-neon transition-colors w-fit group"
              >
                <div className="w-12 h-12 rounded-full border border-border-subtle bg-surface-solid shadow-xs flex items-center justify-center group-hover:border-brand-neon/50 transition-colors theme-surface shrink-0">
                  <Mail size={20} />
                </div>
                <span className="text-base sm:text-lg font-medium">
                  Say Hello
                </span>
              </motion.a>

              <div className="flex items-center gap-3 sm:gap-4 pt-2">
                {SOCIALS.map((social, i) => (
                  <motion.a
                    key={social.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.14 + i * 0.07 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full bg-surface-solid border border-border-subtle shadow-xs flex items-center justify-center text-foreground-muted hover:bg-brand-neon hover:text-[var(--brand-on-primary)] hover:border-brand-neon transition-all duration-300 theme-surface"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <GlassCard
              tilt={false}
              className="p-5 sm:p-8 md:p-10 lg:p-12 relative overflow-hidden group"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[90px] pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                style={{ backgroundColor: "var(--orb-neon)" }}
              />

              <form className="relative z-10 space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground-muted ml-0.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-[var(--bg-input)] border border-border-strong rounded-[var(--border-radius-input)] px-4 py-3 text-sm sm:text-base text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 transition-all theme-surface"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground-muted ml-0.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-[var(--bg-input)] border border-border-strong rounded-[var(--border-radius-input)] px-4 py-3 text-sm sm:text-base text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 transition-all theme-surface"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground-muted ml-0.5"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={4}
                    placeholder="How can I help you?"
                    className="w-full bg-[var(--bg-input)] border border-border-strong rounded-[var(--border-radius-input)] px-4 py-3 text-sm sm:text-base text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-brand-neon focus:ring-2 focus:ring-brand-neon/20 transition-all resize-none theme-surface"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="w-full py-3.5 sm:py-4 rounded-xl bg-foreground text-background font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 hover:bg-brand-neon hover:text-[var(--brand-on-primary)] transition-colors group/btn disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer shadow-sm"
                >
                  {status === "idle" && (
                    <>
                      <span>SEND MESSAGE</span>
                      <Send
                        size={18}
                        className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                      />
                    </>
                  )}
                  {status === "loading" && <span>SENDING...</span>}
                  {status === "success" && (
                    <>
                      <span>SENT SUCCESSFULLY</span>
                      <CheckCircle2 size={18} />
                    </>
                  )}
                  {status === "error" && (
                    <>
                      <span>ERROR TRYING TO SEND</span>
                      <AlertCircle size={18} />
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
