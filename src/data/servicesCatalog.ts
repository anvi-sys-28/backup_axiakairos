import { servicesData, type Service } from "./services";

export type PracticeArea =
  | "AI, Automation & Data"
  | "SAP & Cloud Infrastructure"
  | "Cybersecurity & Managed Ops"
  | "Advisory & Digital Platforms";

export type ServiceCategoryFilter =
  | "Enterprise AI & Data"
  | "SAP & ERP Architecture"
  | "Cloud & Cybersecurity"
  | "Managed IT Operations"
  | "Advisory & Digital Products";

export type DeliveryModelFilter =
  | "Turnkey Implementation"
  | "24/7 Managed SLA"
  | "Strategic Advisory"
  | "Custom Engineering";

export type PlatformEcosystemFilter =
  | "SAP S/4HANA & BTP"
  | "AWS / Azure / GCP"
  | "AI, RPA & Blockchain"
  | "Zero-Trust Security";

export interface CatalogServiceItem {
  service: Service;
  slug: string;
  title: string;
  shortDescription: string;
  practiceArea: PracticeArea;
  category: ServiceCategoryFilter;
  deliveryModel: DeliveryModelFilter;
  platform: PlatformEcosystemFilter;
  badge: string;
  badgeSecondary?: string;
  image: string;
  deliveryLabel: string;
  portfolioCount: number;
}

const CATALOG_META_MAP: Record<
  string,
  Omit<CatalogServiceItem, "service" | "slug" | "title" | "shortDescription" | "portfolioCount">
> = {
  "sap-implementation-advisory-and-support": {
    practiceArea: "SAP & Cloud Infrastructure",
    category: "SAP & ERP Architecture",
    deliveryModel: "Turnkey Implementation",
    platform: "SAP S/4HANA & BTP",
    badge: "FLAGSHIP",
    badgeSecondary: "SAP S/4HANA",
    image: "/assets/services/sap-implementation-advisory.webp",
    deliveryLabel: "Global 4-Hub Delivery",
  },
  "ai-blockchain-and-io-t-integration": {
    practiceArea: "AI, Automation & Data",
    category: "Enterprise AI & Data",
    deliveryModel: "Custom Engineering",
    platform: "AI, RPA & Blockchain",
    badge: "EMERGING TECH",
    badgeSecondary: "AGENTIC AI",
    image: "/assets/services/ai-blockchain-iot.webp",
    deliveryLabel: "End-to-End Architecture",
  },
  "business-process-automation": {
    practiceArea: "AI, Automation & Data",
    category: "Enterprise AI & Data",
    deliveryModel: "Turnkey Implementation",
    platform: "AI, RPA & Blockchain",
    badge: "AUTOMATION",
    image: "/assets/services/business-process-automation.webp",
    deliveryLabel: "80% Cycle Reduction",
  },
  "data-engineering-and-analytics": {
    practiceArea: "AI, Automation & Data",
    category: "Enterprise AI & Data",
    deliveryModel: "Custom Engineering",
    platform: "SAP S/4HANA & BTP",
    badge: "DATA FABRIC",
    image: "/assets/services/data-engineering-analytics.webp",
    deliveryLabel: "Real-Time BI & ML",
  },
  "cloud-platform-modernization": {
    practiceArea: "SAP & Cloud Infrastructure",
    category: "Cloud & Cybersecurity",
    deliveryModel: "Turnkey Implementation",
    platform: "AWS / Azure / GCP",
    badge: "CLOUD NATIVE",
    badgeSecondary: "FINOPS",
    image: "/assets/services/cloud-platform-modernization.webp",
    deliveryLabel: "Zero-Downtime Migration",
  },
  "application-managed-it-services": {
    practiceArea: "Cybersecurity & Managed Ops",
    category: "Managed IT Operations",
    deliveryModel: "24/7 Managed SLA",
    platform: "SAP S/4HANA & BTP",
    badge: "24/7 SLA",
    image: "/assets/services/application-managed-it.webp",
    deliveryLabel: "99.9% Continuity SLA",
  },
  "cyber-security-services": {
    practiceArea: "Cybersecurity & Managed Ops",
    category: "Cloud & Cybersecurity",
    deliveryModel: "24/7 Managed SLA",
    platform: "Zero-Trust Security",
    badge: "ZERO TRUST",
    image: "/assets/services/cyber-security.webp",
    deliveryLabel: "SOC2 & Threat Defense",
  },
  "management-consulting": {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Strategic Advisory",
    platform: "SAP S/4HANA & BTP",
    badge: "ADVISORY",
    image: "/assets/services/management-consulting.webp",
    deliveryLabel: "Executive Strategy",
  },
  "digital-transformation-1": {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Strategic Advisory",
    platform: "AWS / Azure / GCP",
    badge: "ROADMAPPING",
    image: "/assets/services/digital-transformation.webp",
    deliveryLabel: "Enterprise Modernization",
  },
  "mobility-and-app-development": {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Custom Engineering",
    platform: "AWS / Azure / GCP",
    badge: "MOBILE APPS",
    image: "/assets/services/mobility-app-development.webp",
    deliveryLabel: "iOS, Android & Cross",
  },
  "e-commerce-solutions": {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Custom Engineering",
    platform: "AWS / Azure / GCP",
    badge: "COMMERCE",
    image: "/assets/services/ecommerce-solutions.webp",
    deliveryLabel: "Scalable Storefronts",
  },
  "web-development": {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Custom Engineering",
    platform: "AWS / Azure / GCP",
    badge: "WEB PLATFORMS",
    image: "/assets/services/web-development.webp",
    deliveryLabel: "Portals & Web Apps",
  },
};

export const CATALOG_SERVICES: CatalogServiceItem[] = servicesData.map((svc) => {
  const meta = CATALOG_META_MAP[svc.slug] ?? {
    practiceArea: "Advisory & Digital Platforms",
    category: "Advisory & Digital Products",
    deliveryModel: "Custom Engineering",
    platform: "AWS / Azure / GCP",
    badge: "ENTERPRISE",
    image: "/assets/services/digital-transformation.webp",
    deliveryLabel: "Global Delivery",
  };

  return {
    service: svc,
    slug: svc.slug,
    title: svc.title,
    shortDescription: svc.shortDescription,
    portfolioCount: svc.portfolio?.items?.length ?? 0,
    ...meta,
  };
});

export const PRACTICE_AREAS: PracticeArea[] = [
  "AI, Automation & Data",
  "SAP & Cloud Infrastructure",
  "Cybersecurity & Managed Ops",
  "Advisory & Digital Platforms",
];

export const CATEGORY_FILTERS: ServiceCategoryFilter[] = [
  "Enterprise AI & Data",
  "SAP & ERP Architecture",
  "Cloud & Cybersecurity",
  "Managed IT Operations",
  "Advisory & Digital Products",
];

export const DELIVERY_MODEL_FILTERS: DeliveryModelFilter[] = [
  "Turnkey Implementation",
  "24/7 Managed SLA",
  "Strategic Advisory",
  "Custom Engineering",
];

export const PLATFORM_FILTERS: PlatformEcosystemFilter[] = [
  "SAP S/4HANA & BTP",
  "AWS / Azure / GCP",
  "AI, RPA & Blockchain",
  "Zero-Trust Security",
];
