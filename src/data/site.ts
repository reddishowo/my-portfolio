export interface Discipline {
  number: string;
  title: string;
  description: string;
  stack: string[];
}

export interface FeaturedProject {
  number: string;
  title: string;
  category: string;
  period: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  github: string;
}

export interface ArchiveProject {
  number: string;
  title: string;
  type: string;
  stack: string;
  github: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  description: string;
  tags: string[];
  status?: string;
}

export const site = {
  name: "Farriel Arrianta",
  role: "Software Engineer",
  tagline: "Independent software engineer",
  location: "Malang, Indonesia",
  description:
    "Farriel Arrianta engineers polished web, mobile, and data-driven products from Indonesia.",
  keywords: [
    "Farriel Arrianta",
    "software engineer",
    "web developer",
    "Flutter developer",
    "Indonesia",
  ],
  links: {
    github: "https://github.com/reddishowo",
    linkedin: "https://www.linkedin.com/in/farriel-arrianta/",
  },
  hero: {
    summary:
      "I turn operational ideas into precise web interfaces, capable Flutter apps, and data-driven tools—designed to feel clear from the first interaction.",
  },
  signals: [
    { value: "03", label: "disciplines" },
    { value: "08", label: "shipped builds" },
    { value: "IDN", label: "Malang based" },
  ],
};

export const disciplines: Discipline[] = [
  {
    number: "01",
    title: "Web systems",
    description:
      "Fast, typed interfaces for operations, collaboration, and customer-facing products—built to remain understandable as they grow.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    number: "02",
    title: "Mobile products",
    description:
      "Cross-platform applications with real workflows: attendance, booking, location, messaging, camera, and role-based experiences.",
    stack: ["Flutter", "Dart", "GetX", "Maps API"],
  },
  {
    number: "03",
    title: "Data workflows",
    description:
      "Practical pipelines and exploratory systems that turn scientific literature and operational data into useful, legible outputs.",
    stack: ["Python", "NLP", "Machine Learning", "MongoDB"],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    number: "01",
    title: "MekTek CRM",
    category: "Full-stack operations",
    period: "2026 / ongoing",
    description:
      "A modern CRM platform for managing customers, service progress, communication, and operational dashboards—built for a real heavy-equipment service workflow.",
    image: "/images/8.png",
    imageAlt: "MekTek CRM shown across laptop and dashboard interfaces",
    technologies: ["Next.js", "TypeScript", "CRM", "Dashboard"],
    github: "https://github.com/Haeryz/nextcrm-app",
  },
  {
    number: "02",
    title: "SPPDN Mobile",
    category: "Mobile workflow",
    period: "2025 / internship",
    description:
      "A digital attendance and employee activity system created for customs and excise staff, bringing field documentation, photos, and activity history into one mobile flow.",
    image: "/images/2.png",
    imageAlt: "SPPDN employee attendance mobile application screens",
    technologies: ["Flutter", "Dart", "Mobile", "Operations"],
    github: "https://github.com/reddishowo/sppdn-beacukai",
  },
  {
    number: "03",
    title: "Evenity",
    category: "Product platform",
    period: "Web / full-stack",
    description:
      "An event-management product that brings organization, ticketing, attendee workflows, and event operations into one coherent web experience.",
    image: "/images/3.png",
    imageAlt: "Evenity event management website displayed on laptop and tablet",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Product UI"],
    github: "https://github.com/reddishowo/event-management-web",
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    number: "04",
    title: "Bio Collab",
    type: "Collaborative learning platform",
    stack: "Next.js / MongoDB",
    github: "https://github.com/reddishowo/bio-collab",
  },
  {
    number: "05",
    title: "Micro Literacy",
    type: "Interactive learning media",
    stack: "Next.js / MongoDB",
    github: "https://github.com/reddishowo/micro-literacy",
  },
  {
    number: "06",
    title: "Reparin Mobile",
    type: "Repair booking and live tracking",
    stack: "Flutter / Maps API",
    github: "https://github.com/hisyam99/reparin-mobile",
  },
  {
    number: "07",
    title: "Dressmaker App",
    type: "Custom dress ordering",
    stack: "Flutter / Firebase",
    github: "https://github.com/reddishowo/dressmaker-app",
  },
  {
    number: "08",
    title: "Transformer Topic Modeling",
    type: "Scientific literature research",
    stack: "Python / NLP / ML",
    github:
      "https://github.com/reddishowo/Transformer-Based-Topic-Modeling-Pipeline-for-Scientific-Literature",
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: "Mar 2026 — Now",
    title: "Freelance Full-Stack Web Developer",
    place: "PT. MekTek Tanjung Lestari",
    description:
      "Building an ongoing CRM website for customer records, service workflows, communication, and operational dashboard needs.",
    tags: ["Next.js", "CRM", "Full-stack"],
    status: "Current",
  },
  {
    period: "Jun — Aug 2025",
    title: "Mobile App Developer Intern",
    place: "BLBC Balai Laboratorium Bea dan Cukai",
    description:
      "Created the SPPDN mobile application to support digital attendance and employee activity-management workflows.",
    tags: ["Flutter", "Internship", "Mobile"],
  },
  {
    period: "2022 — Now",
    title: "Bachelor of Informatics",
    place: "Universitas Muhammadiyah Malang",
    description:
      "Studying informatics with a focus on software engineering, web platforms, mobile applications, and data-oriented systems.",
    tags: ["Informatics", "Software engineering"],
    status: "Education",
  },
  {
    period: "2024",
    title: "Data certifications",
    place: "Udemy · MySkill",
    description:
      "Completed focused study in data warehousing, dimensional modeling, ETL processes, and practical data-science fundamentals.",
    tags: ["Data warehouse", "ETL", "Data science"],
  },
  {
    period: "Research track",
    title: "Transformer topic modeling",
    place: "Scientific literature pipelines",
    description:
      "Exploring transformer-based topic-modeling workflows for comparing and understanding bodies of scientific literature.",
    tags: ["Python", "NLP", "Machine learning"],
    status: "Research",
  },
];

