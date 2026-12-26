"use client";

import { motion } from "framer-motion";
import {
  Layers,
  BrainCircuit,
  BarChart3,
  Binary,
  Wrench,
  Sparkles,
} from "lucide-react";
import { CORE_INTERESTS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { LinkedInCard } from "@/components/ui/LinkedInCard";

const ICONS = [
  <Layers key="layers" size={18} />,
  <BrainCircuit key="brain" size={18} />,
  <BarChart3 key="chart" size={18} />,
  <Binary key="binary" size={18} />,
  <Wrench key="wrench" size={18} />,
  <Sparkles key="sparkles" size={18} />,
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border bg-surface/55 theme-surface"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="The Story"
              title="Engineering mindset paired with"
              emphasis="thoughtful"
              titleAfter="product craft."
              className="mb-6 sm:mb-8"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45 }}
              className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed"
            >
              <p>
                I am a B.Tech Computer Science and Engineering (Data Science)
                student at Kazi Nazrul University, passionate about building
                scalable web applications, intelligent software solutions,
                modern user experiences, and AI-powered applications.
              </p>
              <p>
                I enjoy turning complex problem statements into clean, reliable
                software — from modular Flask &amp; RBAC backends like{" "}
                <strong className="font-semibold text-text-primary">
                  UniversityOS
                </strong>{" "}
                to full-stack platforms like{" "}
                <strong className="font-semibold text-text-primary">
                  Monastery360
                </strong>{" "}
                and ML-driven disaster-risk exploration.
              </p>
              <p>
                My development philosophy centers on clarity, accessibility,
                adaptable design systems, and continuous hands-on learning
                through real repositories and problem solving.
              </p>
            </motion.div>

            <LinkedInCard />
          </div>

          {/* Core Interests Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CORE_INTERESTS.map((interest, idx) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.38, delay: idx * 0.04 }}
              >
                <Card spotlight interactive className="h-full p-5 sm:p-6">
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-accent/20 text-accent flex items-center justify-center mb-4">
                    {ICONS[idx]}
                  </div>
                  <h3 className="text-base font-semibold text-text-primary mb-1.5">
                    {interest.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {interest.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
