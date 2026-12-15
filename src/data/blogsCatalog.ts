import { blogs, blogsIndexHero, type BlogPost } from "./blogs";

export type BlogTopicArea =
  | "AI, Data & Emerging Tech"
  | "Cloud, SAP & Infrastructure"
  | "Digital Strategy, Commerce & Security";

export type BlogCategoryFilter =
  | "AI & Automation"
  | "Data & Analytics"
  | "Cloud & Managed IT"
  | "SAP & Transformation"
  | "Cybersecurity & Trust"
  | "Digital Commerce";

export type BlogReadingTimeFilter = "4 min read" | "5 min read";
export type BlogPublishedWindowFilter = "November 2025" | "October 2025";

export interface CatalogBlogItem {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  topicArea: BlogTopicArea;
  category: BlogCategoryFilter;
  readingTimeLabel: BlogReadingTimeFilter;
  publishedWindow: BlogPublishedWindowFilter;
  formattedDate: string;
  dateTimestamp: number;
  author: string;
  keywords: string[];
  post: BlogPost;
}

export const BLOG_TOPIC_AREAS: BlogTopicArea[] = [
  "AI, Data & Emerging Tech",
  "Cloud, SAP & Infrastructure",
  "Digital Strategy, Commerce & Security",
];

export const BLOG_CATEGORY_FILTERS: BlogCategoryFilter[] = [
  "AI & Automation",
  "Data & Analytics",
  "Cloud & Managed IT",
  "SAP & Transformation",
  "Cybersecurity & Trust",
  "Digital Commerce",
];

export const BLOG_READING_TIME_FILTERS: BlogReadingTimeFilter[] = [
  "4 min read",
  "5 min read",
];

export const BLOG_PUBLISHED_WINDOWS: BlogPublishedWindowFilter[] = [
  "November 2025",
  "October 2025",
];

const BLOG_META_MAP: Record<
  string,
  {
    topicArea: BlogTopicArea;
    category: BlogCategoryFilter;
    author: string;
    keywords: string[];
  }
> = {
  "why-managed-it-services-are-vital-for-enterprise-agility": {
    topicArea: "Cloud, SAP & Infrastructure",
    category: "Cloud & Managed IT",
    author: "Axia Kairos Advisory",
    keywords: [
      "Managed IT Services",
      "Enterprise Agility",
      "IT Outsourcing",
      "Business Continuity",
      "AIOps",
    ],
  },
  "data-driven-decisions-how-analytics-transforms-enterprise-strategy": {
    topicArea: "AI, Data & Emerging Tech",
    category: "Data & Analytics",
    author: "Axia Kairos Data Practice",
    keywords: [
      "Data Analytics",
      "Decision Intelligence",
      "Enterprise Strategy",
      "Data Governance",
      "Data Mesh",
    ],
  },
  "redefining-customer-journeys-through-digital-commerce-solutions": {
    topicArea: "Digital Strategy, Commerce & Security",
    category: "Digital Commerce",
    author: "Axia Kairos Digital Team",
    keywords: [
      "Digital Commerce",
      "Customer Journey",
      "Omnichannel Retail",
      "Personalization",
      "E-Commerce Architecture",
    ],
  },
  "io-t-and-ai-driving-the-next-wave-of-intelligent-enterprise-operations": {
    topicArea: "AI, Data & Emerging Tech",
    category: "AI & Automation",
    author: "Axia Kairos AI Lab",
    keywords: [
      "IoT",
      "Artificial Intelligence",
      "Predictive Maintenance",
      "Edge AI",
      "Hyperautomation",
    ],
  },
  "blockchain-in-business-transforming-trust-into-competitive-advantage": {
    topicArea: "AI, Data & Emerging Tech",
    category: "Cybersecurity & Trust",
    author: "Axia Kairos Research",
    keywords: [
      "Blockchain",
      "Digital Trust",
      "Smart Contracts",
      "Supply Chain Transparency",
      "Enterprise Ledger",
    ],
  },
  "cloud-modernization-the-foundation-of-scalable-enterprise-growth": {
    topicArea: "Cloud, SAP & Infrastructure",
    category: "Cloud & Managed IT",
    author: "Axia Kairos Cloud Practice",
    keywords: [
      "Cloud Modernization",
      "Scalable Architecture",
      "Multi-Cloud Governance",
      "Cloud FinOps",
      "Enterprise Growth",
    ],
  },
  "the-new-frontier-of-cybersecurity-building-enterprise-resilience": {
    topicArea: "Digital Strategy, Commerce & Security",
    category: "Cybersecurity & Trust",
    author: "Axia Kairos Security",
    keywords: [
      "Cybersecurity",
      "Enterprise Resilience",
      "Zero Trust",
      "Risk Management",
      "Cloud Security",
    ],
  },
  "automation-beyond-efficiency-building-smarter-enterprises-with-ai": {
    topicArea: "AI, Data & Emerging Tech",
    category: "AI & Automation",
    author: "Axia Kairos AI Lab",
    keywords: [
      "AI Automation",
      "Intelligent Enterprise",
      "Process Optimization",
      "Cognitive Workflows",
      "Enterprise AI",
    ],
  },
  "how-digital-transformation-drives-sustainable-business-growth": {
    topicArea: "Digital Strategy, Commerce & Security",
    category: "SAP & Transformation",
    author: "Axia Kairos Advisory",
    keywords: [
      "Digital Transformation",
      "Sustainable Growth",
      "Business Modernization",
      "Technology Roadmap",
      "Operational Agility",
    ],
  },
  "top-5-challenges-in-sap-migration-and-how-to-overcome-them": {
    topicArea: "Cloud, SAP & Infrastructure",
    category: "SAP & Transformation",
    author: "Axia Kairos SAP Practice",
    keywords: [
      "SAP Migration",
      "SAP S/4HANA",
      "Data Migration",
      "Change Management",
      "Clean Core Strategy",
    ],
  },
};

export const CATALOG_BLOGS: CatalogBlogItem[] = blogs.map((post) => {
  const meta = BLOG_META_MAP[post.slug] ?? {
    topicArea: "Cloud, SAP & Infrastructure" as BlogTopicArea,
    category: "SAP & Transformation" as BlogCategoryFilter,
    author: "Axia Kairos® Editorial",
    keywords: ["Digital Transformation", "Enterprise Architecture"],
  };

  const readingTimeLabel: BlogReadingTimeFilter =
    post.readingTimeMinutes >= 5 ? "5 min read" : "4 min read";

  const publishedWindow: BlogPublishedWindowFilter =
    post.formattedDate.startsWith("November")
      ? "November 2025"
      : "October 2025";

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    image: post.coverImage,
    topicArea: meta.topicArea,
    category: meta.category,
    readingTimeLabel,
    publishedWindow,
    formattedDate: post.formattedDate,
    dateTimestamp: new Date(post.date).getTime() || 0,
    author: meta.author,
    keywords: meta.keywords,
    post,
  };
});

export { blogsIndexHero };
