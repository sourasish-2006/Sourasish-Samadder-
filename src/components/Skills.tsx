"use client";

import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: ["C++", "Java", "Python", "JavaScript", "SQL"],
    span: "",
  },
  {
    title: "Web Development",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
    span: "",
  },
  {
    title: "AI / ML / Data",
    skills: [
      "Python",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Machine Learning",
      "Data Science",
    ],
    span: "",
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Firebase"],
    span: "",
  },
  {
    title: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "OOP",
      "Discrete Mathematics",
    ],
    span: "sm:col-span-2 lg:col-span-2",
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 lg:py-32 bg-background-subtle/85 relative border-y border-border-subtle overflow-x-clip theme-surface"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, var(--dot-color) 1.25px, transparent 1.25px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <h2 className="text-[clamp(1.85rem,4.5vw,3.25rem)] font-bold tracking-tighter mb-3 text-foreground">
            TECHNICAL ARSENAL
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted max-w-2xl mx-auto">
            Tools, languages, and frameworks I use to build digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 max-w-6xl mx-auto">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className={`cq-skills-grid group p-5 sm:p-6 lg:p-7 rounded-2xl border border-border-subtle bg-surface-solid/90 backdrop-blur-md shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] hover:border-brand-neon/40 flex flex-col theme-surface ${category.span}`}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base sm:text-lg font-semibold text-brand-neon">
                  {category.title}
                </h3>
                <span className="w-2 h-2 rounded-full bg-brand-neon/40 group-hover:bg-brand-neon transition-colors" />
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="cq-skill-chip px-3 py-1.5 text-xs sm:text-sm font-medium rounded-full bg-surface-chip border border-border-subtle text-foreground-muted group-hover:border-border-strong group-hover:text-foreground transition-colors break-words"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
