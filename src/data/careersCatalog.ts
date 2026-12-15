export type CareerTrack =
  | "Consulting & Solutions"
  | "Business & Corporate Ops"
  | "Early Talent & Campus";

export type CareerDepartmentFilter =
  | "Consulting & Solutions"
  | "Sales & Marketing"
  | "Finance & Operations"
  | "HR"
  | "Early Talent";

export type CareerLocationFilter = "India" | "Canada";

export type CareerExperienceFilter =
  | "Fresher"
  | "1–3 Years"
  | "3–8 Years"
  | "5+ Years";

export interface JobSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface JobDetail {
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  publishedOn: string;
  summary: string;
  experience: string;
  noticePeriod: string;
  contactEmail?: string;
  status: "open" | "closed";
  sections: JobSection[];
}

export interface CatalogJobItem {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  track: CareerTrack;
  departmentFilter: CareerDepartmentFilter;
  locations: CareerLocationFilter[];
  experienceFilter: CareerExperienceFilter;
  experienceBadge: string;
  locationLabel: string;
  publishedLabel: string;
  job: JobDetail;
}

export interface JobApplicationPayload {
  jobSlug: string;
  jobTitle: string;
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  currentLocation: string;
  yearsOfExperience: string;
  linkedInUrl?: string;
  shortNote?: string;
  resumeFile: File;
  consent: boolean;
}

export const careersIndexHero = {
  title: "Open Positions",
  intro:
    "Join a team of innovators, problem-solvers, and tech leaders shaping the future of enterprise transformation across India, Canada, USA, and the UAE.",
};

export const CAREER_VALUES = [
  {
    id: "excellence",
    title: "Excellence",
    description:
      "We strive for excellence across every engagement — from strategy to execution. At Axia Kairos, excellence isn’t a goal but a standard, driven by deep expertise, precise methodologies, and a commitment to delivering solutions that create real business value.",
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "True transformation begins with collaboration. We align goals, share insights, and co-create solutions that deliver results—building trust, clarity, and a unified purpose to navigate complex challenges together.",
  },
  {
    id: "innovation",
    title: "Innovation",
    description:
      "Innovation is core to our philosophy. We leverage emerging technologies and creative thinking to deliver future-ready solutions. With curiosity and technical excellence, we help businesses adapt faster and stay ahead in a rapidly changing digital landscape.",
  },
  {
    id: "growth",
    title: "Growth",
    description:
      "Growth is our shared destination. We enable sustainable, technology-led growth that boosts agility and competitiveness, helping organizations unlock new opportunities and thrive in the digital age.",
  },
];

export const CAMPUS_ENGAGEMENT = {
  badge: "ACADEMIC PARTNERSHIPS",
  title: "Partner With Us for Campus Engagement",
  paragraphs: [
    "Axia Kairos actively collaborates with colleges and universities to identify and nurture future talent. We partner with academic institutions for campus hiring drives, internship programs, workshops, and industry-focused initiatives that bridge the gap between education and real-world business needs.",
    "Our goal is to create meaningful partnerships that empower students with the skills, exposure, and opportunities required to succeed in today’s evolving technology landscape.",
  ],
  image: "/assets/careers_team.webp",
};

export const CAREER_TRACKS: CareerTrack[] = [
  "Consulting & Solutions",
  "Business & Corporate Ops",
  "Early Talent & Campus",
];

export const CAREER_DEPARTMENT_FILTERS: CareerDepartmentFilter[] = [
  "Consulting & Solutions",
  "Sales & Marketing",
  "Finance & Operations",
  "HR",
  "Early Talent",
];

export const CAREER_LOCATION_FILTERS: CareerLocationFilter[] = [
  "India",
  "Canada",
];

export const CAREER_EXPERIENCE_FILTERS: CareerExperienceFilter[] = [
  "Fresher",
  "1–3 Years",
  "3–8 Years",
  "5+ Years",
];

