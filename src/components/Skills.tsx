"use client";

import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: ["C++", "Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "React", "Next.js", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    title: "AI / ML / Data",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib", "Machine Learning", "Data Science"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Firebase"],
  },
  {
    title: "Core CS",
    skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP", "Discrete Mathematics"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-32 bg-background relative border-y border-foreground/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:24px_24px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">TECHNICAL ARSENAL</h2>
          <p className="text-foreground/50 max-w-2xl mx-auto">Tools, languages, and frameworks I use to build digital experiences.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-6 rounded-2xl border border-foreground/5 bg-background/40 backdrop-blur-md hover:border-brand-neon/30 transition-colors"
            >
              <h3 className="text-lg font-semibold mb-6 text-brand-neon/90">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-full bg-foreground/5 border border-foreground/10 text-foreground/80 group-hover:border-foreground/20 transition-colors"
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

