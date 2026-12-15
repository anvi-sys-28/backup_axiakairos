export interface HeroReviewCard {
  author: string;
  quote: string;
  category: string;
  avatar: string;
  stars?: number;
}

export interface HeroProfileItem {
  title: string;
  subtitle: string;
  avatar: string;
}

export interface HeroBrandLogo {
  name: string;
  src: string;
}

export type StandardHeroPageKey =
  | "about"
  | "services"
  | "case-studies"
  | "careers"
  | "blogs";

export interface StandardPageHeroConfig {
  badge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  description: string;
  underlinedPhrase: string;
  descriptionTail: string;
  ctaLabel: string;
  ctaTargetId?: string;
  ctaRoute?: string;
  cards: HeroReviewCard[];
  profiles: HeroProfileItem[];
  brandSets: HeroBrandLogo[][];
}

export const CLIENT_BRAND_SETS: HeroBrandLogo[][] = [
  [
    { name: "SAP", src: "/logos/clients/sap.webp" },
    { name: "PwC", src: "/logos/clients/pwc.webp" },
    { name: "Honeywell", src: "/logos/clients/honeywell.webp" },
  ],
  [
    { name: "Chevron", src: "/logos/clients/chevron.webp" },
    { name: "Hitachi", src: "/logos/clients/hitachi.webp" },
    { name: "Coca-Cola", src: "/logos/clients/coca_cola.webp" },
  ],
  [
    { name: "Heineken", src: "/logos/clients/heineken.webp" },
    { name: "P&G", src: "/logos/clients/pg.webp" },
    { name: "adidas", src: "/logos/clients/adidas.webp" },
  ],
  [
    { name: "Under Armour", src: "/logos/clients/under_armour.webp" },
    { name: "Valvoline", src: "/logos/clients/valvoline.webp" },
    { name: "Ally", src: "/logos/clients/ally.webp" },
  ],
];

export const STANDARD_HERO_CONFIGS: Record<
  StandardHeroPageKey,
  StandardPageHeroConfig
