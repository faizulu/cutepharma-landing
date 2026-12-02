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

export const STATS = [
  { value: "450+", label: "Cities covered" },
  { value: "48+", label: "Designations" },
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

export const JOB_CATEGORIES = [
  {
    id: "medical-representative",
    label: "Medical Representative",
    short: "MR",
    description: "Field sales roles for MR and Female MR across India",
  },
  {
    id: "area-business-manager",
    label: "Area Business Manager",
    short: "ABM",
    description: "ASM / Area Manager roles leading territory teams",
  },
  {
    id: "regional-sales-manager",
    label: "Regional Sales Manager",
    short: "RSM",
    description: "2nd line Regional Manager roles across regions",
  },
  {
    id: "zonal-sales-manager",
    label: "Zonal Sales Manager",
    short: "ZSM",
    description: "3rd line zonal leadership and growth targets",
  },
  {
    id: "national-sales-manager",
    label: "National Sales Manager",
    short: "NSM",
    description: "National sales leadership for pharma organisations",
  },
  {
    id: "product-manager",
    label: "Product Manager",
    short: "PM",
    description: "PMT, Therapy Manager and brand strategy roles",
  },
  {
    id: "qa-qc-regulatory",
    label: "QA / QC Regulatory",
    short: "QA",
    description: "Quality, compliance and regulatory openings",
  },
  {
    id: "sales-admin-distribution",
    label: "Sales Admin / Distribution",
    short: "SA",
    description: "Sales admin, distribution and support roles",
  },
  {
    id: "gm-avp-vp",
    label: "GM / AVP / VP",
    short: "GM",
    description: "Senior leadership including 4th line Sales Manager",
  },
  {
    id: "international",
    label: "International",
    short: "INT",
    description: "Pharma roles outside India",
  },
  {
    id: "others",
    label: "Other",
    short: "ALL",
    description: "Key Account Manager, Business Executive and more",
  },
] as const;

export const POPULAR_POSITIONS = [
  "(MR) Medical Representative",
  "(ASM) Area Sales Manager",
  "Regional Manager (2nd Line)",
  "Area Manager (Individual Role)",
  "Key Account Manager",
  "Zonal Sales Manager (3rd Line)",
  "Female Medical Representative",
  "Therapy Manager / PMT",
  "Business Executive",
  "Sales Manager (4th Line)",
  "National Sales Manager",
  "QA / QC / Regulatory",
] as const;

export const HOW_IT_WORKS_CANDIDATE = [
  {
    title: "Choose your designation",
    body: "Pick MR, Female MR, ASM, Area Manager, RSM, ZSM, NSM, PMT, Therapy Manager, QA / QC, Sales Admin or leadership roles.",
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
    body: "Add experience, preferred therapy, current location and CV details once. Reuse the same profile for every application.",
  },
  {
    title: "Apply and track status",
    body: "Apply directly to recruiters, follow up on openings, and track application status from your candidate dashboard.",
  },
] as const;

export function candidateRegisterForRole(roleId: string) {
  return `${CANDIDATE_REGISTER}?role=${encodeURIComponent(roleId)}`;
}
