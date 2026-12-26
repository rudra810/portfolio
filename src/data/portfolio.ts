export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  caption: string;
  width: number;
  height: number;
}

export const siteConfig = {
  name: "Rudrapratap Singh Rathore",
  shortName: "RSR",
  url: "https://portfolio-0-bice.vercel.app",
  identity: "Product Developer | Entrepreneur | Co-founder | Technical Lead",
  description:
    "Product developer, entrepreneur and co-founder building technology products and businesses. Co-founder & Technical Lead at The Vahan and Co-founder at Aavora Global.",
  location: "Dehradun, India",
  coordinates: "30.3165° N · 78.0322° E",
  email: "rathorerudra7877@gmail.com",
  phone: "+91 7877504554",
  phoneHref: "tel:+917877504554",
  portraitPath: "/images/photo.png",
  portraitWidth: 240,
  portraitHeight: 322,
  resumePath: "/resume",
  links: {
    linkedin:
      "https://www.linkedin.com/in/rudrapratap-singh-rathore-930060205/",
    github: "https://github.com/rudra810",
    theVahan: "https://fleetgaurd-delta.vercel.app",
    aavoraGlobal: "https://aavoraglobal.in",
  },
} as const;

export const heroData = {
  headlineLines: ["BUILDING IDEAS", "INTO PRODUCTS."],
  supportingText:
    "I'm Rudrapratap. Product developer, entrepreneur and co-founder building technology and businesses.",
  roles: [
    "Product Developer",
    "Entrepreneur",
    "Co-founder",
    "Technical Lead",
  ],
  navItems: [
    { label: "Work", href: "#the-vahan" },
    { label: "About", href: "#about" },
    { label: "Ventures", href: "#aavora-global" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export const aboutData = {
  paragraphs: [
    "I'm a product developer and entrepreneur pursuing Computer Science Engineering at UPES Dehradun.",
    "My work spans software development, product engineering, UI/UX, business development and management.",
    "I enjoy taking ideas from initial concepts to actual products, coordinating technical execution and understanding the business problems behind the technology.",
  ],
  education: {
    institution: "UPES Dehradun",
    degree: "B.Tech Computer Science Engineering",
    specialization: "Graphics and Gaming Specialization",
    period: "2024 – 2028",
    minor: "Minor in Human Resources",
  },
  experienceSummary: [
    { role: "Co-founder & Technical Lead", org: "The Vahan" },
    { role: "Co-founder", org: "Aavora Global" },
    { role: "Graphics & Management Intern", org: "Zariya Clothing" },
    { role: "Web Developer", org: "ClickNext Technologies" },
    { role: "HR Intern", org: "CodeCraft IT Solutions" },
    { role: "Primary Tutor", org: "ALC Institute" },
    { role: "Hired through Startek Aegis", org: "Blinkit" },
  ],
} as const;

export interface VahanCapability {
  id: string;
  label: string;
  category: string;
  summary: string;
  details: string[];
}

export const vahanData = {
  name: "The Vahan",
  tagline: "Fleet Intelligence & GPS Telematics SaaS Platform",
  role: "Co-founder & Technical Lead",
  url: siteConfig.links.theVahan,
  intro:
    "The Vahan is a fleet management and GPS telematics SaaS platform designed for trucking and logistics businesses — unifying live vehicle visibility, driver workflows, trip dispatch, and expense operations in one multi-tenant system.",
  screenshots: [
    {
      src: "/images/projects/the-vahan.png",
      alt: "The Vahan live public landing page showing Fleet Intelligence messaging and highway truck imagery",
      label: "Public Platform",
      caption:
        "Live landing page of The Vahan (fleetgaurd-delta.vercel.app) — Fleet Intelligence platform positioning.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/the-vahan-dashboard.png",
      alt: "The Vahan fleet operator sign-in and onboarding portal with password and OTP options",
      label: "Fleet Portal Sign-In",
      caption:
        "Live multi-tenant fleet operator sign-in with Password/OTP auth and Starter, Growth, and Pro onboarding flow.",
      width: 1440,
      height: 900,
    },
  ] as ProjectScreenshot[],
  screenshotNote:
    "Captured directly from the live production deployment. Internal authenticated fleet dashboard, live GPS map, and mobile app screens sit behind operator login.",
  responsibilities: [
    "Leading product architecture and technical execution across web, backend, and mobile applications.",
    "Designing multi-tenant SaaS data models, REST API contracts, and GPS telematics integration pipelines.",
    "Coordinating owner and driver app UX so field workflows stay fast and verifiable.",
    "Shaping product roadmap around real operational bottlenecks in trucking and logistics.",
  ],
  stack: [
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "Flutter",
    "PostgreSQL",
    "REST APIs",
    "GPS Telematics",
    "SaaS Architecture",
  ],
  challenges: [
    {
      title: "Multi-tenant data isolation",
      solution:
        "Structured strict tenant-scoped access across fleet operators, vehicles, drivers, and administrative roles so every logistics business operates cleanly within one platform.",
    },
    {
      title: "Field-to-dispatch synchronization",
      solution:
        "Aligned driver mobile workflows, document verification states, trip assignments, and owner dashboards around shared API contracts and clear operational state transitions.",
    },
    {
      title: "Hardware & telematics ingestion",
      solution:
        "Separated vehicle and GPS hardware asset tracking from business entities so telematics integrations can evolve independently from dispatch and expense workflows.",
    },
  ],
  capabilities: [
    {
      id: "dashboard",
      label: "Fleet Dashboard",
      category: "Web Platform",
      summary:
        "Centralized operational cockpit bringing fleet status, active trips, and exception signals together for operators.",
      details: [
        "Unified overview across active vehicles and assignments",
        "Operational visibility tailored for dispatchers and owners",
        "Structured status hierarchy built for daily fleet decisions",
      ],
    },
    {
      id: "assets",
      label: "Vehicle & Hardware",
      category: "Asset Core",
      summary:
        "Structured lifecycle tracking for trucks, trailers, and installed GPS telematics hardware units.",
      details: [
        "Vehicle registry paired with mapped hardware identifiers",
        "Assignment state linking equipment to active fleets",
        "Extensible schema ready for fleet scale and maintenance logs",
      ],
    },
    {
      id: "telematics",
      label: "GPS & Telematics",
      category: "Integration Layer",
      summary:
        "Real-time location tracking and telematics integration layer designed to turn raw device feeds into usable route context.",
      details: [
        "Decoupled ingestion pipeline for GPS device telemetry",
        "Route and movement visibility across connected vehicles",
        "Built for reliable integration across hardware providers",
      ],
    },
    {
      id: "driver-app",
      label: "Driver Mobile App",
      category: "Mobile · Flutter",
      summary:
        "Purpose-built mobile interface helping drivers receive trips, manage documents, and log operational updates on the road.",
      details: [
        "Clear trip details and task progression",
        "Document upload and verification status visibility",
        "Designed for low-friction field usability on mobile screens",
      ],
    },
    {
      id: "owner-app",
      label: "Owner Mobile App",
      category: "Mobile · Flutter",
      summary:
        "Mobile companion giving fleet owners on-the-go visibility into operations, drivers, and business activity.",
      details: [
        "Remote access to fleet and trip status",
        "Streamlined oversight without requiring a desktop cockpit",
        "Aligned data model with the primary web platform",
      ],
    },
    {
      id: "onboarding",
      label: "Driver Onboarding",
      category: "Compliance",
      summary:
        "Guided driver onboarding and document verification workflow reducing manual coordination errors.",
      details: [
        "Structured profile and credential submission steps",
        "Verification states across pending, approved, and flagged records",
        "Centralized record history attached to each driver profile",
      ],
    },
    {
      id: "dispatch",
      label: "Trip & Dispatch",
      category: "Operations",
      summary:
        "End-to-end trip lifecycle management connecting vehicles, assigned drivers, routes, and dispatch statuses.",
      details: [
        "Assignment workflows linking drivers and vehicles",
        "Lifecycle state tracking from dispatch through completion",
        "Shared source of truth between office dispatch and mobile field apps",
      ],
    },
    {
      id: "expenses",
      label: "Expense Management",
      category: "Finance Ops",
      summary:
        "Operational expense recording tied directly to trips, vehicles, and fleet workflows for transparent cost control.",
      details: [
        "Categorized trip and vehicle expense entries",
        "Clean association with operational records",
        "Structured review flow for owners and managers",
      ],
    },
    {
      id: "admin",
      label: "Multi-Tenant Admin",
      category: "Platform Core",
      summary:
        "Administrative controls and multi-tenant architecture supporting separate logistics organizations safely on one SaaS backbone.",
      details: [
        "Role-based separation across admins, owners, and drivers",
        "Tenant-level isolation for fleet records and configurations",
        "Designed for maintainable onboarding of new fleet operators",
      ],
    },
    {
      id: "ai-ops",
      label: "AI-Assisted Ops",
      category: "Intelligence Layer",
      summary:
        "AI-assisted fleet operations workflows built to surface context and reduce repetitive operational coordination.",
      details: [
        "Designed as a practical intelligence layer over operational data",
        "Focused on assisting fleet decisions and workflow efficiency",
        "Integrated alongside deterministic core SaaS workflows",
      ],
    },
  ] as VahanCapability[],
} as const;

export const aavoraData = {
  name: "Aavora Global",
  role: "Co-founder",
  origin: "Jodhpur, Rajasthan, India",
  url: siteConfig.links.aavoraGlobal,
  intro:
    "Aavora Global is an international furniture sourcing and export brokerage venture connecting Indian furniture manufacturers with international buyers.",
  businessModel:
    "Operating as an export brokerage and trade intermediary, Aavora Global bridges Indian artisanal manufacturing workshops with global B2B buyers — aligning product curation, supplier coordination, brand presentation, and buyer outreach.",
  screenshots: [
    {
      src: "/images/projects/aavora-global.png",
      alt: "Aavora Global live homepage displaying Furniture and Artisanal Sourcing from India",
      label: "Live Homepage",
      caption:
        "Actual homepage of aavoraglobal.in presenting curated furniture and artisanal sourcing from India.",
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/aavora-collections.png",
      alt: "Aavora Global collections page showing Bone Inlay, Mother of Pearl, Statement Handicrafts, and Designer Furniture",
      label: "Collections Page",
      caption:
        "Live collections catalogue on aavoraglobal.in showcasing Bone Inlay, Mother of Pearl, Statement Handicrafts, and Designer Furniture.",
      width: 1440,
      height: 900,
    },
  ] as ProjectScreenshot[],
  responsibilities: [
    "International B2B business development and buyer outreach strategy.",
    "Supplier identification and manufacturer coordination in India.",
    "Product catalogue direction, digital presentation, and brand positioning.",
    "Structuring trade communication and sourcing workflows for international inquiries.",
  ],
  marketFocus: [
    "International B2B buyers, interior designers, and hospitality specifiers",
    "Boutique furniture retailers and trade importers",
    "Cross-border sourcing partnerships rooted in Indian craftsmanship",
  ],
  categories: [
    {
      id: "luxury",
      title: "Luxury Furniture",
      subtitle: "Heirloom Craft & Statement Pieces",
      description:
        "Sculptural solid-wood and statement handicraft pieces crafted for residential and hospitality interiors.",
    },
    {
      id: "designer",
      title: "Designer Furniture",
      subtitle: "Contemporary Architectural Forms",
      description:
        "Clean-lined contemporary silhouettes balancing tactile natural timber, stone textures, and thoughtful proportions.",
    },
    {
      id: "bone-inlay",
      title: "Bone-Inlay Furniture",
      subtitle: "Rajasthani Hand-Inlaid Surfaces",
      description:
        "Intricate geometric and botanical surface craft celebrating generations of Rajasthani artisanal heritage.",
    },
    {
      id: "mother-of-pearl",
      title: "Mother-of-Pearl",
      subtitle: "Luminous Iridescent Detailing",
      description:
        "Delicate hand-cut shell inlay furniture designed as understated focal points in refined global spaces.",
    },
  ],
} as const;

export const zariyaData = {
  role: "Graphics & Management Intern",
  company: "Zariya Clothing",
  summary:
    "Hands-on creative and operational internship bridging visual brand design with day-to-day coordination and project support.",
  contributions: [
    "Graphic design and creative visual contributions tailored to brand identity.",
    "Supporting brand-related visual assets and presentation consistency.",
    "Management, task tracking, and cross-functional coordination across deliverables.",
    "General project support keeping creative and operational timelines moving smoothly.",
  ],
} as const;

export interface OtherProject {
  id: string;
  title: string;
  category: string;
  role: string;
  description: string;
  features: string[];
  technologies: string[];
  url?: string;
  statusNote?: string;
  screenshot?: ProjectScreenshot;
}

export const otherProjects: OtherProject[] = [
  {
    id: "01",
    title: "Typography Book",
    category: "Interactive Web Experience",
    role: "Creator & Frontend Developer",
    description:
      "An editorial, interactive bookshelf experience introducing typography principles, grid systems, visual hierarchy, composition, and rhythm.",
    features: [
      "Interactive bookshelf entry scene",
      "Editorial layout focused on typographic craft",
      "Responsive web presentation",
    ],
    technologies: ["Next.js", "TypeScript", "Typography", "Frontend"],
    url: "https://typograhphy-book-website.vercel.app/",
    screenshot: {
      src: "/images/projects/typography-book.png",
      alt: "Typography Book live screenshot showing an illuminated shelf of typography design books",
      label: "Typography Book",
      caption:
        "Live interactive landing screen of Typography Book (typograhphy-book-website.vercel.app).",
      width: 1440,
      height: 900,
    },
  },
  {
    id: "02",
    title: "MIS-STAKE (miStake)",
    category: "Interactive Web Game",
    role: "Frontend Developer",
    description:
      "An interactive 25-tile Mines-style web game pairing round staking controls with a live discount tracker across opened gems.",
    features: [
      "Interactive 5×5 Mines board",
      "Round amount controls and discount-out flow",
      "Live tracker for opened gems and discount rate",
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Game UI"],
    url: "https://mis-stake-omega.vercel.app/",
    screenshot: {
      src: "/images/projects/mis-stake.png",
      alt: "miStake live screenshot showing the Mines Board, Start Round panel, and Discount Tracker",
      label: "miStake",
      caption:
        "Live screenshot of miStake (mis-stake-omega.vercel.app) — interactive 25-tile board and discount tracker.",
      width: 1440,
      height: 900,
    },
  },
  {
    id: "03",
    title: "Monty Hall",
    category: "Probability Simulation",
    role: "Developer",
    description:
      "An interactive simulation illustrating conditional probability and decision-making based on the classic Monty Hall paradox.",
    features: [
      "Classic three-door probability scenario",
      "Interactive switch vs. stay exploration",
    ],
    technologies: ["JavaScript", "UI Logic", "Interactive"],
    statusNote: "Repository project · legacy deployment offline (404)",
  },
];

export interface SkillGroup {
  id: string;
  name: string;
  note: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "product",
    name: "Product & Architecture",
    note: "System design from concept to multi-tenant SaaS",
    skills: ["SaaS Architecture", "GPS Telematics", "REST APIs", "Git"],
  },
  {
    id: "engineering",
    name: "Software Engineering",
    note: "Full-stack web, backend services, and mobile apps",
    skills: ["Python", "FastAPI", "React", "Next.js", "Flutter", "JavaScript", "PostgreSQL"],
  },
  {
    id: "design",
    name: "Design & Motion",
    note: "Editorial craft, interaction systems, and prototyping",
    skills: ["UI/UX Design", "Figma", "GSAP"],
  },
];

export const allSkills = [
  "Python",
  "FastAPI",
  "React",
  "Next.js",
  "Flutter",
  "JavaScript",
  "PostgreSQL",
  "REST APIs",
  "Git",
  "GPS Telematics",
  "SaaS Architecture",
  "UI/UX Design",
  "Figma",
  "GSAP",
] as const;

export interface TimelineEntry {
  index: string;
  phase: string;
  role: string;
  organization: string;
  period?: string;
  description: string;
  type: "Venture" | "Engineering" | "Creative" | "Experience" | "Education";
  url?: string;
}

export const timelineEntries: TimelineEntry[] = [
  {
    index: "01",
    phase: "Flagship Venture",
    role: "Co-founder & Technical Lead",
    organization: "The Vahan",
    description:
      "Leading technical architecture and product development for a fleet management and GPS telematics SaaS platform serving trucking and logistics workflows.",
    type: "Venture",
    url: siteConfig.links.theVahan,
  },
  {
    index: "02",
    phase: "Global Trade Venture",
    role: "Co-founder",
    organization: "Aavora Global",
    description:
      "Co-founding an international furniture sourcing and export brokerage connecting Indian manufacturers with global B2B buyers.",
    type: "Venture",
    url: siteConfig.links.aavoraGlobal,
  },
  {
    index: "03",
    phase: "Creative & Operations",
    role: "Graphics & Management Intern",
    organization: "Zariya Clothing",
    description:
      "Contributed graphic design, brand visual work, coordination, and project support across creative and operational workflows.",
    type: "Creative",
  },
  {
    index: "04",
    phase: "Web Engineering",
    role: "Web Developer",
    organization: "ClickNext Technologies",
    description:
      "Built and contributed to web development deliverables, strengthening production frontend and delivery discipline.",
    type: "Engineering",
  },
  {
    index: "05",
    phase: "People & Operations",
    role: "HR Intern",
    organization: "CodeCraft IT Solutions",
    description:
      "Gained practical exposure to human resources workflows, communication, and team coordination inside an IT environment.",
    type: "Experience",
  },
  {
    index: "06",
    phase: "Operations",
    role: "Hired through Startek Aegis",
    organization: "Blinkit",
    description:
      "Selected for role onboarding through Startek Aegis supporting fast-paced operational execution.",
    type: "Experience",
  },
  {
    index: "07",
    phase: "Teaching & Foundations",
    role: "Primary Tutor",
    organization: "ALC Institute",
    description:
      "Developed clarity of explanation, patience, and structured mentorship while teaching foundational concepts.",
    type: "Experience",
  },
  {
    index: "08",
    phase: "Academic Foundation",
    role: "B.Tech CSE (Graphics & Gaming) · Minor in HR",
    organization: "UPES Dehradun",
    period: "2024 – 2028",
    description:
      "Pursuing Computer Science Engineering with specialization in Graphics and Gaming alongside a minor in Human Resources.",
    type: "Education",
  },
];
