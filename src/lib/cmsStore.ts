import { useState, useEffect } from "react";
import {
  STANDARD_HERO_CONFIGS,
  type StandardHeroPageKey,
  type StandardPageHeroConfig,
} from "@/data/heroConfigs";
import {
  CATALOG_SERVICES,
  type CatalogServiceItem,
} from "@/data/servicesCatalog";
import { servicesIndexHero } from "@/data/services";
import {
  CATALOG_CASE_STUDIES,
  caseStudiesIndexHero,
  type CatalogCaseStudyItem,
} from "@/data/caseStudiesCatalog";
import {
  CAMPUS_ENGAGEMENT,
  CAREER_VALUES,
  CATALOG_JOBS,
  careersIndexHero,
  type CatalogJobItem,
} from "@/data/careersCatalog";
import {
  CATALOG_BLOGS,
  blogsIndexHero,
  type CatalogBlogItem,
} from "@/data/blogsCatalog";
import { contactData, type OfficeLocation } from "@/data/contact";
import { MILESTONES, type Milestone } from "@/data/milestones";

export const CMS_STORAGE_KEY = "axia_new_concept_cms_v4";
export const CMS_UPDATE_EVENT = "axia-cms-update";

export interface NavLinkItem {
  label: string;
  path: string;
  darkAtTop: boolean;
}

export interface HeroPillarCard {
  num: string;
  title: string;
  description: string;
  target: string;
}

export interface AboutMetricBox {
  id: string;
  target: number;
  suffix: string;
  label: string;
  badge?: string;
}

export interface AboutCapabilityRow {
  num: string;
  title: string;
  image: string;
  summary: string;
}

export interface CareerValueCard {
  id: string;
  title: string;
  description: string;
}

export interface TestimonialCardItem {
  id: number | string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface SignalCardItem {
  tag: string;
  tc: "caution" | "route" | "plain";
  signal: string;
  lab: string;
  line: string;
  rtag: string;
  rc: "caution" | "route" | "plain";
  reply: string;
}

export interface FooterColumnItem {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export interface SitemapRouteItem {
  url: string;
  title: string;
  priority: string;
  changefreq: string;
  status: string;
}

export interface CMSData {
  documentId: string;
  lastPublished: string;
  status: "draft" | "published";

  navbar: {
    brandLine1: string;
    brandLine2: string;
    trademark: string;
    ctaLabel: string;
    ctaRoute: string;
    navLinks: NavLinkItem[];
  };

  footer: {
    wordmark: string;
    brandName: string;
    blurb: string;
    statusLabel: string;
    newsletterLabel: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterDoneLabel: string;
    copyright: string;
    columns: FooterColumnItem[];
    offices: Array<{ city: string; timeZone: string }>;
    legalLinks: Array<{ label: string; href: string }>;
  };

  getInTouchSection: {
    heading: string;
    leadText: string;
    subHeading: string;
    wordmark: string;
    bullets: Array<{ text: string; highlight: string }>;
    privacyNote: string;
    privacyEmail: string;
    submitButtonLabel: string;
  };

  pageHeroes: Record<StandardHeroPageKey, StandardPageHeroConfig>;

  homePage: {
    heroSection: {
      eyebrowItems: string[];
      headlineLine1: string;
      headlineLine2: string;
      supportingLine1: string;
      supportingLine2: string;
      backgroundImage: string;
      verticalLabels: string[];
      pillars: HeroPillarCard[];
      trustedHeading: string;
    };
    statementSection: {
      line1: string;
      line2: string;
      line3: string;
      line4: string;
      skipLabel: string;
    };
    aboutUsCanvas: {
      eyebrow: string;
      title: string;
      subtitle: string;
      badgeLabel: string;
      leftHeading: string;
      leftHighlight: string;
      paragraph1: string;
      paragraph2: string;
      stats: Array<{ value: string; description: string }>;
      pendulum: {
        brand: string;
        tagline: string;
        ctaLabel: string;
        links: Array<{ label: string; href: string }>;
        questions: string[];
        answers: string[];
      };
    };
    journeySection: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      milestones: Milestone[];
    };
    intelligenceEngine: {
      heading: string;
      description: string;
      interface01Label: string;
      interface02Label: string;
      interface03Label: string;
      riverTitle: string;
      riverSubtitle: string;
      orbStates: Array<{
        state: "working" | "searching" | "solving" | "connecting";
        label: string;
        desc: string;
      }>;
      signals: SignalCardItem[];
    };
    testimonialsSection: {
      heading: string;
      emoji: string;
      items: TestimonialCardItem[];
    };
  };

