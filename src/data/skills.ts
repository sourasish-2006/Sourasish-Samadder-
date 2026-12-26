export type SkillCategoryId =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "ai-data"
  | "tools";

export interface SkillItem {
  name: string;
  tag: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used for coursework, algorithms, and applications.",
    skills: [
      { name: "C++", tag: "DSA & Core CS" },
      { name: "Java", tag: "OOP" },
      { name: "Python", tag: "AI/ML & Flask" },
      { name: "JavaScript", tag: "Full-Stack" },
      { name: "SQL", tag: "Databases" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Modern responsive UI engineering and interactive web experiences.",
    skills: [
      { name: "HTML5", tag: "Semantic" },
      { name: "CSS3", tag: "Modern Layout" },
      { name: "React.js", tag: "UI Library" },
      { name: "Next.js", tag: "App Router" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "jQuery", tag: "DOM" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side APIs, persistence layers, and auth foundations.",
    skills: [
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "REST API" },
      { name: "MongoDB", tag: "NoSQL" },
      { name: "Firebase", tag: "Auth & Cloud" },
    ],
  },
  {
    id: "ai-data",
    title: "Data Science & Machine Learning",
    description: "Exploratory analysis, numerical computing, and predictive modeling.",
    skills: [
      { name: "NumPy", tag: "Arrays" },
      { name: "Pandas", tag: "DataFrames" },
      { name: "Matplotlib", tag: "Visualization" },
      { name: "Machine Learning", tag: "Modeling" },
      { name: "Data Science", tag: "Pipelines" },
      { name: "Exploratory Data Analysis", tag: "Insights" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Everyday workflow, debugging, API testing, and collaboration tools.",
    skills: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "Postman", tag: "API Testing" },
      { name: "VS Code", tag: "Editor" },
    ],
  },
];

export const SKILL_FILTERS: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai-data", label: "AI / Data" },
  { id: "tools", label: "Tools" },
];