> = {
  about: {
    badge: "ABOUT AXIA KAIROS®",
    headlinePrefix: "Global",
    headlineHighlight: "Enterprise Advisory",
    headlineSuffix: "& AI Delivery.",
    description: "Built on 16+ years of leadership across",
    underlinedPhrase: "SAP S/4HANA, cloud platforms, and AI",
    descriptionTail: ". Trusted by enterprise operators across 4 global hubs.",
    ctaLabel: "Explore About Us",
    ctaTargetId: "aboutMetrics",
    cards: [
      {
        author: "ENTERPRISE LEADERSHIP",
        quote:
          "33+ successful SAP S/4HANA and enterprise cloud rollouts delivered with zero operational downtime.",
        category: "SAP S/4HANA & CLEAN CORE",
        avatar: "/assets/careers_team.webp",
      },
      {
        author: "GLOBAL DELIVERY",
        quote:
          "Seamless 24/7 engineering pods uniting principal architects across Toronto, Dallas, Bangalore, and Dubai.",
        category: "CROSS-BORDER EXECUTION",
        avatar: "/2.webp",
      },
      {
        author: "AUTONOMOUS AI",
        quote:
          "Sovereign generative AI and private enterprise RAG models grounded directly in regulated ERP workflows.",
        category: "ENTERPRISE INTELLIGENCE",
        avatar: "/1.webp",
      },
    ],
    profiles: [
      {
        title: "Principal Advisory Desk",
        subtitle: "Toronto · Dallas · Bangalore · Dubai",
        avatar: "/assets/careers_team.webp",
      },
      {
        title: "SAP Clean-Core Architects",
        subtitle: "33+ enterprise ERP transformations",
        avatar: "/2.webp",
      },
      {
        title: "Autonomous AI Engineering",
        subtitle: "Sovereign RAG & multi-agent workflows",
        avatar: "/1.webp",
      },
    ],
    brandSets: CLIENT_BRAND_SETS,
  },
  services: {
    badge: "OUR SERVICES",
    headlinePrefix: "Enterprise",
    headlineHighlight: "SAP & Autonomous AI",
    headlineSuffix: "Capabilities.",
    description: "End-to-end engineering spanning",
    underlinedPhrase: "managed IT services, cloud modernization",
    descriptionTail: ", and multi-agent process automation at global scale.",
    ctaLabel: "Explore Services",
    ctaTargetId: "servicesCatalog",
    cards: [
      {
        author: "MANAGED SERVICES",
        quote:
          "Proactive SLA-backed SAP application monitoring, AIOps self-healing, and continuous clean-core governance.",
        category: "APPLICATION MANAGED SERVICES",
        avatar: "/2.webp",
      },
      {
        author: "PROCESS AUTOMATION",
        quote:
          "Cognitive document AI and SAP BTP workflow orchestration reducing invoice cycle times by 80%.",
        category: "INTELLIGENT AUTOMATION",
        avatar: "/3.webp",
      },
      {
        author: "CLOUD & DATA",
        quote:
          "Hyperscaler landing zones, Kubernetes FinOps optimization, and real-time enterprise data fabrics.",
        category: "MULTI-CLOUD MODERNIZATION",
        avatar: "/4.webp",
      },
    ],
    profiles: [
      {
        title: "24/7 Managed Ops Lead",
        subtitle: "99.9% SLA · Proactive AIOps response",
        avatar: "/2.webp",
      },
      {
        title: "BTP Automation Architect",
        subtitle: "80% faster enterprise workflows",
        avatar: "/3.webp",
      },
      {
        title: "Cloud Platform Practice",
        subtitle: "AWS, Azure & Google Cloud modernization",
        avatar: "/4.webp",
      },
    ],
    brandSets: CLIENT_BRAND_SETS,
  },
  "case-studies": {
    badge: "CASE STUDIES",
    headlinePrefix: "Verified",
    headlineHighlight: "Transformation",
    headlineSuffix: "Client Outcomes.",
    description: "Measurable impact across",
    underlinedPhrase: "zero-downtime ERP cutovers and sovereign AI",
    descriptionTail: " for Fortune 500 and high-growth global enterprises.",
    ctaLabel: "Explore Case Studies",
    ctaTargetId: "caseStudiesContent",
    cards: [
      {
        author: "SARAH JENKINS · VP TECH",
        quote:
          "Axia Kairos® transformed our legacy ERP workflows with zero operational downtime across our North American hubs.",
        category: "SAP BTP & MANAGED OPS",
        avatar: "/2.webp",
      },
      {
        author: "DAVID CHEN · COO",
        quote:
          "Automated document AI and clean-core cutovers reduced our invoice reconciliation time by 82% in production.",
        category: "DOCUMENT AI & AUTOMATION",
        avatar: "/3.webp",
      },
      {
        author: "MICHAEL AL-MANSOOR",
        quote:
          "From multi-cloud platform modernization to sovereign data fabric design, outcomes arrived ahead of schedule.",
        category: "CLOUD & DATA FABRIC",
        avatar: "/5.webp",
      },
    ],
    profiles: [
      {
        title: "Sarah Jenkins · VP Tech",
        subtitle: "North America SAP BTP rollout",
        avatar: "/2.webp",
      },
      {
        title: "David Chen · COO",
        subtitle: "82% faster invoice reconciliation",
        avatar: "/3.webp",
      },
      {
        title: "Michael Al-Mansoor",
        subtitle: "Multi-cloud & sovereign data fabric",
        avatar: "/5.webp",
      },
    ],
    brandSets: CLIENT_BRAND_SETS,
  },
  careers: {
    badge: "CAREERS AT AXIA KAIROS®",
    headlinePrefix: "Build With",
    headlineHighlight: "Global Engineering",
    headlineSuffix: "Architects.",
    description: "Join multidisciplinary teams shipping",
    underlinedPhrase: "enterprise AI systems and SAP clean-core platforms",
    descriptionTail: " across Canada, USA, India, and the UAE.",
    ctaLabel: "Explore Opportunities",
    ctaTargetId: "careersContent",
    cards: [
      {
        author: "BANGALORE HUB · INDIA",
        quote:
          "Collaborate closely with principal SAP S/4HANA and Generative AI architects building production software.",
        category: "CORE ENGINEERING & AI",
        avatar: "/assets/careers_team.webp",
      },
      {
        author: "TORONTO & DALLAS",
        quote:
          "Lead executive discovery, clean-core roadmaps, and enterprise architecture advisory for Fortune 500 teams.",
        category: "ENTERPRISE ADVISORY",
        avatar: "/4.webp",
      },
      {
        author: "DUBAI HUB · EMEA",
        quote:
          "Architect sovereign cloud infrastructure and agentic ERP workflows for high-growth regional leaders.",
        category: "EMEA CLOUD & DATA",
        avatar: "/1.webp",
      },
    ],
    profiles: [
      {
        title: "Bangalore Delivery Center",
        subtitle: "SAP, Cloud & Applied GenAI Engineering",
        avatar: "/assets/careers_team.webp",
      },
      {
        title: "Toronto & Dallas Hubs",
        subtitle: "Enterprise Advisory & Solution Leads",
        avatar: "/4.webp",
      },
      {
        title: "Dubai EMEA Hub",
        subtitle: "GCC Cloud & Sovereign AI Practice",
        avatar: "/1.webp",
      },
    ],
    brandSets: CLIENT_BRAND_SETS,
  },
  blogs: {
    badge: "INSIGHTS & BLOGS",
    headlinePrefix: "Executive",
    headlineHighlight: "Architecture & AI",
    headlineSuffix: "Briefings.",
    description: "Deep technical perspectives on",
    underlinedPhrase: "clean-core SAP governance, private RAG",
    descriptionTail: ", and multi-cloud FinOps strategies from principal consultants.",
    ctaLabel: "Read Perspectives",
    ctaTargetId: "blogsContent",
    cards: [
      {
        author: "AI ARCHITECTURE BRIEF",
        quote:
          "Designing zero-trust private RAG pipelines that ground autonomous agents directly in audited SAP ERP schemas.",
        category: "SOVEREIGN ENTERPRISE AI",
        avatar: "/1.webp",
      },
      {
        author: "SAP ADVISORY NOTE",
        quote:
          "Decoupling legacy ABAP customizations through side-by-side SAP BTP extensions for faster release cycles.",
        category: "CLEAN CORE STRATEGY",
        avatar: "/2.webp",
      },
      {
        author: "CLOUD FINOPS PLAYBOOK",
        quote:
          "Cutting multi-cloud Kubernetes & data warehouse spend by 38% while preserving strict financial SLAs.",
        category: "CLOUD INFRASTRUCTURE",
        avatar: "/4.webp",
      },
    ],
    profiles: [
      {
        title: "Sovereign AI Research",
        subtitle: "Auditable RAG & multi-agent engineering",
        avatar: "/1.webp",
      },
      {
        title: "SAP Architecture Notes",
        subtitle: "Side-by-side BTP extensibility guides",
        avatar: "/2.webp",
      },
      {
        title: "Cloud FinOps Insights",
        subtitle: "38% compute cost optimization playbooks",
        avatar: "/4.webp",
      },
    ],
    brandSets: CLIENT_BRAND_SETS,
  },
};
