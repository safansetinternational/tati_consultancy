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

export interface DirectorProfile {
  name: string;
  credentials: string;
  role: string;
  focus: string;
}

export const COMPANY_INFO = {
  name: "TATI",
  subName: "GROWTH CONSULTANTS",
  entityName: "TATI Growth Consultancy",
  tagline: "STRATEGY. INNOVATION. IMPACT.",
  headline: "Fractional finance, internal controls and strategy implementation",
  address: "1 Lancester Road, Belvedere",
  established: "2026",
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
      "Fractional Finance Director & CFO advisory",
      "Financial Controller & Finance Manager oversight",
      "Dedicated day-to-day accounting leadership",
      "Scalable engagement aligned with business growth stages",
    ],
    impactMetric: "Executive-grade finance leadership at a fraction of full-time overhead",
  },
  {
    id: "bookkeeping-fpa",
    number: "02",
    title: "Bookkeeping, Reporting and Financial Planning",
    shortTitle: "Reporting & FP&A",
    summary:
      "Bookkeeping and accounting for companies, financial reporting and analysis, financial planning, budgeting, forecasting and financial modelling.",
    deliverables: [
      "Corporate bookkeeping & statutory-ready accounts",
      "Board-level financial reporting & variance analysis",
      "Dynamic multi-year budgeting & cash flow forecasting",
      "Custom financial modelling for expansion & capital allocation",
    ],
    impactMetric: "Decision-ready financial clarity every reporting cycle",
  },
  {
    id: "taxation",
    number: "03",
    title: "Taxation",
    shortTitle: "Taxation",
    summary:
      "Tax planning, preparation of tax returns and comprehensive tax health checks.",
    deliverables: [
      "Proactive corporate tax structuring & planning",
      "Accurate preparation & timely filing of tax returns",
      "Diagnostic tax health checks & compliance risk mitigation",
      "Regulatory readiness and audit defense preparation",
    ],
    impactMetric: "Zero-surprise compliance and optimized tax efficiency",
  },
  {
    id: "internal-controls",
    number: "04",
    title: "Internal Controls, Business Processes and Revenue Assurance",
    shortTitle: "Controls & Assurance",
    summary:
      "Documentation, review and improvement of internal controls and processes, IT controls reviews and advisory support, and revenue assurance services.",
    deliverables: [
      "Standard Operating Procedures (SOPs) & control matrix design",
      "IT general controls (ITGC) & information security reviews",
      "End-to-end revenue assurance & leakage prevention",
      "Operational workflow re-engineering for audit readiness",
    ],
    impactMetric: "Protected margins and watertight operational governance",
  },
  {
    id: "business-strategy",
    number: "05",
    title: "Business and Finance Strategy",
    shortTitle: "Strategy Execution",
    summary:
      "Business and finance strategy development, with support for implementation, progress monitoring and implementation reviews.",
    deliverables: [
      "Corporate, finance, go-to-market & operational strategy design",
      "Hands-on execution roadmaps & KPI governance",
      "Structured milestone tracking & progress monitoring",
      "Post-implementation reviews and strategic recalibration",
    ],
    impactMetric: "Bridging the gap between boardroom vision and daily execution",
  },
  {
    id: "debt-collection-ecommerce",
    number: "06",
    title: "Debt Collection and Online Selling",
    shortTitle: "Collections & Digital",
    summary:
      "Debt collection services and practical support with selling products online.",
    deliverables: [
      "Structured receivables recovery & ethical debt collection",
      "Working capital release & credit control frameworks",
      "E-commerce channel setup & online selling enablement",
      "Digital order-to-cash reconciliation workflows",
    ],
    impactMetric: "Accelerated cash conversion and expanded digital revenue streams",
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

export const DIRECTORS: DirectorProfile[] = [
  {
    name: "Tipei Nyasha",
    credentials: "CA(Z), CISA",
    role: "Director",
    focus:
      "Chartered Accountancy, Enterprise Internal Controls, IT Systems Audit & Revenue Assurance",
  },
  {
    name: "Dr Tazvida Gaza",
    credentials: "ACMA, CGMA, PHD",
    role: "Director",
    focus:
      "Strategic Management Accounting, Corporate Finance Strategy & Organizational Growth Implementation",
  },
];