  aboutPage: {
    pillLabel: string;
    headlineText: string;
    inlineImage: string;
    rightBlurb: string;
    ctaLabel: string;
    ctaRoute: string;
    metrics: AboutMetricBox[];
    clientCloudEyebrow: string;
    clientCloudDescription: string;
    clients: Array<{ name: string; className?: string }>;
    capabilitiesBadge: string;
    capabilitiesYear: string;
    capabilities: AboutCapabilityRow[];
    ribbonPrimary: string;
    ribbonSecondary: string;
  };

  servicesPage: {
    catalogTitle: string;
    catalogIntro: string;
    searchPlaceholder: string;
    featuredSlug: string;
    featuredEyebrow: string;
  };
  servicesCatalog: CatalogServiceItem[];

  caseStudiesPage: {
    catalogTitle: string;
    catalogIntro: string;
    searchPlaceholder: string;
    featuredSlug: string;
  };
  caseStudiesCatalog: CatalogCaseStudyItem[];

  careersPage: {
    catalogTitle: string;
    catalogIntro: string;
    searchPlaceholder: string;
    featuredSlug: string;
    valuesEyebrow: string;
    valuesTitle: string;
    valuesSubtitle: string;
    values: CareerValueCard[];
    campusEngagement: {
      badge: string;
      title: string;
      paragraphs: string[];
      image: string;
      primaryCtaLabel: string;
      secondaryCtaLabel: string;
    };
  };
  careersCatalog: CatalogJobItem[];

  blogsPage: {
    catalogTitle: string;
    catalogIntro: string;
    searchPlaceholder: string;
    featuredSlug: string;
  };
  blogsCatalog: CatalogBlogItem[];

  contactPage: {
    eyebrow: string;
    title: string;
    description: string;
    emails: {
      general: string;
      sales: string;
      support: string;
      careers: string;
      info: string;
    };
    phones: {
      general: string;
    };
    hubsEyebrow: string;
    hubsTitle: string;
    hubsSubtitle: string;
    noteOnStreetAddresses: string;
    offices: OfficeLocation[];
  };

  robot: {
    name: string;
    status: "online" | "offline";
    welcomeMessage: string;
    systemPrompt: string;
    quickReplies: string[];
  };

  llm: {
    model: string;
    temperature: number;
    maxTokens: number;
    searchEnabled: boolean;
    groundednessThreshold: number;
  };

  sitemap: SitemapRouteItem[];

