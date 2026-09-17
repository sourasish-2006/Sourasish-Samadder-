export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  imagePlaceholder: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "flash-flood",
    title: "Flash Flood Prediction System",
    shortDescription: "ML-powered flood risk prediction using historical NASA and real-time weather data.",
    problem: "Flash floods cause significant damage and loss of life due to lack of early warning systems and poor evacuation planning in vulnerable areas.",
    solution: "A predictive system utilizing Machine Learning models trained on historical NASA data, real-time weather, and elevation maps to forecast flood risks, suggest evacuation routes, and locate nearby hospitals.",
    technologies: ["Python", "Machine Learning", "IoT", "Data Science", "React", "Map API"],
    features: [
      "Flood-risk prediction based on elevation and rainfall",
      "Interactive risk visualization maps",
      "Evacuation route suggestions",
      "Nearby hospitals & transportation info",
      "Real-time data integration via IoT sensors"
    ],
    githubUrl: "#",
    liveUrl: "#",
    imagePlaceholder: "Map Visualization & Risk Indicators",
    featured: true,
  },
  {
    id: "monastery360",
    title: "Monastery360",
    shortDescription: "Immersive digital tourism and virtual exploration platform for Sikkim's sacred heritage.",
    problem: "Limited accessibility to Sikkim's remote monasteries for global tourists and researchers.",
    solution: "A web-based 360-degree virtual tour platform providing an immersive experience of sacred heritage sites, complete with historical context and interactive elements.",
    technologies: ["React", "Three.js", "WebXR", "Tailwind CSS"],
    features: [
      "360-degree panoramic viewing",
      "Interactive hotspots with historical info",
      "Immersive UI/UX",
      "Mobile-friendly exploration"
    ],
    githubUrl: "#",
    liveUrl: "#",
    imagePlaceholder: "Virtual Exploration Interface",
    featured: false,
  },
  {
    id: "student-analysis",
    title: "Student Performance Analysis",
    shortDescription: "Data Science / EDA project analyzing factors affecting student academic success.",
    problem: "Understanding the underlying socioeconomic and behavioral factors that impact student performance is difficult with raw data alone.",
    solution: "Comprehensive Exploratory Data Analysis (EDA) uncovering patterns and correlations between study habits, background, and grades.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    features: [
      "Data cleaning and preprocessing",
      "Statistical correlation analysis",
      "Data visualization dashboards",
      "Predictive modeling basics"
    ],
    githubUrl: "#",
    imagePlaceholder: "Data Visualization Charts",
    featured: false,
  },
  {
    id: "digital-firework",
    title: "Digital Firework",
    shortDescription: "Interactive HTML/CSS/JavaScript creative web experience.",
    problem: "Creating performant, visually complex particle systems in the browser without heavy libraries.",
    solution: "A custom-built particle engine using vanilla web technologies to simulate realistic fireworks reacting to user interaction.",
    technologies: ["HTML5 Canvas", "JavaScript", "CSS3"],
    features: [
      "Custom particle physics engine",
      "Interactive mouse/touch controls",
      "Optimized rendering loop",
      "Dynamic color generation"
    ],
    githubUrl: "#",
    liveUrl: "#",
    imagePlaceholder: "Interactive Particle System",
    featured: false,
  }
];
