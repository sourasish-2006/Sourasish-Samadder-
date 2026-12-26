export interface JourneyEntry {
  year: string;
  title: string;
  kind: "Education" | "Development" | "AI / ML" | "Growth" | "Milestone";
  description: string;
}

export interface SchoolEducation {
  qualification: string;
  board: string;
  institution: string;
  location: string;
}

export const EDUCATION = {
  degree: "Bachelor of Technology (B.Tech)",
  major: "Computer Science and Engineering (Data Science)",
  institution: "Kazi Nazrul University",
  location: "Asansol, West Bengal",
  period: "2024 – 2028 (Expected)",
  focusAreas: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Object-Oriented Programming",
    "Discrete Mathematics",
  ],
} as const;

export const SCHOOL_EDUCATION: SchoolEducation[] = [
  {
    qualification: "Higher Secondary Education",
    board: "CBSE",
    institution: "Jyotirmoy Public School",
    location: "South 24 Parganas, West Bengal",
  },
];

export const JOURNEY_TIMELINE: JourneyEntry[] = [
  {
    year: "2024",
    kind: "Education",
    title: "Started B.Tech Computer Science & Engineering",
    description:
      "Started my journey in Computer Science and Engineering (Data Science) at Kazi Nazrul University, developing strong foundations in programming, mathematics, and core computer science concepts.",
  },
  {
    year: "2025",
    kind: "Development",
    title: "Hackathons, GSSoC & Postman Certification",
    description:
      "Participated in hackathons including Smart India Hackathon (SIH), contributed to open-source programs like GirlScript Summer of Code (GSSoC), earned the Postman API Fundamentals Student Expert badge (Nov 2025), and strengthened full-stack engineering skills.",
  },
  {
    year: "2026",
    kind: "AI / ML",
    title: "AI/ML & Advanced Development",
    description:
      "Exploring Artificial Intelligence, Machine Learning, Data Science, and advanced software development while building projects including UniversityOS, Flash Flood Predictor, and developer tools.",
  },
  {
    year: "2027",
    kind: "Growth",
    title: "Advanced Learning & Professional Growth",
    description:
      "Focusing on advanced computer science concepts, industry-oriented projects, competitive programming, and professional development.",
  },
  {
    year: "2028",
    kind: "Milestone",
    title: "Expected Graduation",
    description:
      "Expected to complete my Bachelor of Technology in Computer Science and Engineering (Data Science), ready to contribute to the software engineering industry.",
  },
];