  visualOverrides?: Record<string, VisualElementOverride>;
}

export interface VisualElementOverride {
  route: string;
  selector: string;
  label?: string;
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  fontStyle?: string;
  underline?: boolean;
  strikethrough?: boolean;
  textAlign?: "left" | "center" | "right";
  color?: string;
  backgroundColor?: string;
  offsetX?: number;
  offsetY?: number;
}

export function getDefaultCMSData(): CMSData {
  return {
    documentId: "axia-kairos-new-concept-v4",
    lastPublished: new Date().toISOString(),
    status: "published",
    visualOverrides: {},

    navbar: {
      brandLine1: "AXIA",
      brandLine2: "KAIROS",
      trademark: "®",
      ctaLabel: "Talk to Us",
      ctaRoute: "/contact",
      navLinks: [
        { label: "About", path: "/about", darkAtTop: true },
        { label: "Services", path: "/services", darkAtTop: true },
        { label: "Case Studies", path: "/case-studies", darkAtTop: true },
        { label: "Careers", path: "/careers", darkAtTop: false },
        { label: "Blogs", path: "/blogs", darkAtTop: false },
        { label: "Contact", path: "/contact", darkAtTop: false },
      ],
    },

    footer: {
      wordmark: "AXIA KAIROS®",
      brandName: "Axia Kairos®",
      blurb:
        "AI, cloud modernization, and automation built directly on your SAP and enterprise systems. Global delivery across Canada, the USA, and India with 33+ enterprise implementations.",
      statusLabel: "Global delivery hubs operational · 99.9% client SLA",
      newsletterLabel: "Enterprise Intelligence Updates",
      newsletterPlaceholder: "Enter enterprise email for briefings...",
      newsletterButton: "Subscribe",
      newsletterDoneLabel: "Subscribed",
      copyright: `© ${new Date().getFullYear()} Axia Kairos Consulting Inc. All rights reserved.`,
      columns: [
        {
          title: "Services",
          links: [
            { label: "SAP Solutions & S/4HANA", href: "/services" },
            { label: "Cloud Platform Modernization", href: "/services" },
            { label: "Data Engineering & Analytics", href: "/services" },
            { label: "Enterprise AI & Automation", href: "/services" },
            { label: "Application Managed Services", href: "/services" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About Us", href: "/about" },
            { label: "Case Studies", href: "/case-studies" },
            { label: "Careers", href: "/careers" },
            { label: "Contact Us", href: "/contact" },
          ],
        },
        {
          title: "Insights",
          links: [
            { label: "Blogs & Thought Leadership", href: "/blogs" },
            { label: "SAP Migration Accelerators", href: "/services" },
            { label: "Security & Governance", href: "/about" },
            { label: "System Health & SLAs", href: "#status" },
          ],
        },
      ],
      offices: [
        { city: "Toronto, Canada", timeZone: "America/Toronto" },
        { city: "Dallas, USA", timeZone: "America/Chicago" },
        { city: "Bangalore, India", timeZone: "Asia/Kolkata" },
      ],
      legalLinks: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "SOC2 & Security Compliance", href: "#" },
        { label: "Enterprise Governance", href: "#" },
      ],
    },

    getInTouchSection: {
      heading: "Get In Touch",
      leadText:
        "Discover how Axia Kairos® can help you modernize SAP systems, deploy sovereign enterprise AI, and scale critical operations with confidence:",
      subHeading: "Get in touch today!",
      wordmark: "AXIA KAIROS®",
      bullets: [
        {
          text: "Schedule a consultation with an ",
          highlight: "enterprise AI & SAP architect",
        },
        {
          text: "Map out your transformation roadmap and ",
          highlight: "automation opportunities",
        },
        {
          text: "Launch with a structured 60-day clean-core & AI pilot",
          highlight: "",
        },
        {
          text: "Explore sovereign RAG, agentic workflows, and BTP accelerators",
          highlight: "",
        },
        {
          text: "Collaborate in real-time with our global engineering pods",
          highlight: "",
        },
        {
          text: "Access battle-tested SAP, cloud, and data integration blueprints",
          highlight: "",
        },
      ],
      privacyNote:
        "By submitting this form, you confirm that your details will be used by Axia Kairos® strictly to coordinate your architecture briefing and requested updates. You may opt out at any time via",
      privacyEmail: "privacy@axiakairos.com",
      submitButtonLabel: "Get In Touch",
    },

    pageHeroes: structuredClone(STANDARD_HERO_CONFIGS),

    homePage: {
      heroSection: {
        eyebrowItems: ["BUSINESS", "TECHNOLOGY", "PEOPLE"],
        headlineLine1: "Strategy that",
        headlineLine2: "moves you forward.",
        supportingLine1: "We help organisations navigate complexity,",
        supportingLine2: "make confident decisions and build lasting progress.",
        backgroundImage: "/assets/b.webp",
        verticalLabels: ["INSIGHT", "PEOPLE", "TECHNOLOGY", "IMPACT"],
        pillars: [
          {
            num: "01",
            title: "Consulting & Strategy",
            description: "Turn ambition into measurable outcomes.",
            target: "split",
          },
          {
            num: "02",
            title: "Technology Solutions",
            description: "Modernise, integrate and scale with confidence.",
            target: "split",
          },
          {
            num: "03",
            title: "People & Transformation",
            description: "Enable change that lasts.",
            target: "ourJourney",
          },
        ],
        trustedHeading: "TRUSTED BY GLOBAL ORGANISATIONS",
      },
      statementSection: {
        line1: "Axia Kairos® delivers AI, cloud, and automation",
        line2: "built directly on your SAP and enterprise systems,",
        line3: "empowering organizations to navigate complexity",
        line4: "and achieve sustainable digital transformation",
        skipLabel: "Skip to About →",
      },
      aboutUsCanvas: {
        eyebrow: "// About us",
        title: "About Us",
        subtitle:
          "AI-powered enterprise delivery built directly on your SAP and cloud foundations.",
        badgeLabel: "// About us",
        leftHeading: "From SAP roadmap to working AI in ",
        leftHighlight: "production.",
        paragraph1:
          "Axia Kairos® is a global management consulting firm helping organizations achieve enterprise modernization through SAP, cloud, data transformation, and more.",
        paragraph2:
          "With expertise across industries and markets, we simplify complexity, enhance performance, and deliver measurable outcomes, enabling clients to move from transformation vision to execution seamlessly.",
        stats: [
          {
            value: "33+ rollouts",
            description: "SAP S/4HANA, BTP & cloud enterprise transformations",
          },
          {
            value: "99.9% SLA",
            description: "Zero-downtime cutovers & 24/7 managed AIOps",
          },
          {
            value: "4 hubs",
            description: "Global delivery across India, USA, Canada & UAE",
          },
        ],
        pendulum: {
          brand: "AXIA KAIROS®",
          tagline: "Built by enterprise architects, for enterprise operators.",
          ctaLabel: "Explore Axia Kairos®",
          links: [
            { label: "SAP", href: "/services" },
            { label: "Cloud", href: "/services" },
            { label: "AI", href: "/services" },
            { label: "Journey", href: "#ourJourney" },
          ],
          questions: [
            "LEGACY\nSILOS?",
            "MANUAL\nWORKFLOWS?",
            "SLOW\nCUTOVERS?",
          ],
          answers: ["CLEAN\nCORE.", "AGENTIC\nAI.", "BUILT TO\nSCALE."],
        },
      },
      journeySection: {
        eyebrow: "// Our journey",
        heading: "Our Journey & Milestones",
        subtitle: "Built slowly, shipped cleanly, one milestone at a time.",
        milestones: structuredClone(MILESTONES),
      },
      intelligenceEngine: {
        heading: "Our Intelligence Engine",
        description:
          "Axia Kairos® engineers sovereign generative AI, private enterprise RAG, and multi-agent copilots that connect SAP S/4HANA, unstructured documents, and live operations into autonomous, mathematically auditable workflows.",
        interface01Label:
          "01 · Enterprise Blueprint Canvas · Autonomous SAP & ERP Workflows",
        interface02Label:
          "02 · Autonomous Signal Engine · Real-Time AI & Cloud Operations",
        interface03Label:
          "03 · Enterprise Value Flow · AI & Cloud Transformation Impact",
        riverTitle: "AI & Transformation Value Flow",
        riverSubtitle:
          "Where operational efficiencies originate, and which enterprise platforms they scale",
        orbStates: [
          {
            state: "working",
            label: "Thinking",
            desc: "Deep cognitive neural reasoning and autonomous multi-step problem decomposition across enterprise SAP workflows",
          },
          {
            state: "searching",
            label: "Searching",
            desc: "Global enterprise knowledge graph traversal and sub-second semantic context retrieval with private RAG",
          },
          {
            state: "solving",
            label: "Solving",
            desc: "Autonomous exception resolution, intelligent document processing, and mathematical constraint optimization",
          },
          {
            state: "connecting",
            label: "Connecting",
            desc: "Multi-agent neural constellation and distributed swarm orchestration across ERP, cloud, and messaging tools",
          },
        ],
        signals: [
          {
            tag: "Cloud Ops",
            tc: "route",
            signal: "Multi-cloud workloads scaled 3× this quarter",
            lab: "AI · FinOps",
            line: "Rebalancing Azure & AWS Kubernetes nodes —",
            rtag: "Optimized",
            rc: "route",
            reply: "38% compute cost saved with zero SLA latency",
          },
          {
            tag: "SAP S/4HANA",
            tc: "caution",
            signal: "Month-end invoice batch peaked 4× above baseline",
            lab: "AI · Clean Core",
            line: "Running autonomous BTP invoice reconciliation —",
            rtag: "Resolved",
            rc: "route",
            reply: "1,420 entries posted cleanly in 1.8 seconds",
          },
          {
            tag: "Private RAG",
            tc: "plain",
            signal: "Audit team queried 240 vendor compliance clauses",
            lab: "AI · Knowledge Graph",
            line: "Traversing sovereign enterprise document index —",
            rtag: "Verified",
            rc: "route",
            reply: "Cited exact policy clauses across 12,000 files",
          },
          {
            tag: "Agentic AI",
            tc: "caution",
            signal: "Port logistics delay flagged on EMEA shipment #409",
            lab: "AI · Orchestrator",
            line: "Simulating alternate warehouse & SAP stock route —",
            rtag: "Approved",
            rc: "route",
            reply: "Reroute approved in Teams; inventory updated",
          },
        ],
      },
      testimonialsSection: {
        heading: "2,000+ happy clients. One trusted partner",
        emoji: "⭐",
        items: [
          {
            id: 1,
            quote:
              "Axia Kairos® transformed our legacy ERP workflows with zero operational downtime. Their deep SAP BTP expertise and proactive managed services allowed us to scale seamlessly across our North American hubs.",
            name: "Sarah Jenkins",
            role: "VP of Enterprise Technology",
            initials: "SJ",
          },
          {
            id: 2,
            quote:
              "The automated document AI and process cutovers reduced our invoice reconciliation time by 82%. Outstanding execution, transparent delivery, and reliable enterprise governance.",
            name: "David Chen",
            role: "Chief Operating Officer",
            initials: "DC",
          },
          {
            id: 3,
            quote:
              "From multi-cloud platform modernization to sovereign data fabric design, Axia Kairos® delivered measurable business outcomes ahead of schedule. Truly a trusted partner.",
            name: "Michael Al-Mansoor",
            role: "Head of Digital Transformation",
            initials: "MA",
          },
        ],
      },
    },

    aboutPage: {
      pillLabel: "About us",
      headlineText:
        "We help enterprises scale through SAP advisory, cloud modernization, and autonomous AI systems that inspire resilience and lasting value.",
      inlineImage: "/assets/careers_team.webp",
      rightBlurb:
        "We deliver enterprise transformation solutions combining strategy, SAP architecture, cloud platforms, and sovereign AI to accelerate measurable business outcomes.",
      ctaLabel: "Get Quick Answer",
      ctaRoute: "/contact",
      metrics: [
        {
          id: "projects",
          target: 100,
          suffix: "+",
          label: "Enterprise Projects Completed",
        },
        {
          id: "clients",
          target: 50,
          suffix: "+",
          label: "Satisfied Loyal Clients",
          badge: "Retention Rise",
        },
        {
          id: "years",
          target: 16,
          suffix: "+",
          label: "Years of Consulting Experience",
        },
      ],
      clientCloudEyebrow:
        "Trusted by global enterprises building the future of SAP & AI.",
      clientCloudDescription:
        "From architecture blueprint to autonomous production.",
      clients: [
        { name: "SAP", className: "text-xl font-black italic tracking-tight" },
        { name: "Chevron", className: "text-lg font-bold tracking-tight" },
        { name: "Microsoft", className: "text-xl font-semibold tracking-tight" },
        {
          name: "Honeywell",
          className:
            "text-lg font-extrabold tracking-tight text-red-600 dark:text-red-500",
        },
        { name: "HITACHI", className: "text-lg font-black tracking-wide" },
        { name: "Coca-Cola", className: "text-xl font-serif font-bold italic" },
        { name: "Heineken", className: "text-lg font-bold tracking-tight" },
        { name: "Kellogg's", className: "text-xl font-serif font-bold italic" },
        { name: "PwC", className: "text-xl font-serif font-bold lowercase" },
        { name: "P&G", className: "text-lg font-extrabold tracking-wider" },
        {
          name: "adidas",
          className: "text-lg font-bold lowercase tracking-tight",
        },
        {
          name: "UNDER ARMOUR",
          className: "text-base font-black tracking-wide",
        },
        { name: "Valvoline", className: "text-lg font-bold tracking-tight" },
        { name: "ITC", className: "text-lg font-black tracking-widest" },
      ],
      capabilitiesBadge: "Core Services",
      capabilitiesYear: "©2026",
      capabilities: [
        {
          num: "01",
          title: "SAP S/4HANA",
          image: "/2.webp",
          summary:
            "Clean-core migrations, BTP extensibility, and resilient enterprise ERP transformations engineered for zero downtime.",
        },
        {
          num: "02",
          title: "Cloud & Data",
          image: "/4.webp",
          summary:
            "Multi-cloud infrastructure modernization, FinOps governance, and real-time enterprise data fabrics built to scale.",
        },
        {
          num: "03",
          title: "Enterprise AI",
          image: "/1.webp",
          summary:
            "Sovereign generative AI, private enterprise RAG, and autonomous multi-agent workflows integrated into daily operations.",
        },
        {
          num: "04",
          title: "Advisory & AMS",
          image: "/3.webp",
          summary:
            "Strategic program leadership and 24/7 AIOps managed application support across North America, EMEA, and APAC.",
        },
      ],
      ribbonPrimary:
        "From Legacy to Autonomous AI   ·   From Strategy to Execution   ·   From Legacy to Autonomous AI   ·   From Strategy to Execution   ·   ",
      ribbonSecondary:
        "SAP S/4HANA & Cloud Modernization   ·   Trusted Enterprise Advisory   ·   SAP S/4HANA & Cloud Modernization   ·   Trusted Enterprise Advisory   ·   ",
    },

    servicesPage: {
      catalogTitle: `${servicesIndexHero.title} Catalog`,
      catalogIntro: servicesIndexHero.intro,
      searchPlaceholder: "Search SAP, AI, Cloud, Security...",
      featuredSlug: "sap-implementation-advisory-and-support",
      featuredEyebrow: "Flagship Enterprise Practice",
    },
    servicesCatalog: structuredClone(CATALOG_SERVICES),

    caseStudiesPage: {
      catalogTitle: caseStudiesIndexHero.title,
      catalogIntro: caseStudiesIndexHero.intro,
      searchPlaceholder: "Search SAP, Datasphere, Retail, BFSI...",
      featuredSlug: "cloud-modernization-retail",
    },
    caseStudiesCatalog: structuredClone(CATALOG_CASE_STUDIES),

    careersPage: {
      catalogTitle: careersIndexHero.title,
      catalogIntro: careersIndexHero.intro,
      searchPlaceholder: "Search SAP, SAC, India, Canada...",
      featuredSlug: "senior-sap-consultants",
      valuesEyebrow: "OUR CORE CULTURE",
      valuesTitle: "Our Values",
      valuesSubtitle:
        "At our core, we believe in fostering an environment where talent thrives and innovation flourishes.",
      values: structuredClone(CAREER_VALUES),
      campusEngagement: {
        badge: CAMPUS_ENGAGEMENT.badge,
        title: CAMPUS_ENGAGEMENT.title,
        paragraphs: [...CAMPUS_ENGAGEMENT.paragraphs],
        image: CAMPUS_ENGAGEMENT.image,
        primaryCtaLabel: "Explore Early Talent",
        secondaryCtaLabel: "Contact Us",
      },
    },
    careersCatalog: structuredClone(CATALOG_JOBS),

    blogsPage: {
      catalogTitle: blogsIndexHero.title,
      catalogIntro: blogsIndexHero.intro,
      searchPlaceholder: "Search AI, SAP, Cloud, Security...",
      featuredSlug:
        "why-managed-it-services-are-vital-for-enterprise-agility",
    },
    blogsCatalog: structuredClone(CATALOG_BLOGS),

    contactPage: {
      eyebrow: "CONTACT AXIA KAIROS®",
      title: "Let's build what's next.",
      description:
        "Reach our global advisory team across North America, EMEA, and APAC. Connect with a principal consultant to discuss your strategic enterprise initiatives.",
      emails: { ...contactData.emails },
      phones: { ...contactData.phones },
      hubsEyebrow: "GLOBAL FOOTPRINT",
      hubsTitle: "Corporate Operating Hubs",
      hubsSubtitle:
        "Global presence serving enterprise leaders across North America, India, and the Middle East.",
      noteOnStreetAddresses: contactData.noteOnStreetAddresses,
      offices: structuredClone(contactData.offices),
    },

    robot: {
      name: "Axia Kairos AI Advisor",
      status: "online",
      welcomeMessage:
        "Welcome to Axia Kairos®. Ask me anything about SAP S/4HANA clean-core migrations, cloud modernization, sovereign AI, or enterprise advisory.",
      systemPrompt:
        "You are the Axia Kairos® Enterprise Transformation Assistant covering SAP, Cloud, Data Engineering, Autonomous AI, Case Studies, Careers, and Global Advisory hubs.",
      quickReplies: [
        "Tell me about SAP S/4HANA migrations",
        "Show case studies with verified metrics",
        "What open roles are hiring?",
      ],
    },

    llm: {
      model: "claude-haiku-5-5",
      temperature: 0.2,
      maxTokens: 1024,
      searchEnabled: true,
      groundednessThreshold: 0.72,
    },

    sitemap: [
      {
        url: "/",
        title: "Home - Enterprise Transformation & AI Delivery",
        priority: "1.0",
        changefreq: "weekly",
        status: "Indexed",
      },
      {
        url: "/about",
        title: "About Axia Kairos® & Global Advisory",
        priority: "0.8",
        changefreq: "monthly",
        status: "Indexed",
      },
      {
        url: "/services",
        title: "Services Catalog (12 Enterprise Practices)",
        priority: "0.9",
        changefreq: "weekly",
        status: "Indexed",
      },
      {
        url: "/case-studies",
        title: "Case Studies Catalog (10 Enterprise Transformations)",
        priority: "0.9",
        changefreq: "weekly",
        status: "Indexed",
      },
      {
        url: "/careers",
        title: "Careers & Open Positions",
        priority: "0.8",
        changefreq: "weekly",
        status: "Indexed",
      },
      {
        url: "/blogs",
        title: "Blogs & Architecture Briefings",
        priority: "0.8",
        changefreq: "daily",
        status: "Indexed",
      },
      {
        url: "/contact",
        title: "Contact & Global Operating Hubs",
        priority: "0.9",
        changefreq: "monthly",
        status: "Indexed",
      },
    ],
  };
}

