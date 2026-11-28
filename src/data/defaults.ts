import type {
  AccentColorOption,
  ResumeData,
  ResumeSettings,
  TemplateOption,
} from "../types/resume";

export const TEMPLATE_OPTIONS: TemplateOption[] = [
  {
    id: "classic",
    name: "Classic Executive",
    tagline: "Traditional single-column layout with crisp rules",
  },
  {
    id: "modern",
    name: "Modern Sidebar",
    tagline: "Two-column design with colored profile rail",
  },
  {
    id: "minimal",
    name: "Minimalist Swiss",
    tagline: "Clean left-rail headings with generous spacing",
  },
  {
    id: "tech",
    name: "Tech Compact",
    tagline: "ATS-friendly dense layout for engineers & builders",
  },
  {
    id: "executive",
    name: "Executive Photo",
    tagline: "Split header with avatar, skill pills & accent markers",
  },
];

export const ACCENT_COLORS: AccentColorOption[] = [
  { name: "Teal", value: "#2e8b8b" },
  { name: "Indigo", value: "#3730a3" },
  { name: "Slate", value: "#1e293b" },
  { name: "Emerald", value: "#047857" },
  { name: "Ocean", value: "#0369a1" },
  { name: "Crimson", value: "#be123c" },
  { name: "Amber", value: "#b45309" },
];

export const DEFAULT_SETTINGS: ResumeSettings = {
  template: "modern",
  accentColor: "#3730a3",
  paperSize: "a4",
  fontScale: "md",
};

export const EMPTY_RESUME: ResumeData = {
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    summary: "",
    photoUrl: "",
  },
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  interests: [],
};

export const SAMPLE_RESUME: ResumeData = {
  personal: {
    fullName: "Ayush Srivastava",
    jobTitle: "Senior Full-Stack Engineer",
    email: "ayush.srivastava@example.com",
    phone: "+91 98765 43210",
    location: "Prayagraj, India",
    website: "ayush.dev",
    linkedin: "linkedin.com/in/ayushcs",
    github: "github.com/ayushcs",
    summary:
      "Product-minded software engineer with 6+ years building resilient web applications, developer tools, and scalable cloud APIs. Experienced in leading frontend architecture, improving Core Web Vitals, and mentoring cross-functional squads.",
    photoUrl: "",
  },
  experience: [
    {
      id: "exp-1",
      role: "Senior Software Engineer",
      company: "NovaCloud Systems",
      location: "Bengaluru",
      startDate: "Jan 2023",
      endDate: "",
      current: true,
      highlights: [
        "Architected a real-time analytics workspace in React and TypeScript serving 120K+ monthly active users.",
        "Reduced initial bundle size by 38% via route-level code splitting and virtualization of large data tables.",
        "Mentored 5 engineers through design reviews, automated testing adoption, and CI/CD reliability improvements.",
      ],
    },
    {
      id: "exp-2",
      role: "Software Engineer",
      company: "PulsePay Technologies",
      location: "Pune",
      startDate: "Jun 2020",
      endDate: "Dec 2022",
      current: false,
      highlights: [
        "Built merchant checkout flows and webhook inspection dashboards handling 2M+ weekly transactions.",
        "Designed an accessible component library shared across 4 internal web products.",
        "Cut API p95 latency from 420ms to 165ms by introducing Redis caching and query batching.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.Tech in Computer Science & Engineering",
      institution: "National Institute of Technology",
      location: "Surathkal",
      startDate: "2016",
      endDate: "2020",
      details: "CGPA: 8.9/10 • Secretary, Web & Open-Source Club",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "ResumeForge",
      link: "github.com/ayushcs/resumeforge",
      techStack: "React, TypeScript, CSS Print Media",
      description:
        "Privacy-first browser resume builder with multi-template live preview, localStorage persistence, and crisp PDF export.",
    },
    {
      id: "proj-2",
      name: "QueryLens",
      link: "github.com/ayushcs/querylens",
      techStack: "Node.js, PostgreSQL, Vite",
      description:
        "CLI and web visualizer for inspecting PostgreSQL EXPLAIN plans and spotting sequential scan bottlenecks.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages & Frontend",
      items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML5", "CSS3"],
    },
    {
      id: "skill-2",
      category: "Backend & Cloud",
      items: [
        "Node.js",
        "PostgreSQL",
        "Redis",
        "Docker",
        "AWS",
        "REST / GraphQL",
      ],
    },
    {
      id: "skill-3",
      category: "Tooling & Testing",
      items: ["Vite", "Vitest", "Playwright", "Git", "GitHub Actions"],
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
      year: "2024",
    },
  ],
  interests: ["Sketching", "Learning New Things", "Open Source"],
};