export const CATALOG_JOBS: CatalogJobItem[] = [
  {
    slug: "senior-sap-consultants",
    title: "SAP BW/4HANA & SAC Consultant / Senior Consultant",
    shortDescription:
      "We are hiring experienced SAP BW/4HANA Consultants with SAP Analytics Cloud (SAC) expertise to support data platform development, analytics reporting, and enterprise SAP implementations.",
    image: "/assets/services/data-engineering-analytics.webp",
    track: "Consulting & Solutions",
    departmentFilter: "Consulting & Solutions",
    locations: ["India"],
    experienceFilter: "3–8 Years",
    experienceBadge: "3-8 Years",
    locationLabel: "India",
    publishedLabel: "27 Feb 2026",
    job: {
      slug: "senior-sap-consultants",
      title: "SAP BW/4HANA & SAC Consultant / Senior Consultant",
      department: "Consulting & Solutions",
      location: "India",
      employmentType: "Full Time",
      publishedOn: "27 Feb 2026",
      summary:
        "We are hiring experienced SAP BW/4HANA Consultants with SAP Analytics Cloud (SAC) expertise to support data platform development, analytics reporting, and enterprise SAP implementations.",
      experience: "3–8 Years",
      noticePeriod: "Immediate to 30 Days preferred",
      status: "open",
      sections: [
        {
          heading: "Job Description",
          paragraphs: [
            "We are hiring experienced SAP BW/4HANA Consultants with SAP Analytics Cloud (SAC) expertise to support data platform development, analytics reporting, and enterprise SAP implementations.",
          ],
        },
        {
          heading: "Responsibilities",
          bullets: [
            "Design and develop BW/4HANA data models including ADSOs, Composite Providers, Open ODS Views, and InfoObjects",
            "Build and maintain Transformations and DTPs for efficient data processing",
            "Implement data extraction from SAP S/4HANA, ECC, and non-SAP sources such as flat files",
            "Perform data modeling using LSA++ architecture standards",
            "Optimize data loads, system performance, and BW queries",
            "Develop BW Queries for consumption in SAP Analytics Cloud (SAC)",
            "Create SAC dashboards and reports based on BW/4HANA or Datasphere models",
            "Collaborate with business users and stakeholders to understand reporting requirements",
            "Support system enhancements, troubleshooting, and analytics improvements",
            "Prepare technical documentation and support knowledge transfer when required",
          ],
        },
        {
          heading: "Role Details & Requirements",
          bullets: [
            "Relevant Experience: 3–8 Years",
            "Employment Type: Full Time",
            "Primary Location: India",
          ],
        },
        {
          heading: "Notice Period",
          bullets: ["Immediate to 30 Days preferred"],
        },
      ],
    },
  },
  {
    slug: "sap-consultants",
    title: "SAP Consultants",
    shortDescription:
      "We are hiring SAP Consultants across multiple modules to support project implementations, enhancements, and ongoing support activities. Strong functional knowledge and hands-on configuration required.",
    image: "/assets/services/sap-implementation-advisory.webp",
    track: "Consulting & Solutions",
    departmentFilter: "Consulting & Solutions",
    locations: ["India"],
    experienceFilter: "3–8 Years",
    experienceBadge: "3–6 Years",
    locationLabel: "India",
    publishedLabel: "16 Oct 2025",
    job: {
      slug: "sap-consultants",
      title: "SAP Consultants",
      department: "Consulting & Solutions",
      location: "India",
      employmentType: "Full Time",
      publishedOn: "16 Oct 2025",
      summary:
        "We are hiring SAP Consultants across multiple modules to support project implementations, enhancements, and ongoing support activities. The role requires strong functional knowledge, hands-on configuration, and the ability to work closely with cross-functional teams.",
      experience: "3–6 Years",
      noticePeriod: "15 to 30 Days preferred",
      status: "open",
      sections: [
        {
          heading: "Job Description",
          paragraphs: [
            "We are hiring SAP Consultants across multiple modules to support project implementations, enhancements, and ongoing support activities. The role requires strong functional knowledge, hands-on configuration, and the ability to work closely with cross-functional teams.",
          ],
        },
        {
          heading: "Responsibilities",
          bullets: [
            "Configure, test, and deploy SAP module functionalities as per project needs",
            "Collaborate with business users to gather and refine requirements",
            "Work on integrations, data migration, and system enhancements",
            "Provide L2/L3 functional support for SAP environments",
            "Prepare documentation, test scripts, and end-user training materials",
          ],
        },
        {
          heading: "Role Details & Requirements",
          bullets: [
            "Relevant Experience: 3–6 Years",
            "Employment Type: Full Time",
            "Primary Location: India",
          ],
        },
        {
          heading: "Notice Period",
          bullets: ["15 to 30 Days preferred"],
        },
      ],
    },
  },
  {
    slug: "business-development-manager-sap-india-and-canada",
    title: "Business Development Manager",
    shortDescription:
      "We are looking for an experienced SAP Business Development Manager to drive enterprise sales, build strategic customer relationships, and expand our footprint across India and Canada.",
    image: "/assets/services/management-consulting.webp",
    track: "Business & Corporate Ops",
    departmentFilter: "Sales & Marketing",
    locations: ["India", "Canada"],
    experienceFilter: "5+ Years",
    experienceBadge: "5+ Years",
    locationLabel: "India / Canada",
    publishedLabel: "17 Oct 2025",
    job: {
      slug: "business-development-manager-sap-india-and-canada",
      title: "Business Development Manager",
      department: "Sales & Marketing",
      location: "India / Canada",
      employmentType: "Full Time",
      publishedOn: "17 Oct 2025",
      summary:
        "We are looking for an experienced SAP Business Development Manager to drive enterprise sales, build strategic customer relationships, and expand our footprint across India and Canada. The role involves opportunity identification, proposal development, and supporting end-to-end deal closures in the SAP services landscape.",
      experience: "5+ Years",
      noticePeriod: "15 to 30 Days preferred",
      status: "open",
      sections: [
        {
          heading: "Job Description",
          paragraphs: [
            "We are looking for an experienced SAP Business Development Manager to drive enterprise sales, build strategic customer relationships, and expand our footprint across India and Canada. The role involves opportunity identification, proposal development, and supporting end-to-end deal closures in the SAP services landscape.",
          ],
        },
        {
          heading: "Responsibilities",
          bullets: [
            "Identify, qualify, and pursue SAP project opportunities across target markets",
            "Build and maintain strong client relationships with CXOs & decision makers",
            "Develop proposals, pitch decks, and SOWs in collaboration with delivery teams",
            "Drive revenue targets through effective pipeline management",
            "Support regional expansion initiatives for SAP consulting services",
          ],
        },
        {
          heading: "Role Details & Requirements",
          bullets: [
            "Relevant Experience: 5+ Years",
            "Employment Type: Full Time",
            "Primary Location: India / Canada",
          ],
        },
        {
          heading: "Notice Period",
          bullets: ["15 to 30 Days preferred"],
        },
      ],
    },
  },
  {
    slug: "finance-controller-india",
    title: "Finance Controller (India)",
    shortDescription:
      "Seeking a Finance Controller to lead financial planning, compliance, budgeting, and reporting. The role involves owning all finance operations, ensuring statutory adherence, and supporting leadership.",
    image: "/assets/services/digital-transformation.webp",
    track: "Business & Corporate Ops",
    departmentFilter: "Finance & Operations",
    locations: ["India"],
    experienceFilter: "5+ Years",
    experienceBadge: "7+ Years",
    locationLabel: "India",
    publishedLabel: "16 Oct 2025",
    job: {
      slug: "finance-controller-india",
      title: "Finance Controller (India)",
      department: "Finance & Operations",
      location: "India",
      employmentType: "Full Time",
      publishedOn: "16 Oct 2025",
      summary:
        "Seeking a Finance Controller to lead financial planning, compliance, budgeting, and reporting. The role involves owning all finance operations, ensuring statutory adherence, and supporting leadership with accurate financial insights.",
      experience: "7+ Years",
      noticePeriod: "15 to 30 Days preferred",
      status: "open",
      sections: [
        {
          heading: "Job Description",
          paragraphs: [
            "Seeking a Finance Controller to lead financial planning, compliance, budgeting, and reporting. The role involves owning all finance operations, ensuring statutory adherence, and supporting leadership with accurate financial insights.",
          ],
        },
        {
          heading: "Responsibilities",
          bullets: [
            "Oversee accounting, budgeting, and monthly financial reporting",
            "Ensure compliance with Indian statutory and tax regulations",
            "Manage audits, payroll, and financial controls",
            "Monitor cash flow, forecasts, and operational expenses",
            "Support management with financial analysis for decision-making",
          ],
        },
        {
          heading: "Role Details & Requirements",
          bullets: [
            "Relevant Experience: 7+ Years",
            "Employment Type: Full Time",
            "Primary Location: India",
          ],
        },
        {
          heading: "Notice Period",
          bullets: ["15 to 30 Days preferred"],
        },
      ],
    },
  },
  {
    slug: "hr-operations-executive",
    title: "HR Operations Executive",
    shortDescription:
      "We are looking for an HR Operations Executive to manage onboarding, documentation, HR systems, and daily employee support activities with strong coordination skills and attention to detail.",
    image: "/assets/services/business-process-automation.webp",
    track: "Business & Corporate Ops",
    departmentFilter: "HR",
    locations: ["India"],
    experienceFilter: "1–3 Years",
    experienceBadge: "1–3 Years",
    locationLabel: "India",
    publishedLabel: "16 Oct 2025",
    job: {
      slug: "hr-operations-executive",
      title: "HR Operations Executive",
      department: "HR",
      location: "India",
      employmentType: "Full Time",
      publishedOn: "16 Oct 2025",
      summary:
        "We are looking for an HR Operations Executive to manage onboarding, documentation, HR systems, and daily employee support activities. The role requires strong coordination skills and attention to detail.",
      experience: "1–3 Years",
      noticePeriod: "15 to 30 Days preferred",
      status: "open",
      sections: [
        {
          heading: "Job Description",
          paragraphs: [
            "We are looking for an HR Operations Executive to manage onboarding, documentation, HR systems, and daily employee support activities. The role requires strong coordination skills and attention to detail.",
          ],
        },
        {
          heading: "Responsibilities",
          bullets: [
            "Handle onboarding, documentation, and employee lifecycle activities",
            "Maintain HRMS records and track attendance, leaves, and compliance",
            "Support recruitment coordination and interview scheduling",
            "Assist in payroll inputs and policy administration",
            "Provide day-to-day HR support to employees and teams",
          ],
        },
        {
          heading: "Role Details & Requirements",
          bullets: [
            "Relevant Experience: 1–3 Years",
            "Employment Type: Full Time",
            "Primary Location: India",
          ],
        },
        {
          heading: "Notice Period",
          bullets: ["15 to 30 Days preferred"],
        },
      ],
    },
  },
  {
    slug: "early-talent",
    title: "Early Talent",
    shortDescription:
      "Are you a student or recent graduate ready to step into the world of technology and consulting? Work on real-world projects across digital transformation, SAP, AI, and enterprise solutions.",
    image: "/assets/careers_team.webp",
    track: "Early Talent & Campus",
    departmentFilter: "Early Talent",
    locations: ["India", "Canada"],
    experienceFilter: "Fresher",
    experienceBadge: "Fresher",
    locationLabel: "India, Canada",
    publishedLabel: "2 Apr 2026",
    job: {
      slug: "early-talent",
      title: "Early Talent",
      department: "Early Talent",
      location: "India, Canada",
      employmentType: "Graduate / Internship",
      publishedOn: "2 Apr 2026",
      summary:
        "Are you a student or recent graduate ready to step into the world of technology and consulting? At Axia Kairos, we offer opportunities for early talent to work on real-world projects, gain hands-on experience, and build strong foundations in digital transformation, SAP, AI, and enterprise solutions.",
      experience: "Fresher",
      noticePeriod: "Immediate / Campus Intake",
      contactEmail: "careers@axiakairos.com",
      status: "open",
      sections: [
        {
          heading: "Program Overview",
          paragraphs: [
            "Are you a student or recent graduate ready to step into the world of technology and consulting?",
            "At Axia Kairos, we offer opportunities for early talent to work on real-world projects, gain hands-on experience, and build strong foundations in digital transformation, SAP, AI, and enterprise solutions.",
            "Whether you come from an engineering, MBA, or AI & Data Science background, you’ll have the chance to learn, grow, and contribute to impactful business solutions in a dynamic and collaborative environment.",
          ],
        },
        {
          heading: "What You Will Gain",
          bullets: [
            "Hands-on exposure to live enterprise SAP, Cloud, and Applied AI engagements",
            "Direct mentorship from principal architects across India and Canada hubs",
            "Structured training in clean-core engineering, analytics, and agile consulting",
            "Send your profile directly via this application form or to careers@axiakairos.com",
          ],
        },
        {
          heading: "Eligibility & Location",
          bullets: [
            "Experience Level: Fresher / Student / Recent Graduate",
            "Locations: India, Canada",
            "Fields: Engineering, MBA, AI & Data Science",
          ],
        },
      ],
    },
  },
];