function deepMergeSection<T extends object>(
  defaults: T,
  override: Partial<T> | undefined
): T {
  if (!override || typeof override !== "object") return defaults;
  return { ...defaults, ...override };
}

export function mergeWithDefaults(parsed: any): CMSData {
  const defaults = getDefaultCMSData();
  if (!parsed || typeof parsed !== "object") return defaults;

  return {
    ...defaults,
    ...parsed,
    navbar: deepMergeSection(defaults.navbar, parsed.navbar),
    footer: deepMergeSection(defaults.footer, parsed.footer),
    getInTouchSection: deepMergeSection(
      defaults.getInTouchSection,
      parsed.getInTouchSection
    ),
    pageHeroes: {
      about: deepMergeSection(defaults.pageHeroes.about, parsed.pageHeroes?.about),
      services: deepMergeSection(
        defaults.pageHeroes.services,
        parsed.pageHeroes?.services
      ),
      "case-studies": deepMergeSection(
        defaults.pageHeroes["case-studies"],
        parsed.pageHeroes?.["case-studies"]
      ),
      careers: deepMergeSection(
        defaults.pageHeroes.careers,
        parsed.pageHeroes?.careers
      ),
      blogs: deepMergeSection(defaults.pageHeroes.blogs, parsed.pageHeroes?.blogs),
    },
    homePage: {
      heroSection: deepMergeSection(
        defaults.homePage.heroSection,
        parsed.homePage?.heroSection
      ),
      statementSection: deepMergeSection(
        defaults.homePage.statementSection,
        parsed.homePage?.statementSection
      ),
      aboutUsCanvas: deepMergeSection(
        defaults.homePage.aboutUsCanvas,
        parsed.homePage?.aboutUsCanvas
      ),
      journeySection: deepMergeSection(
        defaults.homePage.journeySection,
        parsed.homePage?.journeySection
      ),
      intelligenceEngine: deepMergeSection(
        defaults.homePage.intelligenceEngine,
        parsed.homePage?.intelligenceEngine
      ),
      testimonialsSection: deepMergeSection(
        defaults.homePage.testimonialsSection,
        parsed.homePage?.testimonialsSection
      ),
    },
    aboutPage: deepMergeSection(defaults.aboutPage, parsed.aboutPage),
    servicesPage: deepMergeSection(defaults.servicesPage, parsed.servicesPage),
    servicesCatalog: Array.isArray(parsed.servicesCatalog)
      ? parsed.servicesCatalog
      : defaults.servicesCatalog,
    caseStudiesPage: deepMergeSection(
      defaults.caseStudiesPage,
      parsed.caseStudiesPage
    ),
    caseStudiesCatalog: Array.isArray(parsed.caseStudiesCatalog)
      ? parsed.caseStudiesCatalog
      : defaults.caseStudiesCatalog,
    careersPage: deepMergeSection(defaults.careersPage, parsed.careersPage),
    careersCatalog: Array.isArray(parsed.careersCatalog)
      ? parsed.careersCatalog
      : defaults.careersCatalog,
    blogsPage: deepMergeSection(defaults.blogsPage, parsed.blogsPage),
    blogsCatalog: Array.isArray(parsed.blogsCatalog)
      ? parsed.blogsCatalog
      : defaults.blogsCatalog,
    contactPage: {
      ...deepMergeSection(defaults.contactPage, parsed.contactPage),
      emails: deepMergeSection(
        defaults.contactPage.emails,
        parsed.contactPage?.emails
      ),
      phones: deepMergeSection(
        defaults.contactPage.phones,
        parsed.contactPage?.phones
      ),
    },
    robot: deepMergeSection(defaults.robot, parsed.robot),
    llm: deepMergeSection(defaults.llm, parsed.llm),
    sitemap: Array.isArray(parsed.sitemap) ? parsed.sitemap : defaults.sitemap,
    visualOverrides:
      parsed.visualOverrides && typeof parsed.visualOverrides === "object"
        ? parsed.visualOverrides
        : {},
  };
}

