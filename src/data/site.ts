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

export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  description: string;
  tags: string[];
  status?: string;
  certificates?: { label: string; file: string }[];
}

export const site = {
  name: "Farriel Arrianta Akbar Pratama",
  role: "Software Engineer",
  location: "Malang, Indonesia",
  address: "Jl. Veteran Dalam No. 6, Malang",
  status: "Open for work",
  description:
    "Farriel Arrianta Akbar Pratama is a software engineer in Malang, Indonesia building web, mobile, and data-driven products.",
  keywords: [
    "Farriel Arrianta Akbar Pratama",
    "software engineer",
    "web developer",
    "mobile developer",
    "data analyst",
    "Indonesia",
  ],
  links: {
    github: "https://github.com/reddishowo",
    linkedin: "https://www.linkedin.com/in/farriel-arrianta/",
    email: "farrielarrianta@gmail.com",
    phone: "08816015821",
  },
  hero: {
    summary:
      "Software engineer based in Malang, Indonesia, focused on web development, mobile apps, and data-driven technology — building digital solutions that aren’t just functional, but intuitive and able to answer real needs.",
  },
};

export const techStack = [
  "TypeScript",
  "JavaScript",
  "Dart",
  "Python",
  "HTML & CSS",
  "React",
  "Next.js",
  "Astro",
  "Flutter",
  "GetX",
  "Tailwind CSS",
  "MongoDB",
  "Firebase",
  "Google Sign-In",
  "Data Science",
  "Machine Learning",
  "Natural Language Processing",
  "Power BI",
  "Git & GitHub",
];

export const aboutBio = [
  "I’m a software engineer based in Malang, Indonesia, with a focus on web development, mobile apps, and data-driven technology. I enjoy exploring new tech and building digital solutions that aren’t just functional, but intuitive and able to answer real needs.",
  "I have experience in full-stack web development with Next.js, React, and TypeScript, and in mobile app development with Flutter and Dart. I’m also drawn to data science, machine learning, and natural language processing — from published topic-modeling research to Power BI dashboards.",
];

export const aboutFacts = [
  { label: "Based in", value: "Jl. Veteran Dalam No. 6, Malang" },
  { label: "Education", value: "S1 Teknik Informatika — UMM (3.9)" },
  { label: "Currently", value: "Freelance @ PT. MekTek" },
  { label: "Focus", value: "Web / Mobile / Data" },
  { label: "Status", value: "Open for work" },
];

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
    title: "SPPDN & E-BLBC Mobile",
    category: "Mobile workflow",
    period: "2026 / internship",
    description:
      "Two Flutter applications for customs and excise staff — the PPNPN activity-reporting app and E-BLBC — covering authentication, attendance, overtime reporting, activity proof, admin data management, and Excel exports.",
    image: "/images/2.png",
    imageAlt: "SPPDN and E-BLBC employee activity mobile application screens",
    technologies: ["Flutter", "Dart", "Google Sign-In", "Power BI"],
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
  {
    number: "04",
    title: "Transformer Topic Modeling",
    category: "Scientific literature research",
    period: "Research",
    description:
      "A transformer-based topic-modeling pipeline for comparing and understanding bodies of scientific literature—practical NLP applied to real research work.",
    image: "/images/7.png",
    imageAlt: "Transformer topic modeling pipeline for scientific literature",
    technologies: ["Python", "NLP", "Machine Learning"],
    github:
      "https://github.com/reddishowo/Transformer-Based-Topic-Modeling-Pipeline-for-Scientific-Literature",
  },
];

export const record: {
  experience: TimelineEntry[];
  education: TimelineEntry[];
  achievements: TimelineEntry[];
} = {
  experience: [
    {
      period: "Mar 2026 — Now",
      title: "Freelance Full-Stack Web Developer",
      place: "PT. MekTek Tanjung Lestari",
      description:
        "Building an ongoing CRM website for customer records, service workflows, communication, and operational dashboard needs.",
      tags: ["Next.js", "CRM", "Full-stack"],
    },
    {
      period: "Jul — Aug 2026",
      title: "Mobile Developer & Data Analyst Intern",
      place: "Balai Laboratorium Bea dan Cukai Kelas II Surabaya",
      description:
        "Developed two Flutter applications — the PPNPN activity-reporting app and E-BLBC — supporting digitalization of administration and HR operations: authentication (email + Google Sign-In), attendance, overtime reporting, activity proof, sports-activity logging, and employee achievements. Built admin features for data management and Excel exports, plus a Power BI dashboard visualizing employee demographics (age, sector, region, gender) from Excel data.",
      tags: ["Flutter", "Dart", "Power BI", "Internship"],
      certificates: [
        {
          label: "Internship certificate",
          file: "/pdf/Sertifikat Magang_Farriel.pdf",
        },
      ],
    },
  ],
  education: [
    {
      period: "2022 — 2026",
      title: "S1 — Teknik Informatika",
      place: "Universitas Muhammadiyah Malang",
      description:
        "Bachelor of Informatics with a focus on software engineering, web platforms, mobile applications, and data-oriented systems — GPA 3.9.",
      tags: ["Informatics", "Software engineering"],
    },
    {
      period: "Feb — Apr 2025",
      title: "Data Science & Data Analysis",
      place: "MySkill — PT Linimuda Inspirasi Negeri",
      description:
        "Focused study in data science and practical data analysis fundamentals.",
      tags: ["Data science", "Data analysis"],
      certificates: [
        {
          label: "Certificate",
          file: "/pdf/Sertifikat MySkill - Data Science.pdf",
        },
      ],
    },
    {
      period: "Feb — Mar 2025",
      title: "Data Warehouse — The Ultimate Guide",
      place: "Udemy",
      description:
        "Focused study in data warehousing, dimensional modeling, and ETL processes.",
      tags: ["Data warehouse", "ETL"],
      certificates: [
        {
          label: "Certificate",
          file:
            "/pdf/Sertifikat Udemy - The Ultimate Data Warehouse.pdf",
        },
      ],
    },
  ],
  achievements: [
    {
      period: "2026",
      title: "Scientific publication — SINTA 2",
      place: "JUITA: Jurnal Informatika, Vol. 14 No. 1, pp. 101–109",
      description:
        "Published “A Comparative Analysis of Transformer-Based Topic Modeling Pipelines for Scientific Literature” — comparing three transformer-based topic-modeling pipelines over 20,972 scientific abstracts with C_v coherence evaluation. The best score (0.7012) was achieved with BERTopic.",
      tags: ["Python", "BERTopic", "NLP", "Publication"],
      certificates: [
        {
          label: "DOI — 10.30595/juita.v14i1.28346",
          file: "https://doi.org/10.30595/juita.v14i1.28346",
        },
      ],
    },
  ],
};

