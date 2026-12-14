export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export type ToolkitCategory = "Engineering & AI" | "Builder Workflow" | "Creative & Leadership";

export interface ToolkitItem {
  name: string;
  abbr: string;
  color: string;
  category: ToolkitCategory;
  note: string;
  keyHint: string;
}

export type ExperienceGroup = "Campus Leadership" | "Industry & Fellowships";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent?: boolean;
  group: ExperienceGroup;
  bullets: string[];
  tags: string[];
  link?: { label: string; href: string };
}

export interface ProjectItem {
  name: string;
  role: string;
  url: string;
  domain: string;
  description: string;
  badges: string[];
  stack: string[];
  gradient: string;
  tagline: string;
}

export interface BeyondCodeCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  links?: { label: string; href: string }[];
}

export interface AcademicItem {
  period: string;
  isCurrent?: boolean;
  title: string;
  institution: string;
  highlight?: string;
  details: string[];
  badges: string[];
}

export const PORTFOLIO_REPO_URL =
  "https://github.com/kanishkachaudharyvr-cmyk/portfolio-kanishka-chaudhary";

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Beyond Code", href: "#beyond-code" },
  { label: "Academics", href: "#academics" },
  { label: "Contact", href: "#contact" },
];

export const ROLE_PILLS: string[] = [
  "Full-Stack & AI Builder",
  "Campus Leader",
  "Poet & Essayist",
  "Documentary Photographer",
  "Public Speaker",
];

export const HERO_BIO =
  "I’m a third-year Information Technology engineering student in Mumbai who builds voice-first agritech, AI security systems, and privacy-first products—while leading campus communities, writing poetry, and documenting heritage through a camera lens. Raised across 5+ Indian states and 6 schools, I care deeply about clarity, grounded impact, and craft.";

export const QUICK_STATS = [
  { value: "8.76", label: "CGPA (RGIT Mumbai)" },
  { value: "5x", label: "National Hackathon Finalist / Shortlisted" },
  { value: "Top 1.5%", label: "KVS National Ranker (Class 10)" },
  { value: "100K+", label: "Organic Substack Impressions" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/kanishkachaudhary",
    href: "https://www.linkedin.com/in/kanishkachaudhary",
    external: true,
  },
  {
    label: "GitHub",
    handle: "kanishkachaudharyvr-cmyk",
    href: "https://github.com/kanishkachaudharyvr-cmyk",
    external: true,
  },
  {
    label: "Instagram",
    handle: "@kanishkachaudhary.vr",
    href: "https://www.instagram.com/kanishkachaudhary.vr/",
    external: true,
  },
  {
    label: "Substack",
    handle: "@kanishkathinksoutloud",
    href: "https://substack.com/@kanishkathinksoutloud",
    external: true,
  },
  {
    label: "Medium",
    handle: "Essays & Notes",
    href: "#beyond-code",
    external: false,
  },
  {
    label: "X",
    handle: "Reflections",
    href: "#beyond-code",
    external: false,
  },
];

export const TOOLKIT_TABS: ("All" | ToolkitCategory)[] = [
  "All",
  "Engineering & AI",
  "Builder Workflow",
  "Creative & Leadership",
];

