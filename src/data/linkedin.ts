/**
 * Local LinkedIn / public profile store (never scraped from the client).
 *
 * Populated ONLY with facts verified from your existing portfolio,
 * public GitHub repositories (sourasish-2006), and publicly indexed
 * profile records. No corporate internships, credential IDs, or dates
 * are fabricated.
 */
export interface LinkedInExperienceItem {
  organization: string;
  role: string;
  employmentType: "Open Source" | "Hackathon" | "Internship" | "Leadership";
  startDate?: string;
  endDate?: string;
  location?: string;
  highlights: string[];
  technologies?: string[];
}

export interface LinkedInCertification {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  note?: string;
}

export const LINKEDIN_PROFILE = {
  url: "https://www.linkedin.com/in/sourasish-samadder-48b61432a/",
  name: "Sourasish Samadder",
  headline:
    "Full-Stack Developer | AI & Machine Learning Enthusiast | Computer Science Engineer",
  location: "Asansol, West Bengal, India",
  education: "B.Tech CSE (Data Science) · Kazi Nazrul University",
  period: "2024 – 2028 (Expected)",
  avatarPath: "/profile.jpeg",
  verifiedHighlights: [
    "Full-Stack Web Development (Next.js, React, Node.js, Flask)",
    "AI, Machine Learning & Exploratory Data Analysis",
    "Open-source contributor (GSSoC) & UniversityOS maintainer",
  ],
  experience: [
    {
      organization: "GirlScript Summer of Code (GSSoC)",
      role: "Open-Source Contributor",
      employmentType: "Open Source",
      highlights: [
        "Contributed to open-source documentation and project maintenance workflows.",
        "Collaborated through Git and GitHub pull-request practices.",
      ],
      technologies: ["Git", "GitHub", "Documentation", "Web Development"],
    },
    {
      organization: "Smart India Hackathon (SIH)",
      role: "Hackathon Participant",
      employmentType: "Hackathon",
      highlights: [
        "Collaborated on project ideation and technical architecture including Monastery360.",
        "Built rapid prototypes targeting real-world heritage tourism and disaster-risk challenges.",
      ],
      technologies: ["Next.js", "React", "Python", "Machine Learning"],
    },
  ] as LinkedInExperienceItem[],
  certifications: [
    {
      id: "postman-student-expert",
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      issueDate: "November 2025",
    },
  ] as LinkedInCertification[],
  syncedFromLinkedIn: false,
} as const;
