"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Code2 as Github, Briefcase as Linkedin, Camera as Instagram, CheckCircle2, AlertCircle } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    // Replace this with your actual Web3Forms access key
    formData.append("access_key", "3c8f47ff-eb9e-4fd7-983c-466287dc459d");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side: Text and Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
                LET&apos;S BUILD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-brand-purple">SOMETHING.</span>
              </h2>
              <p className="text-lg text-foreground/60 mb-12 max-w-md">
                I&apos;m currently looking for new opportunities, hackathon teams, and exciting projects.
                Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
              </p>
            </motion.div>

            <div className="space-y-6">
              <motion.a 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                href="mailto:samaddersourasish2006@gmail.com" 
                className="flex items-center space-x-4 text-foreground/70 hover:text-brand-neon transition-colors w-fit group"
              >
                <div className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center group-hover:border-brand-neon/50 bg-foreground/5">
                  <Mail size={20} />
                </div>
                <span className="text-lg font-medium">Say Hello</span>
              </motion.a>
              
              <div className="flex items-center space-x-4 pt-4">
                {[
                  { icon: <Github size={20} />, href: "https://github.com/sourasish-2006" },
                  { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/sourasish-samadder-48b61432a/" },
                  { icon: <Instagram size={20} />, href: "https://www.instagram.com/lowbatteryhuman_03/" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center text-foreground/70 hover:bg-brand-neon hover:text-background hover:border-brand-neon transition-all duration-300"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard tilt={false} className="p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-neon/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-brand-neon/10 transition-colors duration-700" />

            <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground/70 ml-1">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-brand-neon/50 focus:ring-1 focus:ring-brand-neon/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground/70 ml-1">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-brand-neon/50 focus:ring-1 focus:ring-brand-neon/50 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground/70 ml-1">Message</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={4}
                  placeholder="How can I help you?"
                  className="w-full bg-background/50 border border-foreground/10 rounded-xl px-4 py-3 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-brand-neon/50 focus:ring-1 focus:ring-brand-neon/50 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="w-full py-4 rounded-xl bg-foreground text-background font-bold tracking-wide flex items-center justify-center space-x-2 hover:bg-brand-neon transition-colors group/btn disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "idle" && (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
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