export const TOOLKIT_ITEMS: ToolkitItem[] = [
  // Engineering & AI
  {
    name: "C++",
    abbr: "C++",
    color: "#2563eb",
    category: "Engineering & AI",
    note: "Data structures, algorithms, and competitive problem solving",
    keyHint: "C",
  },
  {
    name: "Python",
    abbr: "PY",
    color: "#d97706",
    category: "Engineering & AI",
    note: "FastAPI backends, XGBoost & Scikit-Learn pipelines, simulations",
    keyHint: "P",
  },
  {
    name: "Java",
    abbr: "JV",
    color: "#dc2626",
    category: "Engineering & AI",
    note: "Object-oriented systems, multithreading, and socket programming",
    keyHint: "J",
  },
  {
    name: "TypeScript",
    abbr: "TS",
    color: "#0284c7",
    category: "Engineering & AI",
    note: "End-to-end type safety across Next.js, React, and Node services",
    keyHint: "T",
  },
  {
    name: "JavaScript",
    abbr: "JS",
    color: "#ea7a17",
    category: "Engineering & AI",
    note: "Modern ES6+ runtimes, Web Audio API, and async browser tooling",
    keyHint: "S",
  },
  {
    name: "React",
    abbr: "RE",
    color: "#0ea5e9",
    category: "Engineering & AI",
    note: "Component architecture and responsive interactive interfaces",
    keyHint: "R",
  },
  {
    name: "Next.js",
    abbr: "NX",
    color: "#181c24",
    category: "Engineering & AI",
    note: "Full-stack React applications and production Vercel deployments",
    keyHint: "N",
  },
  {
    name: "Node.js",
    abbr: "ND",
    color: "#16a34a",
    category: "Engineering & AI",
    note: "Low-latency proxies, RESTful APIs, and real-time infrastructure",
    keyHint: "O",
  },
  {
    name: "FastAPI",
    abbr: "FA",
    color: "#0d9488",
    category: "Engineering & AI",
    note: "High-speed Python API services for AI and voice-first products",
    keyHint: "F",
  },
  {
    name: "Tailwind CSS",
    abbr: "TW",
    color: "#0891b2",
    category: "Engineering & AI",
    note: "Precision design systems and responsive layouts",
    keyHint: "W",
  },
  {
    name: "PostgreSQL",
    abbr: "PG",
    color: "#2563eb",
    category: "Engineering & AI",
    note: "Relational data modeling, Supabase persistence, and audit logs",
    keyHint: "Q",
  },
  {
    name: "Prisma",
    abbr: "PR",
    color: "#1e293b",
    category: "Engineering & AI",
    note: "Type-safe database schema migrations and query orchestration",
    keyHint: "M",
  },
  {
    name: "SQLite",
    abbr: "SQ",
    color: "#0369a1",
    category: "Engineering & AI",
    note: "Lightweight embedded persistence for local-first prototypes",
    keyHint: "L",
  },
  {
    name: "Docker",
    abbr: "DK",
    color: "#0284c7",
    category: "Engineering & AI",
    note: "Reproducible containers for security proxies and services",
    keyHint: "D",
  },
  {
    name: "Linux/Unix",
    abbr: "LX",
    color: "#1e2430",
    category: "Engineering & AI",
    note: "Linux CLI, Bash scripting, and OS fundamentals",
    keyHint: "U",
  },
  {
    name: "Wireshark",
    abbr: "WS",
    color: "#0f766e",
    category: "Engineering & AI",
    note: "Packet inspection and TCP/IP network diagnostics",
    keyHint: "K",
  },
  {
    name: "TensorFlow/Keras",
    abbr: "TF",
    color: "#ea580c",
    category: "Engineering & AI",
    note: "Neural modeling, XGBoost, and applied ML experimentation",
    keyHint: "E",
  },
  {
    name: "OpenCV",
    abbr: "CV",
    color: "#15803d",
    category: "Engineering & AI",
    note: "Computer vision pipelines and image processing",
    keyHint: "V",
  },
  {
    name: "Sarvam AI",
    abbr: "SV",
    color: "#c2522b",
    category: "Engineering & AI",
    note: "Multilingual Indian voice AI powering KrishiSync (Hindi, Marathi, Gujarati)",
    keyHint: "A",
  },

  // AI & Builder Workflow
  {
    name: "Antigravity",
    abbr: "AG",
    color: "#7c3aed",
    category: "Builder Workflow",
    note: "Agentic engineering workflows and Google Antigravity SDK builds",
    keyHint: "G",
  },
  {
    name: "VS Code",
    abbr: "VS",
    color: "#0284c7",
    category: "Builder Workflow",
    note: "Primary editor environment for systems and web development",
    keyHint: "1",
  },
  {
    name: "Cursor",
    abbr: "CR",
    color: "#1e293b",
    category: "Builder Workflow",
    note: "AI-accelerated iteration and rapid hackathon shipping",
    keyHint: "2",
  },
  {
    name: "Claude",
    abbr: "CL",
    color: "#c26d4e",
    category: "Builder Workflow",
    note: "Architecture review, reasoning, and technical writing partner",
    keyHint: "3",
  },
  {
    name: "Gemini",
    abbr: "GM",
    color: "#2563eb",
    category: "Builder Workflow",
    note: "Multimodal workflows, campus workshops, and threat analysis",
    keyHint: "4",
  },
  {
    name: "Google AI Studio",
    abbr: "AI",
    color: "#0ea5e9",
    category: "Builder Workflow",
    note: "Rapid prompt prototyping and model evaluation",
    keyHint: "5",
  },
  {
    name: "Git/GitHub",
    abbr: "GT",
    color: "#dc2626",
    category: "Builder Workflow",
    note: "Version control, team collaboration, and Vercel CI/CD",
    keyHint: "6",
  },
  {
    name: "Overleaf",
    abbr: "OL",
    color: "#16a34a",
    category: "Builder Workflow",
    note: "LaTeX documentation, academic reports, and structured resumes",
    keyHint: "7",
  },

  // Creative, Media & Leadership
  {
    name: "Documentary Photography",
    abbr: "PH",
    color: "#b45309",
    category: "Creative & Leadership",
    note: "Exhibited at Government Museum Chennai (Heritage Trails TN)",
    keyHint: "8",
  },
  {
    name: "Poetry & Essays",
    abbr: "WR",
    color: "#be185d",
    category: "Creative & Leadership",
    note: "100K+ organic Substack impressions; writing poetry since 2020",
    keyHint: "9",
  },
  {
    name: "Spoken Word & Anchoring",
    abbr: "MC",
    color: "#db2777",
    category: "Creative & Leadership",
    note: "Lead anchor for cultural fests, summits, and competitive debates",
    keyHint: "0",
  },
  {
    name: "Brand Systems",
    abbr: "BR",
    color: "#9333ea",
    category: "Creative & Leadership",
    note: "Visual identity, campaign assets, and editorial direction",
    keyHint: "B",
  },
  {
    name: "Event Architecture",
    abbr: "EV",
    color: "#059669",
    category: "Creative & Leadership",
    note: "Build nights, pitch competitions, and campus-wide drives",
    keyHint: "X",
  },
  {
    name: "German (Fit in German A1)",
    abbr: "DE",
    color: "#ca8a04",
    category: "Creative & Leadership",
    note: "Certified A1 proficiency from Goethe-Institut alongside English and Hindi",
    keyHint: "Z",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  // Campus Leadership & Entrepreneurship
  {
    id: "lead-club",
    role: "President — LEAD Club (Language Enhancement and Development)",
    organization: "RGIT Mumbai",
    period: "Aug 2026 – Present",
    isCurrent: true,
    group: "Campus Leadership",
    bullets: [
      "Leading institute-wide communication programs, technical debate symposiums, literary initiatives, and public speaking tracks for the 2026–27 tenure.",
    ],
    tags: ["Public Speaking", "Debate", "Literary Leadership"],
  },
  {
    id: "ideation-lab",
    role: "Associate Leader & Founding Team Builder — The Ideation Lab (RGIT NEC Team) & Campus Ambassador",
    organization: "E-Cell, IIT Bombay",
    period: "Jun 2026 – Present",
    isCurrent: true,
    group: "Campus Leadership",
    bullets: [
      "Served as RGIT's Campus Ambassador for E-Cell, IIT Bombay and formed the college's National Entrepreneurship Challenge (NEC) 2026 contingent team (The Ideation Lab, NEC ID: NEC2665757), managing the team platform (the-ideation-lab.vercel.app).",
      "Co-organized and hosted flagship entrepreneurship events including Eureka! Pitching Competition 2026, Fund My Crazy: Build Night, and angel investor sessions.",
    ],
    tags: ["NEC2665757", "Team Founder", "E-Cell IIT Bombay"],
    link: {
      label: "the-ideation-lab.vercel.app",
      href: "https://the-ideation-lab.vercel.app",
    },
  },
  {
    id: "nss-rgit",
    role: "Student Secretary — National Service Scheme (NSS)",
    organization: "RGIT Mumbai",
    period: "2025 – Present",
    isCurrent: true,
    group: "Campus Leadership",
    bullets: [
      "Directed large-scale youth development drives and social impact camps, including the Mega Blood Donation Drive at RGIT (Aug 2026).",
    ],
    tags: ["Social Impact", "Operations", "Community"],
  },
  {
    id: "iic-soch-tnp",
    role: "Startup Coordinator (IIC RGIT) • Marketing Head (Soch RGIT) • Student Training & Placement Coordinator",
    organization: "T&P Cell, RGIT Mumbai",
    period: "2025 – Present",
    isCurrent: true,
    group: "Campus Leadership",
    bullets: [
      "Coordinating campus placement drives, technical assessment infrastructure, student startup incubations under IIC, and digital marketing strategy across institute platforms.",
    ],
    tags: ["IIC RGIT", "Soch RGIT", "Training & Placement"],
  },
  {
    id: "abit-core",
    role: "Event Management Head (Junior Core)",
    organization: "ABIT (Association of Budding IT Technocrats)",
    period: "Sep 2024 – Present",
    isCurrent: true,
    group: "Campus Leadership",
    bullets: [
      "Progressed from Digital Creative & Marketing team member to heading technical departmental festivals, event execution, and visual branding for the IT department.",
    ],
    tags: ["Visual Branding", "Department Core", "Execution"],
  },

  // Industry, Fellowships & Internships
  {
    id: "google-ambassador",
    role: 'Google Student Ambassador — Platinum Tier ("The Titan")',
    organization: "Google (Cohort GID 5284)",
    period: "May 2026 – Sep 2026",
    group: "Industry & Fellowships",
    bullets: [
      'Reached the Platinum ("The Titan") tier (3,000+ points), progressing through Explorer (Bronze), Navigator (Silver), Architect (Gold), and Visionary (Sapphire).',
      "Spearheaded campus workshops on AI developer tools, Google Cloud APIs, Gemini, and web frameworks—mentoring 200+ engineering students across community challenges (Career Glow-Up Night, Freshers' Party Planning Challenge with Gemini).",
    ],
    tags: ["Cohort GID 5284", "Platinum Tier", "200+ Mentored"],
  },
  {
    id: "qskill-intern",
    role: "Web Development Intern",
    organization: "QSkill (SR India)",
    period: "Jan 2026 – Feb 2026",
    group: "Industry & Fellowships",
    bullets: [
      "Developed full-stack web applications with API handling and database integrations, including a Razorpay payment gateway replica and a Spotify audio downloader.",
    ],
    tags: ["Full-Stack", "API Integration", "Database"],
  },
  {
    id: "inamigos-intern",
    role: "Graphic Design Intern",
    organization: "InAmigos Foundation",
    period: "Sep 2025 – Oct 2025",
    group: "Industry & Fellowships",
    bullets: [
      "Created brand-aligned digital creatives and promotional campaign assets for Project Bachpanshala.",
    ],
    tags: ["Brand Systems", "Campaign Design", "Project Bachpanshala"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "KrishiSync",
    role: "Founder & Lead Developer",
    url: "https://krishisync-v2.vercel.app/",
    domain: "krishisync-v2.vercel.app",
    tagline: "Voice-First Multilingual Agritech ERP",
    description:
      "Direct-to-consumer agritech ERP removing mandi intermediaries (+38% farmer earnings per quintal) with GPS tracking and real-time regional voice listing (Hindi, Marathi, Gujarati) via Sarvam AI and Web Audio API.",
    badges: [
      "Winner: Best Social Impact Startup (Saksham, IIC & E-Cell RGIT)",
      "Top 17 / 4,500+ in HackDevengers",
      "Invited Showcase at E-Summit 2026 Networking Arena, IIT Bombay",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Python/FastAPI",
      "Google Antigravity SDK",
      "Sarvam AI",
      "Web Audio API",
    ],
    gradient: "from-emerald-500/80 via-teal-600/80 to-amber-500/80",
  },
  {
    name: "SolutionPulse",
    role: "Finalist Build",
    url: "https://solutionpulse-creative-newtech.vercel.app/",
    domain: "solutionpulse-creative-newtech.vercel.app",
    tagline: "E-Summit 2026 Creative NewTech Finals",
    description:
      "Built and pitched at the Creative NewTech Hackathon Finals during E-Summit 2026 at IIT Bombay (Dec 2026).",
    badges: ["E-Summit 2026 IIT Bombay — Finals"],
    stack: ["Next.js", "TypeScript", "AI Workflow"],
    gradient: "from-indigo-500/80 via-blue-600/80 to-cyan-500/80",
  },
  {
    name: "EnerSense",
    role: "Smart Building Energy Intelligence",
    url: "https://enersense-6ses.vercel.app",
    domain: "enersense-6ses.vercel.app",
    tagline: "Human-Aware Energy Intelligence",
    description:
      "Smart building energy optimization layer trained on the I-BLEND dataset with a Time-of-Day (ToD) tariff engine, Grid Event What-If Simulator, and CO₂e load-shifting dashboards built for Schneider Electric Yuva Yodha.",
    badges: ["Schneider Electric Yuva Yodha Hackathon"],
    stack: ["Next.js", "FastAPI", "XGBoost", "Supabase", "TypeScript"],
    gradient: "from-amber-500/80 via-orange-600/80 to-rose-500/80",
  },
  {
    name: "Fin Sentinel",
    role: "On-Device Financial Risk & Debt Simulator",
    url: "https://v0-fin--sentinel.vercel.app/",
    domain: "v0-fin--sentinel.vercel.app",
    tagline: "Privacy-First Financial Risk Engine",
    description:
      "On-device early-warning system parsing unstructured loan/BNPL SMS feeds with an EMI Event Graph and TEE hardware security design; placed 3rd among the Top 45 teams at MUSA CodeX 2026.",
    badges: ["3rd / Top 45 — MUSA CodeX 2026"],
    stack: ["Next.js", "TypeScript", "AI/NLP", "Financial Modeling"],
    gradient: "from-sky-500/80 via-blue-700/80 to-slate-800/80",
  },
  {
    name: "Aegis Gateway",
    role: "Zero-Trust Security Proxy for AI Agents",
    url: "https://aegis-beta-six.vercel.app/",
    domain: "aegis-beta-six.vercel.app",
    tagline: "Real-Time Agent Firewall & Audit",
    description:
      "Intercepts, risk-scores, and audits AI agent tool calls in real time with human-in-the-loop controls. Placed 13th nationally at HackVerse (selected for Microsoft Hyderabad Finals).",
    badges: ["13th Nationally — HackVerse (Microsoft Hyderabad Finals)"],
    stack: ["Node.js", "TypeScript", "Prisma", "Docker"],
    gradient: "from-rose-500/80 via-red-600/80 to-orange-500/80",
  },
  {
    name: "BioSim",
    role: "Bacterial Evolution & Resistance Simulator",
    url: "https://biosim-bacterial-evolution-simulato.vercel.app/",
    domain: "biosim-bacterial-evolution-simulato.vercel.app",
    tagline: "Antibiotic Resistance Modeling",
    description:
      "Modeled microbial population dynamics and antibiotic resistance trajectories with 90%+ simulation accuracy using regression pipelines; National Finalist at HackBio'26, IIT Mandi (Team Leader, Tech Trailblazers).",
    badges: ["National Finalist — HackBio'26, IIT Mandi"],
    stack: ["Python", "Streamlit", "Scikit-Learn"],
    gradient: "from-violet-500/80 via-purple-600/80 to-fuchsia-500/80",
  },
];

export const BEYOND_CODE_CARDS: BeyondCodeCard[] = [
  {
    id: "writing",
    eyebrow: "Writing & Digital Publications",
    title: "Poetry, Essays & Public Reflections",
    subtitle: "Substack • Medium • X",
    description:
      "Writing poetry since 2020 alongside essays and reflections on engineering, ambition, and everyday life. Achieved 100,000+ (1 Lakh+) organic impressions on a viral Substack note (Nov 2026).",
    metric: "100,000+ Organic Impressions",
    links: [
      {
        label: "Read on Substack",
        href: "https://substack.com/@kanishkathinksoutloud",
      },
    ],
  },
  {
    id: "photography",
    eyebrow: "Documentary Photography & Exhibition",
    title: "Heritage Trails Tamil Nadu",
    subtitle: "Goethe-Institut & Chennai Photo Biennale",
    description:
      "Capturing coastal, urban, and cultural stories. Featured photographer for Heritage Trails Tamil Nadu (Goethe-Institut & Chennai Photo Biennale), with photographs exhibited at the Government Museum, Chennai.",
    metric: "Exhibited at Government Museum, Chennai",
    links: [
      {
        label: "Instagram @kanishkachaudhary.vr",
        href: "https://www.instagram.com/kanishkachaudhary.vr/",
      },
    ],
  },
  {
    id: "stage",
    eyebrow: "Public Speaking, Anchoring & Stage",
    title: "Summits, Debates & Cultural Stage",
    subtitle: "Oratory • Spoken Word • Dance",
    description:
      "Anchored major college cultural fests and entrepreneurial summits; competitive debater, spoken-word performer, and cultural dancer.",
    metric: "Fests, Summits & Stage",
  },
];

export const ACADEMICS: AcademicItem[] = [
  {
    period: "2024 – 2028",
    isCurrent: true,
    title: "B.E. in Information Technology",
    institution: "MCT’s Rajiv Gandhi Institute of Technology (RGIT), University of Mumbai",
    highlight: "Cumulative CGPA: 8.76 / 10.0 (through Semester 4)",
    details: [
      "Semester SGPA progression: 7.83 → 8.64 → 9.36 → 9.22.",
      "Solo Rank 4 Shortlist in Round 1 of The Future-Cool Challenge (IIT Bombay Techfest).",
      "Cleared Round 1 of Flipkart GRiD 2026.",
      "Completed Online Assessment (OA) stage for Amazon SDE-1 Internship (results awaited).",
    ],
    badges: [
      "CGPA 8.76 / 10.0",
      "IIT Bombay Techfest Rank 4",
      "Flipkart GRiD 2026 R1",
      "Amazon SDE-1 OA (Results Awaited)",
    ],
  },
  {
    period: "2024",
    title: "Class 12 (CBSE)",
    institution: "Kendriya Vidyalaya Bhandup, Mumbai",
    highlight: "81.0% — Science Stream",
    details: [
      "Completed senior secondary education in the Science stream while transitioning into Mumbai's engineering ecosystem.",
    ],
    badges: ["CBSE Class 12", "81.0% Science"],
  },
  {
    period: "2022",
    title: "Class 10 (CBSE)",
    institution: "Kendriya Vidyalaya Mandapam, Tamil Nadu",
    highlight: "96.0% — National Ranker (Top 1.5% across KVS nationwide)",
    details: [
      "Ranked among the Top 1.5% nationwide across Kendriya Vidyalaya Sangathan in Class 10 board examinations.",
      "Certified in Fit in German (A1) by Goethe-Institut.",
    ],
    badges: ["96.0%", "Top 1.5% KVS National Ranker", "Fit in German (A1)"],
  },
  {
    period: "Formative Years",
    title: "Formative School Years & Honors",
    institution: "Across 5+ Indian States & 6 Schools",
    highlight: "Best Student Award — Indian Coast Guard",
    details: [
      "Best Student Award — Indian Coast Guard (for overall academic excellence, discipline, and leadership).",
      "2x Gold Medalist — International Mathematics Olympiad (IMO).",
      "Oratory & Performing Arts: Winner of multiple inter-school debate, elocution, and speech competitions; annual day dance performer.",
      "Cross-Cultural Adaptability: Studied across more than five Indian states and six schools (including coastal Tamil Nadu, Delhi, and Mumbai).",
    ],
    badges: ["Best Student — Indian Coast Guard", "2x IMO Gold Medalist", "5+ States • 6 Schools"],
  },
];

export const CONTACT_INFO = {
  heading: "LET'S BUILD & CREATE TOGETHER",
  subtext:
    "Open to SDE & AI internships, product collaborations, speaking invites, and creative projects. Drop a message or reach out directly.",
  email: "kanishkachaudhary.vr@gmail.com",
  location: "Mumbai, India",
};