export const CMS_PREVIEW_FRAME_NAME = "AXIA_LIVE_PREVIEW";
export const CMS_PREVIEW_DRAFT_MSG = "AXIA_CMS_PREVIEW_DRAFT";
export const CMS_PREVIEW_READY_MSG = "AXIA_CMS_PREVIEW_READY";
export const CMS_PREVIEW_SELECT_MSG = "AXIA_CMS_PREVIEW_SELECT";
export const CMS_PREVIEW_PATCH_MSG = "AXIA_CMS_PREVIEW_PATCH";
export const CMS_PREVIEW_MODE_MSG = "AXIA_CMS_PREVIEW_MODE";

let previewDraftOverride: CMSData | null = null;
let previewListenerRegistered = false;

export function isLivePreviewFrame(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.name === CMS_PREVIEW_FRAME_NAME ||
    new URLSearchParams(window.location.search).get("cmsPreview") === "1"
  );
}

function ensurePreviewChannel() {
  if (typeof window === "undefined" || previewListenerRegistered) return;
  if (!isLivePreviewFrame()) return;
  previewListenerRegistered = true;

  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin) return;
    if (event.data?.type === CMS_PREVIEW_DRAFT_MSG && event.data?.data) {
      previewDraftOverride = mergeWithDefaults(event.data.data);
      window.dispatchEvent(
        new CustomEvent(CMS_UPDATE_EVENT, { detail: previewDraftOverride })
      );
    }
  });

  if (window.parent && window.parent !== window) {
    window.parent.postMessage(
      { type: CMS_PREVIEW_READY_MSG },
      window.location.origin
    );
  }
}

