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
  name: "Farriel Arrianta",
  role: "Software Engineer",
  location: "Malang, Indonesia",
  status: "Open for work",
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
};

export const stackGroups = [
  { label: "Languages", items: ["TypeScript", "Dart", "Python"] },
  {
    label: "Frameworks",
    items: ["Next.js", "React", "Flutter", "Tailwind CSS", "GetX"],
  },
  {
    label: "Data & tools",
    items: ["MongoDB", "Firebase", "NLP / Machine Learning", "Git & GitHub"],
  },
];

export const aboutBio = [
  "I’m a software engineer based in Malang, Indonesia, studying Informatics at Universitas Muhammadiyah Malang. My work sits where product thinking, interface craft, and practical engineering meet.",
  "Most days you’ll find me building one of three things: web systems that keep operations legible, mobile apps with real jobs to do, or data pipelines that turn messy inputs into something useful. What ties them together is a bias for clarity — products that make complex work feel simple, and code the next person can actually follow.",
];

export const aboutFacts = [
  { label: "Based in", value: "Malang, Indonesia" },
  { label: "Studying", value: "Informatics — UMM" },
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
  {
    number: "04",
    title: "Transformer Topic Modeling",
    category: "Scientific literature research",
    period: "Research / ongoing",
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
  research: TimelineEntry[];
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
      period: "Jun — Aug 2025",
      title: "Mobile App Developer Intern",
      place: "BLBC Balai Laboratorium Bea dan Cukai",
      description:
        "Created the SPPDN mobile application to support digital attendance and employee activity-management workflows.",
      tags: ["Flutter", "Internship", "Mobile"],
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
      title: "Bachelor of Informatics",
      place: "Universitas Muhammadiyah Malang",
      description:
        "Studying informatics with a focus on software engineering, web platforms, mobile applications, and data-oriented systems.",
      tags: ["Informatics", "Software engineering"],
    },
    {
      period: "2024",
      title: "Data Science",
      place: "MySkill",
      description:
        "Completed focused study in practical data-science fundamentals.",
      tags: ["Data science", "MySkill"],
      certificates: [
        {
          label: "Certificate",
          file: "/pdf/Sertifikat MySkill - Data Science.pdf",
        },
      ],
    },
    {
      period: "2024",
      title: "The Ultimate Data Warehouse",
      place: "Udemy",
      description:
        "Completed focused study in data warehousing, dimensional modeling, and ETL processes.",
      tags: ["Data warehouse", "ETL", "Udemy"],
      certificates: [
        {
          label: "Certificate",
          file:
            "/pdf/Sertifikat Udemy - The Ultimate Data Warehouse.pdf",
        },
      ],
    },
  ],
  research: [
    {
      period: "2026",
      title: "Transformer topic modeling",
      place: "Scientific literature pipelines",
      description:
        "Exploring transformer-based topic-modeling workflows for comparing and understanding bodies of scientific literature.",
      tags: ["Python", "NLP", "Machine learning"],
    },
  ],
};

