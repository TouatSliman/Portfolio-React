// ─────────────────────────────────────────────────────────────────
// Single source of truth for portfolio content.
// Pages render from this file — edit content here, not in components.
// ─────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Sliman Touat Mustapha",
  shortName: "Sliman Touat",
  roles: [
    "Cloud Security Engineer",
    "Network Security",
    "Infrastructure Security",
    "DevSecOps",
  ],
  location: "Sidi Bel Abbès, Algeria",
  degree: "MSc Computer Science — Networks & Information Systems Security (RSSI)",
  degreeShort: "MSc · RSSI",
  status: "Open to opportunities",
  email: "touat_mustapha@outlook.com",
  links: {
    github: "https://github.com/touatsliman",
    linkedin: "https://www.linkedin.com/in/mustapha-touat/",
    facebook: "https://www.facebook.com/slimane.tm",
    instagram: "https://www.instagram.com/slimane.tm/",
    blog: "https://alfajrtech.blogspot.com/",
  },
};

// Hero terminal card — honest, personality-driven CLI summary.
export const TERMINAL_LINES = [
  {
    cmd: "whoami",
    out: "sliman touat — aspiring cloud security engineer",
  },
  {
    cmd: "cat focus.txt",
    out: "cloud security · iam · infrastructure as code · devsecops",
  },
  {
    cmd: "uname -o",
    out: "gnu/linux  (arch btw 😀)",
  },
];

// Focus areas shown as cards on the home page.
export const FOCUS = [
  {
    icon: "☁️",
    title: "Cloud & Infrastructure Security",
    text: "Hardening cloud workloads: IAM policies, least-privilege access and protected network boundaries.",
  },
  {
    icon: "🛰️",
    title: "Network Security",
    text: "Networking fundamentals in practice — segmentation, traffic analysis and troubleshooting across Linux labs.",
  },
  {
    icon: "⚙️",
    title: "DevSecOps & IaC",
    text: "Automating infrastructure and baking security into the pipeline: CI/CD, containers and auditable deployments.",
  },
  {
    icon: "🚩",
    title: "Security Testing & CTF",
    text: "Hands-on vulnerability analysis and capture-the-flag play — breaking things carefully to defend them better.",
  },
];

export const STATS = [
  { value: "MSc", label: "Networks & Information Systems Security (RSSI)" },
  { value: "5+", label: "Web applications built & deployed" },
  { value: "CTF", label: "Competitor — offense informs defense" },
];

export const SKILL_GROUPS = [
  {
    num: "01",
    title: "Cloud & Security",
    items: [
      "AWS fundamentals (IAM, S3, EC2, Lambda)",
      "Infrastructure as Code",
      "DevSecOps pipelines & CI/CD",
      "Vulnerability analysis & CTF",
    ],
  },
  {
    num: "02",
    title: "Networks & Systems",
    items: [
      "TCP/IP & network fundamentals",
      "Linux administration (Arch)",
      "Troubleshooting & monitoring",
      "Security testing fundamentals",
    ],
  },
  {
    num: "03",
    title: "Engineering",
    items: [
      "React & TypeScript",
      "Node.js — REST & GraphQL APIs",
      "PostgreSQL & MongoDB",
      "Git, Docker & testing",
    ],
  },
];

export const FACTS = [
  { label: "Based in", value: "Sidi Bel Abbès, Algeria" },
  { label: "Degree", value: "MSc · Networks & Info Systems Security" },
  { label: "Focus", value: "Cloud × Security" },
  { label: "Status", value: "Open to opportunities", live: true },
];

// Projects re-framed through an engineering / cloud-delivery lens.
// Descriptions stay factual: stack, purpose, deployment target.
export const PROJECTS = [
  {
    id: "lawdz",
    title: "Lawdz",
    description:
      "MERN full-stack platform connecting users with legal professionals for consultations — Express REST API, MongoDB persistence, deployed on Render.",
    tags: ["React", "Tailwind", "Express", "MongoDB", "REST API"],
    demoLink: "https://lawdz.onrender.com",
    category: "Full-Stack",
  },
  {
    id: "doctoreach",
    title: "DocotoReach",
    description:
      "Telehealth-style platform connecting patients with healthcare professionals for consultations — role-based flows and cloud deployment on Render.",
    tags: ["React", "Tailwind", "Node.js"],
    demoLink: "https://doctoreachfe.onrender.com/",
    category: "Full-Stack",
  },
  {
    id: "yadra",
    title: "Yadra Store",
    description:
      "Storefront for a fast-food brand with an Express API backend — product catalog, ordering flow and deployed services on Render.",
    tags: ["React", "Tailwind", "Express"],
    demoLink: "https://yadra-api.onrender.com",
    category: "Full-Stack",
  },
  {
    id: "dzbest",
    title: "Dz Best",
    description:
      "Next.js application surfacing trending movie trailers — statically generated and served from Firebase Hosting.",
    tags: ["Next.js", "Tailwind", "Firebase"],
    demoLink: "https://dzbest-94f5f.web.app",
    category: "Frontend",
  },
  {
    id: "edu",
    title: "Online Education",
    description:
      "Education platform for courses across multiple fields — component-driven UI shipped to GitHub Pages.",
    tags: ["React", "Tailwind"],
    demoLink: "https://touatsliman.github.io/online-education",
    category: "Frontend",
  },
];

export const OFFSCREEN = [
  {
    icon: "🥋",
    title: "Judo & Martial Arts",
    text: "Training in Judo has instilled discipline, perseverance and strategic thinking — qualities that translate directly into technical work.",
  },
  {
    icon: "📚",
    title: "Reading & Learning",
    text: "Constantly reading — technical books, novels, philosophy. Curiosity drives everything I do, from networking theory to history.",
  },
];