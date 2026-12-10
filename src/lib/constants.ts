export const CANDIDATE_LOGIN =
  "https://www.cutepharmajobs.com/candidate/login";
export const CANDIDATE_REGISTER =
  "https://www.cutepharmajobs.com/candidate/register";
export const EMPLOYER_LOGIN =
  "https://www.cutepharmajobs.com/employer/login";

export const SITE = {
  name: "CutePharmaJobs",
  tagline: "Pharma & Healthcare Portal",
  phone: "+91 7814784226",
  phoneHref: "tel:+917814784226",
  email: "curepharmajobs@gmail.com",
  emailHref: "mailto:curepharmajobs@gmail.com",
  whatsapp: "https://wa.me/917814784226",
  referenceSite: "https://www.indianpharmajobs.com/",
} as const;

export const JOB_CATEGORIES = [
  {
    id: "sales",
    label: "Sales",
    short: "SALES",
    description:
      "Field and leadership sales roles from Medical Representative through BU Head.",
    roles: [
      "Medical Representative",
      "Area Business Manager (ABM)",
      "Regional Sales Manager (RSM)",
      "Zonal Sales Manager (ZSM)",
      "National Sales Manager (NSM)",
      "Lead Sales",
      "Country Manager",
      "DSM (3rd line)",
      "VP, Sales and Marketing",
      "BU Head, Sales and Marketing",
    ],
  },
  {
    id: "pmt",
    label: "PMT",
    short: "PMT",
    description:
      "Product management and marketing roles from trainee through AVP Marketing.",
    roles: [
      "PMT Trainee",
      "Assistant Product Manager",
      "Product Manager",
      "Senior Product Manager",
      "Group Product Manager",
      "Marketing Manager",
      "Senior Product Executive (SPE)",
      "Product Executive (PE)",
      "Senior Group Product Manager (SGPM)",
      "Associate Vice President, Marketing",
    ],
  },
  {
    id: "medical-affairs",
    label: "Medical Affairs",
    short: "MA",
    description:
      "Medical, clinical, safety and medical affairs leadership openings.",
    roles: [
      "Medical Advisor",
      "Clinical Research Associate",
      "Clinical Trial Coordinator",
      "Pharmacovigilance Executive",
      "Drug Safety Associate",
      "Medical Writer",
      "Clinical Data Analyst",
      "Regulatory Medical Reviewer",
      "Medical Affairs Manager",
    ],
  },
  {
    id: "training",
    label: "Training and Learning",
    short: "L&D",
    description:
      "Training leadership, field training and product trainer roles.",
    roles: [
      "Head, Training",
      "Senior Training Manager",
      "Zonal Training Manager",
      "Training Manager",
      "Deputy Training Manager",
      "Training Executive",
      "Training Officer",
      "Product Trainer",
      "Field Trainer",
      "Sales Trainer",
    ],
  },
  {
    id: "qa-qc",
    label: "QA / QC",
    short: "QA",
    description:
      "Quality assurance, quality control, validation and analyst roles.",
    roles: [
      "QA Officer",
      "QA Executive",
      "IPQA Executive",
      "QA Chemist",
      "Validation Executive",
      "QC Officer",
      "QC Executive",
      "QC Chemist",
      "HPLC Analyst",
      "GC Analyst",
    ],
  },
  {
    id: "supply-chain",
    label: "Supply Chain",
    short: "SCM",
    description:
      "Distribution, warehouse, packing, logistics and inventory roles.",
    roles: [
      "Manager, Supply Chain and Distribution",
      "Executive, Distribution",
      "Head, Supply Chain and Distribution",
      "Packing Supervisor",
      "Packing Officer",
      "Warehouse Executive",
      "Dispatch Executive",
      "Logistics Coordinator",
      "Inventory Executive",
      "SCM Executive",
    ],
  },
  {
    id: "animal-health",
    label: "Animal Health",
    short: "AH",
    description:
      "Veterinary sales, marketing, institutional and technical roles.",
    roles: [
      "Veterinary Medical Representative",
      "Veterinary Sales Officer",
      "Area Sales Manager, Veterinary",
      "Regional Sales Manager, Veterinary",
      "Product Manager, Veterinary",
      "Group Product Manager, Veterinary",
      "Veterinary Marketing Manager",
      "Institutional Business Manager, Animal Health",
      "Veterinary Doctor (BVSc)",
      "Technical Service Executive, Veterinary",
    ],
  },
  {
    id: "business-development",
    label: "Business Development",
    short: "BD",
    description:
      "Contract manufacturing, institutional, domestic and international BD roles.",
    roles: [
      "Assistant Manager",
      "Marketing Coordinator",
      "Business Development Executive, Contract Manufacturing",
      "Business Development Manager (BDM), Pharma",
      "Third Party Manufacturing Executive",
      "P2P (Propaganda to Propaganda) Executive",
      "Loan License Executive",
      "Institutional Business Development Executive",
      "International Business Development Executive",
      "Domestic Business Development Manager",
      "Contract Manufacturing Manager",
    ],
  },
  {
    id: "hr-admin",
    label: "HR and Admin",
    short: "HR",
    description:
      "HR business partner, recruitment, payroll, admin and IR roles.",
    roles: [
      "HRBP Manager",
      "Field HR",
      "HR Recruiter",
      "Talent Acquisition Executive",
      "HR Executive",
      "HR Business Partner",
      "Payroll Executive",
      "Training Executive",
      "Admin Executive",
      "IR Executive",
    ],
  },
  {
    id: "international",
    label: "International Business",
    short: "INT",
    description:
      "Country management, export and overseas sales and marketing roles.",
    roles: [
      "International Sales and Marketing Manager",
      "Country Manager",
      "Senior Country Manager",
      "Regional Country Manager",
      "International Business Manager",
      "International Marketing Manager",
      "Export Manager",
      "Export Business Manager",
      "International Sales Manager",
      "Overseas Business Development Manager",
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    short: "MFG",
    description:
      "Production, plant, dosage-form and EHS roles across manufacturing.",
    roles: [
      "EHS Head",
      "EHS Officer",
      "Liquid Oral Production Officer",
      "Ointment Production Officer",
      "Capsule Manufacturing Officer",
      "Tablet Manufacturing Officer",
      "Plant Head, Engineering",
      "Production Officer",
      "Production Executive",
    ],
  },
  {
    id: "regulatory-affairs",
    label: "Regulatory Affairs",
    short: "RA",
    description:
      "Dossier, eCTD, labelling, submission and regulatory compliance roles.",
    roles: [
      "Regulatory Affairs Executive",
      "Dossier Executive",
      "eCTD Executive",
      "RA Officer",
      "Labelling Executive",
      "Submission Executive",
      "Regulatory Compliance Executive",
      "RA Manager",
    ],
  },
] as const;

export const DESIGNATION_COUNT = JOB_CATEGORIES.reduce(
  (total, category) => total + category.roles.length,
  0,
);

export const STATS = [
  { value: "450+", label: "Cities covered" },
  { value: `${DESIGNATION_COUNT}`, label: "Designations" },
  { value: "5000+", label: "Jobs posted" },
  { value: "98%", label: "Customer satisfaction" },
] as const;

export const POPULAR_COMPANIES = [
  "Ajanta Pharma",
  "IPCA Labs",
  "Centaur Pharma",
  "Alembic Pharma",
  "Cadila Pharma",
  "Dr Reddy",
  "Glenmark Pharma",
  "Hetero Healthcare",
  "Indoco Remedies",
  "Novo Medisciences",
] as const;

export const POPULAR_POSITIONS = [
  "Medical Representative",
  "Area Business Manager (ABM)",
  "Regional Sales Manager (RSM)",
  "Zonal Sales Manager (ZSM)",
  "National Sales Manager (NSM)",
  "Product Manager",
  "Medical Advisor",
  "QA Executive",
  "Regulatory Affairs Executive",
  "Veterinary Medical Representative",
  "Business Development Manager (BDM), Pharma",
  "Production Officer",
] as const;

export const HOW_IT_WORKS_CANDIDATE = [
  {
    title: "Choose your function",
    body: "Pick Sales, PMT, Medical Affairs, Training, QA / QC, Supply Chain, Animal Health, Business Development, HR, International, Manufacturing or Regulatory Affairs.",
  },
  {
    title: "Search by city and region",
    body: "Find openings across 450+ cities in India. Filter by the location where you want to work.",
  },
  {
    title: "Register only as a candidate",
    body: "Use Candidate Login / Register. Never open Employer Login if you are applying for a job. Wrong portal means your profile will not work for applications.",
  },
  {
    title: "Build your free profile",
    body: "Add experience, preferred function, current location and CV details once. Reuse the same profile for every application.",
  },
  {
    title: "Apply and track status",
    body: "Apply directly to recruiters, follow up on openings, and track application status from your candidate dashboard.",
  },
] as const;

export function candidateRegisterForRole(roleId: string) {
  return `${CANDIDATE_REGISTER}?role=${encodeURIComponent(roleId)}`;
}
