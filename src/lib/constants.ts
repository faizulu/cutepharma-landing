export const CANDIDATE_LOGIN =
  "https://www.cutepharmajobs.com/candidate/login";
export const CANDIDATE_REGISTER =
  "https://www.cutepharmajobs.com/candidate/register";
export const EMPLOYER_LOGIN =
  "https://www.cutepharmajobs.com/employer/login";

export const JOB_CATEGORIES = [
  {
    id: "medical-representative",
    label: "Medical Representative",
    short: "MR",
    description: "Field sales roles across pharma brands",
  },
  {
    id: "area-business-manager",
    label: "Area Business Manager",
    short: "ABM",
    description: "Lead territory teams and grow area sales",
  },
  {
    id: "regional-sales-manager",
    label: "Regional Sales Manager",
    short: "RSM",
    description: "Own multi-area sales performance",
  },
  {
    id: "zonal-sales-manager",
    label: "Zonal Sales Manager",
    short: "ZSM",
    description: "Drive zone-wide commercial targets",
  },
  {
    id: "national-sales-manager",
    label: "National Sales Manager",
    short: "NSM",
    description: "National leadership for sales orgs",
  },
  {
    id: "product-manager",
    label: "Product Manager",
    short: "PM",
    description: "Brand strategy and portfolio growth",
  },
  {
    id: "qa-qc-regulatory",
    label: "QA / QC Regulatory",
    short: "QA",
    description: "Quality, compliance, and regulatory roles",
  },
  {
    id: "sales-admin-distribution",
    label: "Sales Admin / Distribution",
    short: "SA",
    description: "Ops, distribution, and sales support",
  },
  {
    id: "gm-avp-vp",
    label: "GM / AVP / VP",
    short: "GM",
    description: "Senior leadership openings",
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
    description: "More healthcare and pharma openings",
  },
] as const;

export function candidateRegisterForRole(roleId: string) {
  return `${CANDIDATE_REGISTER}?role=${encodeURIComponent(roleId)}`;
}
