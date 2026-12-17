export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  impactMetric: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ManagingPartnerProfile {
  name: string;
  credentials: string;
  role: string;
  focus: string;
  image?: string;
}

export const COMPANY_INFO = {
  name: "TATI",
  subName: "GROWTH CONSULTANTS",
  entityName: "TATI Growth Consultancy",
  tagline: "STRATEGY. INNOVATION. IMPACT.",
  headline: "Fractional finance, internal controls and strategy implementation",
  address: "1 Lancester Avenue, Belvedere",
  // established: "2026",
  combinedExperience: "100+",
  vision:
    "To be a trusted growth partner for businesses across Africa, helping them build resilient operations and grow sustainably.",
  mission:
    "We provide fractional finance expertise, practical advice and hands-on implementation support. We help businesses make informed decisions, strengthen internal controls and follow through on their growth plans.",
  aboutLead:
    "We help businesses manage their finances, strengthen internal controls and turn strategy into action. We provide fractional finance professionals and hands-on support with day-to-day accounting, financial planning and business operations.",
};

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Integrity",
    description:
      "We act ethically, communicate honestly and protect client confidentiality.",
  },
  {
    title: "Professional Excellence",
    description:
      "We apply sound judgement and deliver accurate, dependable work.",
  },
  {
    title: "Client Partnership",
    description:
      "We listen to clients and tailor our support to their needs.",
  },
  {
    title: "Accountability",
    description:
      "We take ownership of our commitments and track progress against agreed goals.",
  },
  {
    title: "Continuous Improvement",
    description:
      "We look for practical ways to improve how we and our clients work.",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "fractional-finance",
    number: "01",
    title: "Fractional Finance and Accounting",
    shortTitle: "Fractional Finance",
    summary:
      "Flexible access to finance directors, financial controllers, finance managers, accountants and tax practitioners on a fractional basis.",
    deliverables: [
      "Fractional finance director and CFO advisory",
      "Fractional financial controller and finance manager support",
      "Fractional accountant and tax practitioner support",
      "Flexible engagements aligned with your business needs",
    ],
    impactMetric: "Experienced finance expertise without full-time overhead",
  },
  {
    id: "bookkeeping-fpa",
    number: "02",
    title: "Bookkeeping, Reporting and Financial Planning",
    shortTitle: "Reporting & Planning",
    summary:
      "Bookkeeping and accounting, financial reporting and analysis, financial planning, budgeting, forecasting and financial modelling.",
    deliverables: [
      "Bookkeeping and accounting",
      "Financial reporting and analysis",
      "Financial planning and budgeting",
      "Forecasting and financial modelling",
    ],
    impactMetric: "Reliable financial information for informed decisions",
  },
  {
    id: "business-strategy",
    number: "03",
    title: "Business and Finance Strategy",
    shortTitle: "Strategy",
    summary:
      "Business and finance strategy design and implementation, with progress monitoring and implementation reviews.",
    deliverables: [
      "Business strategy design",
      "Finance strategy design",
      "Strategy implementation",
      "Progress monitoring and implementation reviews",
    ],
    impactMetric: "A clear strategy with practical execution and accountability",
  },
  {
    id: "internal-controls",
    number: "04",
    title: "Internal Controls, Business Processes and Revenue Assurance",
    shortTitle: "Controls & Processes",
    summary:
      "Documentation, review and improvement of internal controls and processes, IT controls reviews and advisory support, and revenue assurance services.",
    deliverables: [
      "Documentation of internal controls and processes",
      "Review and improvement of internal controls",
      "IT controls reviews and advisory support",
      "Revenue assurance services",
    ],
    impactMetric: "Stronger controls, efficient processes and reduced revenue leakage",
  },
  {
    id: "capital-raising",
    number: "05",
    title: "Capital Raising and Structured Financing",
    shortTitle: "Capital & Financing",
    summary:
      "Debt and equity financing, project financing, structured finance and treasury advisory management.",
    deliverables: [
      "Debt and equity financing",
      "Project financing",
      "Structured finance",
      "Treasury advisory management",
    ],
    impactMetric: "Fit-for-purpose funding structures that support growth",
  },
  {
    id: "taxation",
    number: "06",
    title: "Taxation",
    shortTitle: "Taxation",
    summary:
      "Tax planning, preparation of tax returns and tax health checks.",
    deliverables: [
      "Tax planning",
      "Preparation of tax returns",
      "Tax health checks",
      "Tax compliance and planning support",
    ],
    impactMetric: "Improved tax efficiency and regulatory readiness",
  },
  {
    id: "ai-strategy",
    number: "07",
    title: "AI Strategy and Execution",
    shortTitle: "AI Strategy",
    summary:
      "Development of practical AI strategies, identification of high-impact use cases and hands-on implementation to drive efficiency, profitability and growth.",
    deliverables: [
      "Practical AI strategy development",
      "High-impact use case identification",
      "AI solution implementation",
      "Efficiency, profitability and growth support",
    ],
    impactMetric: "Practical AI adoption that delivers measurable business value",
  },
];

export const CREDENTIALS_LIST = [
  { code: "CA(Z)", label: "Chartered Accountants (Zimbabwe)" },
  { code: "ACCA", label: "Association of Chartered Certified Accountants" },
  { code: "CIMA", label: "Chartered Institute of Management Accountants" },
  { code: "CIA", label: "Certified Internal Auditors" },
  { code: "CISA", label: "Certified Information Systems Auditors" },
  { code: "CISM", label: "Certified Information Security Managers" },
  { code: "CGAIT", label: "Certified in Governance of Enterprise IT" },
];

export const STRATEGY_PILLARS = [
  "Business Strategy",
  "Finance Strategy",
  "Go-To-Market Strategy",
  "Operational Strategy",
];

export const MANAGING_PARTNERS: ManagingPartnerProfile[] = [
  {
    name: "Tipei Nyasha",
    credentials: "CA(Z), CISA",
    role: "Managing Partner",
    focus:
      "Chartered Accountancy, Enterprise Internal Controls, IT Systems Audit & Revenue Assurance",
  },
  {
    name: "Dr Tazvida Gaza",
    credentials: "PhD, ACMA, CGMA, ACGI, MBA, MSc - Business Strategy, MIBSA.",
    role: "Managing Partner",
    focus:
      "Strategic Management Accounting, Corporate Finance Strategy & Organizational Growth Implementation",
  },
];