export function loadCMSData(): CMSData {
  ensurePreviewChannel();
  if (isLivePreviewFrame() && previewDraftOverride) {
    return previewDraftOverride;
  }
  const defaults = getDefaultCMSData();
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return defaults;
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return defaults;
  }
}

export function saveCMSData(data: CMSData): CMSData {
  const payload: CMSData = {
    ...data,
    lastPublished: new Date().toISOString(),
    status: data.status || "published",
  };
  if (typeof window !== "undefined") {
    localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent(CMS_UPDATE_EVENT, { detail: payload }));
  }
  return payload;
}

export function resetCMSData(): CMSData {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CMS_STORAGE_KEY);
  }
  const defaults = getDefaultCMSData();
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(CMS_UPDATE_EVENT, { detail: defaults })
    );
  }
  return defaults;
}

export function exportCMSData(customData?: CMSData): void {
  const data = customData ?? loadCMSData();
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `axiakairos-cms-backup-${new Date()
    .toISOString()
    .slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importCMSData(jsonStr: string): CMSData | null {
  try {
    const parsed = mergeWithDefaults(JSON.parse(jsonStr));
    return saveCMSData(parsed);
  } catch {
    return null;
  }
}

export function useCMS(): CMSData {
  const [data, setData] = useState<CMSData>(loadCMSData);

  useEffect(() => {
    ensurePreviewChannel();
    const handleUpdate = (e: Event) => {
      const ce = e as CustomEvent<CMSData>;
      if (ce.detail) {
        setData(ce.detail);
      } else {
        setData(loadCMSData());
      }
    };
    window.addEventListener(CMS_UPDATE_EVENT, handleUpdate);
    return () => window.removeEventListener(CMS_UPDATE_EVENT, handleUpdate);
  }, []);

  return data;
}

export async function syncCMSFromServer(): Promise<CMSData | null> {
  if (typeof window === "undefined") return null;
  if (isLivePreviewFrame() && previewDraftOverride) {
    return previewDraftOverride;
  }
  try {
    const custom = localStorage.getItem("axia_backend_url") || "";
    const envBase = (import.meta as any).env?.VITE_API_URL || "";
    const apiBase = (custom || envBase).replace(/\/$/, "");
    const res = await fetch(`${apiBase}/api/content`);
    if (res.ok) {
      const json = await res.json();
      if (json && json.data && json.data.homePage) {
        const merged = mergeWithDefaults(json.data);
        saveCMSData(merged);
        return merged;
      }
    }
  } catch {
    // Offline / localStorage fallback
  }
  return null;
}
