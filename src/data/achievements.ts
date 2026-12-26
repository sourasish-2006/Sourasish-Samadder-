export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: "Certification" | "Data Track" | "Open Source" | "Hackathon";
  description: string;
  link?: string;
  linkLabel?: string;
  date?: string;
}

/**
 * Verified certifications, programs, tracks, and open-source releases
 * cross-checked across GitHub and public profile records.
 * No fabricated credential IDs, expiry dates, or awards are included.
 */
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "postman-api-expert",
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    category: "Certification",
    date: "Nov 2025",
    description:
      "Verified foundational certification covering REST APIs, HTTP methods, request building, collections, variables, and API testing workflows.",
  },
  {
    id: "nexlevr-quest-1",
    title: "Superstore Sales Analysis (Quest 1)",
    issuer: "NexLevr Data Analyst Beginner Track",
    category: "Data Track",
    date: "2026",
    description:
      "Exploratory sales analysis answering 5 core business questions using Google Sheets Pivot Tables, lookup formulas, and structured reporting.",
    link: "https://github.com/sourasish-2006/superstore-sales-analysis",
    linkLabel: "View Repository",
  },
  {
    id: "gssoc-contributor",
    title: "GirlScript Summer of Code (GSSoC)",
    issuer: "Open-Source Program",
    category: "Open Source",
    description:
      "Participated in open-source software development contributing to documentation, issue collaboration, and project maintenance.",
  },
  {
    id: "sih-monastery360",
    title: "Smart India Hackathon (SIH)",
    issuer: "National Hackathon Participation",
    category: "Hackathon",
    description:
      "Collaborated on architecture and rapid prototyping for real-world problem statements including Monastery360 and disaster-risk exploration.",
    link: "https://github.com/sourasish-2006/Flash-Flood-Predictor",
    linkLabel: "View Prototype Repo",
  },
  {
    id: "university-os-oss",
    title: "UniversityOS Open-Source Release",
    issuer: "MIT-Licensed GitHub Project",
    category: "Open Source",
    date: "2026",
    description:
      "Authored and published a modular Python (Flask) and SQLAlchemy university ERP platform with RBAC architecture and Alembic migrations.",
    link: "https://github.com/sourasish-2006/University-Management-System",
    linkLabel: "View Repository",
  },
];
