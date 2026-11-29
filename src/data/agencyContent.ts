export interface ImpactMetric {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  displayFormat: "integer" | "billion";
  label: string;
  footnote: string;
}

/**
 * Authentic historical Sensei.Group metrics preserved directly from
 * sensei-group/site (`ScrollNumBlockComponent`).
 */
export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "years",
    target: 11,
    suffix: " years",
    displayFormat: "integer",
    label: "Growing Companies",
    footnote: "Techstars-backed launch & growth craft",
  },
  {
    id: "companies",
    target: 100,
    suffix: "+",
    displayFormat: "integer",
    label: "Companies Scaled",
    footnote: "From zero to category leadership",
  },
  {
    id: "revenue",
    target: 1_000_000_000,
    prefix: "$",
    suffix: "+",
    displayFormat: "billion",
    label: "Client Revenue Generated",
    footnote: "Verified multi-sector commercial impact",
  },
  {
    id: "countries",
    target: 120,
    suffix: "+",
    displayFormat: "integer",
    label: "Countries Worldwide",
    footnote: "Global campaign & product reach",
  },
];

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  caseStudySlug?: string;
}

/**
 * All 20 iconic client & partner marks restored from sensei-group/site.
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  { id: "triller", name: "Triller", src: "/assets/companies/triller.png", caseStudySlug: "triller" },
  { id: "nasa", name: "NASA", src: "/assets/companies/nasa.png" },
  { id: "snapchat", name: "Snapchat", src: "/assets/companies/snapchat.png" },
  { id: "damon", name: "Damon Motors", src: "/assets/companies/damon.png", caseStudySlug: "damon" },
  { id: "skully", name: "SKULLY", src: "/assets/companies/skully.svg", caseStudySlug: "skully" },
  { id: "bellabeat", name: "Bellabeat", src: "/assets/companies/beallabeat.png", caseStudySlug: "bellabeat" },
  { id: "casperlabs", name: "CasperLabs", src: "/assets/companies/casperlabs.svg", caseStudySlug: "casper" },
  { id: "cover", name: "Cover", src: "/assets/companies/cover.png", caseStudySlug: "cover" },
  { id: "arca", name: "Arca", src: "/assets/companies/arca.png", caseStudySlug: "arca" },
  { id: "karma", name: "Karma", src: "/assets/companies/karma.png" },
  { id: "lux", name: "Lux Network", src: "/assets/companies/lux.png" },
  { id: "zoo", name: "Zoo Labs", src: "/assets/companies/zoo.png" },
  { id: "cycliq", name: "Cycliq", src: "/assets/companies/cycliq.png" },
  { id: "forstman", name: "Forstman", src: "/assets/companies/forstman.png" },
  { id: "keek", name: "Keek", src: "/assets/companies/keek.png" },
  { id: "myle", name: "MYLE", src: "/assets/companies/myle.png", caseStudySlug: "myle" },
  { id: "unikoin", name: "Unikoin Gold", src: "/assets/companies/unikain.svg", caseStudySlug: "unikoin" },
  { id: "cove", name: "Cove", src: "/assets/companies/cove.png" },
  { id: "devxdao", name: "DEVxDAO", src: "/assets/companies/devxdao.png", caseStudySlug: "casper" },
  { id: "aaaa", name: "AAAA", src: "/assets/companies/aaaa.png" },
];

export interface KineticAct {
  index: number;
  code: string;
  tag: string;
  eyebrow: string;
  headline: string;
  body1: string;
  body2: string;
  ctaLabel: string;
  ctaHref: string;
  frameStart: number;
  frameCount: number;
  progressTitle: string;
  progressSubtitle: string;
}

export const KINETIC_BLOCK_COUNTS = [35, 30, 60] as const;

export const KINETIC_FRAMES: string[] = [
  ...Array.from({ length: KINETIC_BLOCK_COUNTS[0] }, (_, i) => `/assets/hanzo-site-animation/block0/${i + 1}.png`),
  ...Array.from({ length: KINETIC_BLOCK_COUNTS[1] }, (_, i) => `/assets/hanzo-site-animation/block1/${i + 1}.png`),
  ...Array.from({ length: KINETIC_BLOCK_COUNTS[2] }, (_, i) => `/assets/hanzo-site-animation/block2/${i + 1}.png`),
];

export const KINETIC_ACTS: KineticAct[] = [
  {
    index: 0,
    code: "01",
    tag: "Product & Launch",
    eyebrow: "HYPER-SCALE YOUR BRAND WITH HANZO AI",
    headline: "Scale intelligently with Sensei's AI-native growth studio.",
    body1:
      "With over a decade of launch craft and Techstars pedigree, Sensei turns go-to-market complexity into high-velocity execution — from flagship positioning to full-funnel acquisition architecture.",
    body2:
      "Every engagement runs directly on Hanzo Open Intelligence so creative, data, and engineering compound inside one sovereign operating loop.",
    ctaLabel: "Explore Hanzo Platform",
    ctaHref: "https://hanzo.ai",
    frameStart: 0,
    frameCount: KINETIC_BLOCK_COUNTS[0],
    progressTitle: "Instant Growth",
    progressSubtitle: "Hyper-scale your brand with Hanzo AI",
  },
  {
    index: 1,
    code: "02",
    tag: "Autonomous Campaigns",
    eyebrow: "DEPLOY SOPHISTICATED AI CAMPAIGNS",
    headline: "Accelerate demand with continuous creative & audience discovery.",
    body1:
      "Our strategists, designers, and engineers deploy Hanzo Insights, Campaigns, Social, and Flow to uncover non-obvious micro-audiences and ship relentless multi-channel creative tests.",
    body2:
      "From CES flagship reveals to 169M-reach cultural launches, we engineer acquisition systems that convert attention into measurable revenue.",
    ctaLabel: "View Practice Areas",
    ctaHref: "#practices",
    frameStart: KINETIC_BLOCK_COUNTS[0],
    frameCount: KINETIC_BLOCK_COUNTS[1],
    progressTitle: "Solutions",
    progressSubtitle: "Deploy sophisticated AI campaigns",
  },
  {
    index: 2,
    code: "03",
    tag: "Compounding ROI",
    eyebrow: "IMPRESSIVE ROI & PRODUCT-MARKET FIT",
    headline: "Outperform with closed-loop behavioral intelligence.",
    body1:
      "Over a decade of e-commerce, hardware, entertainment, and enterprise conversion data meets real-time attribution powered by Hanzo Science and Kai decision calibration.",
    body2:
      "Capital automatically shifts toward the highest-performing acquisition funnels — turning launch spikes into durable category dominance.",
    ctaLabel: "Browse 11 Case Studies",
    ctaHref: "#work",
    frameStart: KINETIC_BLOCK_COUNTS[0] + KINETIC_BLOCK_COUNTS[1],
    frameCount: KINETIC_BLOCK_COUNTS[2],
    progressTitle: "Compounding ROI",
    progressSubtitle: "Closed-loop attribution & capital allocation",
  },
];

export interface GrowthLoopStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  outcome: string;
  primitives: string[];
}

export const GROWTH_LOOP_STAGES: GrowthLoopStage[] = [
  {
    id: "discover",
    step: "01",
    title: "Discover Micro-Audiences",
    summary:
      "Continuously mine behavioral clusters, search intent, and social graph signals to locate high-converting pockets traditional media buyers miss.",
    outcome: "Like uncovering the 38% non-traditional buyer share on 100% Wolf.",
    primitives: ["Insights", "Science", "Social"],
  },
  {
    id: "generate",
    step: "02",
    title: "Generate & Test Creative",
    summary:
      "Run an always-on creative factory across landing pages, video, copy, and lifecycle sequences — shipping structured multivariate tests every week.",
    outcome: "From CES hardware films to dynamic personalized paid & email funnels.",
    primitives: ["Marketing", "Enso", "Campaigns"],
  },
  {
    id: "measure",
    step: "03",
    title: "Measure Real Behavior",
    summary:
      "Connect every impression, click, reservation, and enterprise touchpoint to real pipeline and revenue with unified first-party attribution.",
    outcome: "Zero vanity metrics — calibrated causal lift across every channel.",
    primitives: ["Insights", "CRM", "Science"],
  },
  {
    id: "reallocate",
    step: "04",
    title: "Reallocate Capital Automatically",
    summary:
      "Feed verified conversion telemetry into Kai decision rubrics and Flow automations so spend compounds into top-performing funnels.",
    outcome: "Disciplined unit economics at scale — up to 541:1 launch ROAS.",
    primitives: ["Kai", "Flow", "Campaigns"],
  },
];

export interface HanzoStackPrimitive {
  name: string;
  role: string;
  description: string;
}

export const HANZO_STACK_PRIMITIVES: HanzoStackPrimitive[] = [
  { name: "Insights", role: "Behavioral Telemetry", description: "Real-time cohort funnels, retention curves & intent clustering." },
  { name: "Campaigns", role: "Acquisition Engine", description: "Cross-channel paid, lifecycle & launch orchestration." },
  { name: "CRM", role: "Pipeline Truth", description: "Unified buyer records from first impression to closed revenue." },
  { name: "Social", role: "Cultural Distribution", description: "Creator networks, community loops & viral momentum." },
  { name: "Marketing", role: "Creative Factory", description: "High-velocity copy, landing systems & dynamic personalization." },
  { name: "Flow", role: "Event Automation", description: "Deterministic workflows connecting ads, checkout, CRM & ops." },
  { name: "Kai", role: "Calibrated Decisions", description: "Structured rubric scoring, anomaly gating & budget routing." },
  { name: "Enso", role: "Studio Workspace", description: "Collaborative design, code & agent execution surface." },
  { name: "Science", role: "Causal Attribution", description: "Holdout experiments, uplift modeling & ROAS verification." },
];

export interface PracticeArea {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: "01",
    title: "Intelligent Growth & Performance Systems",
    subtitle: "Compounding Acquisition Architecture",
    description:
      "We build self-optimizing acquisition machines: micro-audience discovery, always-on creative factories, first-party attribution, and tightly integrated paid + organic loops.",
    deliverables: [
      "Micro-audience modeling & demand mapping",
      "Autonomous creative & landing-page testing",
      "Full-funnel causal attribution & ROAS calibration",
      "Lifecycle CRM, email & retention loops",
    ],
  },
  {
    number: "02",
    title: "Brand, Product & Experience Design",
    subtitle: "Category-Defining Craft",
    description:
      "Monochrome-sharp brand systems, flagship launch sites, interactive kinetic web experiences, and production web & mobile applications built on modern design systems.",
    deliverables: [
      "Brand identity, positioning & narrative systems",
      "Kinetic flagship websites & conversion flows",
      "Design systems & @hanzo/ui component architecture",
      "Product UX for web, mobile & hardware companions",
    ],
  },
  {
    number: "03",
    title: "Enterprise AI Transformation & Agentic Operations",
    subtitle: "Hanzo OS Deployment",
    description:
      "Hands-on deployment of Hanzo Open Intelligence inside your organization — sovereign & private AI infrastructure, custom multi-agent workflows, and L3–L9 certified engineering teams.",
    deliverables: [
      "Hanzo OS & private/sovereign inference rollout",
      "Custom MCP tools, agent swarms & Kai guardrails",
      "Domain CRM, analytics & internal ops automation",
      "On-demand L3–L9 certified human Sensei specialists",
    ],
  },
  {
    number: "04",
    title: "Launch & Category Creation",
    subtitle: "High-Impact Market Entry",
    description:
      "End-to-end go-to-market orchestration for hardware, software, AI, and frontier networks — uniting CES keynotes, digital festivals, crowdfunding surges, and investor narratives.",
    deliverables: [
      "Global product launch & CES/flagship orchestration",
      "Investor, press & category narrative engineering",
      "Crowdfunding, waitlist & pre-order acceleration",
      "Community, creator & ecosystem mobilization",
    ],
  },
];

export const STUDIO_PHOTOS = [
  {
    src: "/assets/innovation/conference.png",
    alt: "Sensei executive strategy session on systems leverage points",
    caption: "Systems Leverage & Strategy Sessions",
  },
  {
    src: "/assets/innovation/hardwork.png",
    alt: "Sensei studio team executing a global product launch",
    caption: "Hands-On Launch Execution",
  },
  {
    src: "/assets/innovation/team.png",
    alt: "Sensei principals and partner founders at flagship event",
    caption: "Principals, Founders & Category Leaders",
  },
];
