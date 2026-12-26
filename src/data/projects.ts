export type ProjectCategory = "all" | "fullstack" | "ai-ml" | "data" | "tools";

export type ProjectVisualVariant =
  | "monastery"
  | "flood"
  | "university"
  | "student"
  | "complexity"
  | "maillens"
  | "passx"
  | "superstore"
  | "weather";

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "all">;
  featured: boolean;
  visual: ProjectVisualVariant;
  eyebrow: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  implementedFeatures: string[];
  plannedFeatures?: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
}

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "data", label: "Data Analysis" },
  { id: "tools", label: "Developer Tools" },
];

export const projects: Project[] = [
  {
    id: "monastery360",
    title: "Monastery360 – Digital Heritage & Tourism Platform for Sikkim",
    shortTitle: "Monastery360",
    category: "fullstack",
    featured: true,
    visual: "monastery",
    eyebrow: "Full-Stack Platform",
    summary:
      "A digital heritage and tourism platform designed to improve the discovery and experience of cultural heritage and tourism destinations in Sikkim.",
    problem:
      "Global travelers and researchers often face limited accessibility and fragmented information when exploring Sikkim's remote monasteries and cultural heritage.",
    solution:
      "Built a full-stack discovery platform combining modern web interfaces, real-time capabilities, multilingual narration support, mapping services, and booking payment integrations.",
    contribution:
      "Full-stack architecture across Next.js/React frontend, Node.js/Express backend APIs, MongoDB data modeling, and third-party service integration.",
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Razorpay",
      "Google Cloud Text-to-Speech",
      "Geoapify",
    ],
    implementedFeatures: [
      "Cultural heritage and monastery discovery interface",
      "Interactive location mapping powered by Geoapify",
      "Real-time updates via Socket.IO",
      "Voice narration integration with Google Cloud Text-to-Speech",
      "Payment workflow integration using Razorpay",
    ],
    note: "Source repository link not yet published publicly on GitHub.",
  },
  {
    id: "flash-flood",
    title: "Flash Flood Prediction System for Hilly Regions",
    shortTitle: "Flash Flood Predictor",
    category: "ai-ml",
    featured: true,
    visual: "flood",
    eyebrow: "AI / ML & Disaster Tech",
    summary:
      "An ML-based disaster-risk prediction and visualization system integrating environmental data sources to support localized flood-risk assessment and early warning.",
    problem:
      "Sudden flash floods in hilly terrain cause severe damage due to limited localized early warning, poor elevation-aware risk visualization, and delayed evacuation guidance.",
    solution:
      "Combines machine learning risk assessment with NASA historical datasets, weather feeds, elevation context, and USGS water data to visualize risk zones and assist safer decision-making.",
    contribution:
      "Designed the predictive workflow concept, environmental data integration architecture, and interactive web prototype deployed on Vercel.",
    technologies: [
      "Python",
      "Machine Learning",
      "JavaScript",
      "NASA Datasets",
      "Weather Data",
      "USGS Water Data",
      "Elevation Data",
      "Gemini API",
    ],
    implementedFeatures: [
      "Localized flood-risk prediction prototype & risk assessment UI",
      "Interactive web interface deployed on Vercel",
      "Multi-source environmental data integration workflow",
      "Risk-zone visualization concepts and safer-location guidance",
    ],
    plannedFeatures: [
      "Live field IoT sensor network integration",
      "Automated multi-agency emergency dispatch alerts",
      "Offline-first evacuation route caching for low-connectivity terrain",
    ],
    githubUrl: "https://github.com/sourasish-2006/Flash-Flood-Predictor",
    liveUrl: "https://flash-flood.vercel.app",
  },
  {
    id: "university-os",
    title: "UniversityOS – University Management System",
    shortTitle: "UniversityOS",
    category: "fullstack",
    featured: true,
    visual: "university",
    eyebrow: "Open-Source ERP",
    summary:
      "A modular, security-hardened, open-source University ERP designed for students, faculty members, and university administrators.",
    problem:
      "Academic administration workflows are frequently fragmented across outdated tools without clean role-based access control or maintainable database migrations.",
    solution:
      "Engineered a role-based platform using Python (Flask), SQLAlchemy with Alembic migrations, SQLite for local development, and PostgreSQL support for production deployments.",
    contribution:
      "Creator and maintainer under the MIT license, implementing backend architecture, authentication & RBAC foundations, and responsive frontend templates.",
    technologies: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Alembic",
      "SQLite",
      "PostgreSQL",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    implementedFeatures: [
      "Role-based authentication & access control (RBAC) for students, faculty, and admins",
      "Modular Flask architecture with SQLAlchemy & Alembic migrations",
      "SQLite local development and PostgreSQL production support",
      "Responsive web UI deployed on Vercel",
    ],
    githubUrl: "https://github.com/sourasish-2006/University-Management-System",
    liveUrl: "https://university-management-system-sandy-seven.vercel.app/",
  },
  {
    id: "student-performance",
    title: "Student Performance Analysis",
    shortTitle: "Student Analysis",
    category: "data",
    featured: true,
    visual: "student",
    eyebrow: "Data Science & EDA",
    summary:
      "A data analysis project focused on exploring student performance patterns using Python and core data analysis libraries.",
    problem:
      "Raw academic records conceal behavioral and background factors influencing student outcomes without structured cleaning and statistical exploration.",
    solution:
      "Conducted end-to-end Exploratory Data Analysis (EDA) using NumPy, Pandas, and Matplotlib to identify correlations and communicate insights visually.",
    contribution:
      "Performed data cleaning, preprocessing, exploratory charting, and pattern interpretation across the student dataset.",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Data Analysis",
      "EDA",
    ],
    implementedFeatures: [
      "Data cleaning and missing-value preprocessing",
      "Summary statistics and comparative distribution analysis",
      "Matplotlib visual charts highlighting performance trends",
      "Structured exploratory workflow documenting key takeaways",
    ],
    note: "Analysis notebook kept offline; repository link will be added once published.",
  },
  {
    id: "time-complexity-calculator",
    title: "Time Complexity Calculator – VS Code Extension",
    shortTitle: "Big O Calculator",
    category: "tools",
    featured: false,
    visual: "complexity",
    eyebrow: "Developer Tooling",
    summary:
      "A VS Code extension that estimates the worst-case Big O time complexity of selected code snippets or entire files using the Gemini API.",
    problem:
      "Developers and students practicing DSA often want quick feedback on the asymptotic runtime of a function without leaving their editor.",
    solution:
      "Built a lightweight VS Code command extension that reads the active selection (falling back to the full file), queries Gemini via a configurable key/model, and reports complexity inline as a notification.",
    contribution:
      "Designed and implemented the extension workflow, settings schema, editor selection handling, and prompt integration.",
    technologies: ["JavaScript", "VS Code API", "Gemini API", "Big O Analysis"],
    implementedFeatures: [
      "Analyze highlighted code directly from the active VS Code editor",
      "Automatic fallback to full-file analysis when nothing is selected",
      "Configurable API key and model name via VS Code settings",
      "Instant complexity notification inside the editor",
    ],
    githubUrl: "https://github.com/sourasish-2006/time-complexity-calculator",
  },
  {
    id: "superstore-sales-analysis",
    title: "Superstore Sales Analysis (NexLevr Quest 1)",
    shortTitle: "Superstore Analysis",
    category: "data",
    featured: false,
    visual: "superstore",
    eyebrow: "Business Analytics",
    summary:
      "Exploratory sales analysis of the Sample Superstore dataset answering 5 core business questions with Google Sheets Pivot Tables and formulas.",
    problem:
      "Stakeholders need quick, verifiable answers from raw retail transaction rows regarding top-selling products, peak months, and regional performance.",
    solution:
      "Structured the dataset with pivot tables and lookup formulas in Google Sheets as part of the NexLevr Data Analyst Beginner Track.",
    contribution:
      "Built the live spreadsheet workbook, documented analytical methodology, and summarized findings in GitHub.",
    technologies: [
      "Data Analysis",
      "Google Sheets",
      "Pivot Tables",
      "Formulas",
      "Business Reporting",
    ],
    implementedFeatures: [
      "Answers 5 core retail business questions from the Sample Superstore dataset",
      "Dynamic Pivot Tables and formula-driven summaries",
      "Identifies top-selling product (Canon imageCLASS 2200 Advanced Copier)",
      "Live workbook and documented GitHub summary",
    ],
    githubUrl: "https://github.com/sourasish-2006/superstore-sales-analysis",
    liveUrl:
      "https://docs.google.com/spreadsheets/d/1rhjESUYHRZMsqNUFMasFI9KAlY1agvvnUpwxVJ1P9zM/edit",
  },
  {
    id: "maillens",
    title: "MailLens – Real-Time Email Validator",
    shortTitle: "MailLens",
    category: "tools",
    featured: false,
    visual: "maillens",
    eyebrow: "Web Utility",
    summary:
      "A sleek email validation web app connecting to the emailvalidation.io API to inspect deliverability, syntax format, and domain status in real time.",
    problem:
      "Invalid or disposable email addresses hurt form quality and sender reputation when not verified early.",
    solution:
      "Created a responsive glassmorphism UI integrating real-time REST verification with clear status feedback.",
    contribution:
      "Built the frontend architecture, API integration, validation feedback states, and Vercel deployment.",
    technologies: ["HTML5", "CSS3", "JavaScript", "REST API"],
    implementedFeatures: [
      "Real-time email verification via emailvalidation.io API",
      "Inspects syntax format, deliverability, and domain status",
      "Responsive glassmorphism UI deployed on Vercel",
    ],
    githubUrl: "https://github.com/sourasish-2006/MailLens",
    liveUrl: "https://mail-lens-tawny.vercel.app",
  },
  {
    id: "passx",
    title: "PassX – Personal Password Manager",
    shortTitle: "PassX",
    category: "fullstack",
    featured: false,
    visual: "passx",
    eyebrow: "Auth & Utility",
    summary:
      "A client-side password manager featuring Firebase Authentication (sign up, login, logout), clipboard copy, and a responsive glassmorphism interface.",
    problem:
      "Managing everyday credentials requires a clean, simple interface with authenticated access flows.",
    solution:
      "Implemented ES6 modular JavaScript with Firebase Auth and responsive CSS variables.",
    contribution:
      "Developed authentication flows, CRUD interactions, one-click clipboard copy, and Vercel deployment.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Firebase Auth"],
    implementedFeatures: [
      "User sign up, login, and logout powered by Firebase Authentication",
      "Add, delete, and one-click copy entries to clipboard",
      "Responsive interface built with CSS custom properties",
    ],
    githubUrl: "https://github.com/sourasish-2006/Your-Password-Manager",
    liveUrl: "https://your-password-manager-phi.vercel.app",
  },
  {
    id: "knowweather",
    title: "KnowWeather – Responsive Weather App",
    shortTitle: "KnowWeather",
    category: "tools",
    featured: false,
    visual: "weather",
    eyebrow: "Frontend API App",
    summary:
      "A responsive weather application combining real-time weather API integration with dynamic visuals and clean glassmorphism styling.",
    problem:
      "Checking live forecasts across mobile and desktop requires concise, uncluttered data presentation.",
    solution:
      "Built an adaptive interface fetching live conditions with smooth state transitions.",
    contribution:
      "Designed UI layout, integrated weather API requests, and deployed on Vercel.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Weather API"],
    implementedFeatures: [
      "Real-time weather lookup via live API integration",
      "Responsive glassmorphism interface across device sizes",
      "Dynamic visual styling reflecting conditions",
    ],
    githubUrl: "https://github.com/sourasish-2006/KnowWeather",
    liveUrl: "https://know-weather-psi.vercel.app",
  },
];