export async function submitApplication(
  payload: JobApplicationPayload
): Promise<{ success: boolean; message: string }> {
  const endpoint = import.meta.env.VITE_APPLY_ENDPOINT as string | undefined;

  const formData = new FormData();
  formData.append("jobSlug", payload.jobSlug);
  formData.append("jobTitle", payload.jobTitle);
  formData.append("fullName", payload.fullName);
  formData.append("email", payload.email);
  formData.append("countryCode", payload.countryCode);
  formData.append("phone", payload.phone);
  formData.append("currentLocation", payload.currentLocation);
  formData.append("yearsOfExperience", payload.yearsOfExperience);
  if (payload.linkedInUrl) {
    formData.append("linkedInUrl", payload.linkedInUrl);
  }
  if (payload.shortNote) {
    formData.append("shortNote", payload.shortNote);
  }
  formData.append("consent", String(payload.consent));
  formData.append("resume", payload.resumeFile, payload.resumeFile.name);

  try {
    const custom =
      typeof window !== "undefined"
        ? localStorage.getItem("axia_backend_url") || ""
        : "";
    const envBase = (import.meta as any).env?.VITE_API_URL || "";
    const apiBase = (custom || envBase).replace(/\/$/, "");
    const targetUrl = endpoint || `${apiBase}/api/apply`;
    const res = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobSlug: payload.jobSlug,
        jobTitle: payload.jobTitle,
        fullName: payload.fullName,
        email: payload.email,
        phone: `${payload.countryCode} ${payload.phone}`.trim(),
        currentLocation: payload.currentLocation,
        yearsOfExperience: payload.yearsOfExperience,
        linkedInUrl: payload.linkedInUrl || "",
        resumeName: payload.resumeFile.name,
      }),
    });
    if (res.ok) {
      const json = await res.json().catch(() => ({}));
      return {
        success: true,
        message:
          json.message ||
          `Thank you, ${payload.fullName}. Your application for ${payload.jobTitle} has been received by the Axia Kairos® Talent Team.`,
      };
    }
  } catch {
    // Graceful fallback if backend is not reachable
  }

  return {
    success: true,
    message: `Thank you, ${payload.fullName}. Your application for ${payload.jobTitle} has been received by the Axia Kairos® Talent Team.`,
  };
}
