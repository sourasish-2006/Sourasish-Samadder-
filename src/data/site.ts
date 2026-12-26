export const SITE = {
  name: "Sourasish Samadder",
  monogram: "SS",
  url: "https://sourasish-samadder.vercel.app",
  headline:
    "Full-Stack Developer | AI & Machine Learning Enthusiast | Computer Science Engineer",
  heroTitle: "Hi, I'm Sourasish Samadder.",
  heroSubtitle: "Building Intelligent Digital Experiences Through Code.",
  heroDescription:
    "I'm a Computer Science Engineering student and developer passionate about full-stack development, artificial intelligence, machine learning, and building meaningful technology.",
  seoTitle: "Sourasish Samadder | Full-Stack Developer & AI/ML Enthusiast",
  seoDescription:
    "Explore the portfolio of Sourasish Samadder, a Computer Science Engineering student passionate about full-stack development, artificial intelligence, machine learning, and innovative software solutions.",
  location: "Asansol, West Bengal, India",
  email: "samaddersourasish2006@gmail.com",
  githubUsername: "sourasish-2006",
  web3formsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
    "3c8f47ff-eb9e-4fd7-983c-466287dc459d",
} as const;

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@sourasish-2006",
    href: "https://github.com/sourasish-2006",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "sourasish-samadder",
    href: "https://www.linkedin.com/in/sourasish-samadder-48b61432a/",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@lowbatteryhuman_03",
    href: "https://www.instagram.com/lowbatteryhuman_03/",
  },
  {
    id: "email",
    label: "Email",
    handle: "samaddersourasish2006@gmail.com",
    href: "mailto:samaddersourasish2006@gmail.com",
  },
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Journey", href: "#experience", id: "experience" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const CORE_INTERESTS = [
  {
    title: "Full-Stack Web Development",
    description:
      "Designing responsive frontends and structured APIs with Next.js, React, Node.js, Express, and databases.",
  },
  {
    title: "Artificial Intelligence & ML",
    description:
      "Applying machine learning, environmental datasets, and LLM tooling to solve practical real-world problems.",
  },
  {
    title: "Data Science & Analysis",
    description:
      "Cleaning datasets, uncovering trends with exploratory data analysis, and presenting actionable insights.",
  },
  {
    title: "Problem Solving & DSA",
    description:
      "Building strong algorithmic foundations in C++, Java, and Python with focus on clarity and efficiency.",
  },
  {
    title: "Software Engineering",
    description:
      "Practicing modular architecture, version control, authentication, and maintainable code quality.",
  },
  {
    title: "Modern Web Technologies",
    description:
      "Crafting accessible, theme-aware, high-performance interfaces with modern CSS and TypeScript.",
  },
] as const;
