export const PORTFOLIO = {
  company: "Cute Solutions",
  founded: "2011",
  headquarters: "Trichy",
  mantra: "Your growth is our inspiration",
  values: ["Trust", "Experience", "Confidence", "Execution", "Speed"],
} as const;

export const PORTFOLIO_STATS = [
  { value: "2011", label: "Founded in Trichy" },
  { value: "15 yrs", label: "In the pharma market" },
  { value: "50,000", label: "Candidates registered" },
  { value: "25+", label: "Repeat client mandates" },
] as const;

export const PHILOSOPHY = [
  {
    title: "Win for clients",
    body: "Place the right person in the right role, with clarity on division, location, and CTC.",
  },
  {
    title: "Win for candidates",
    body: "Share honest role details, timely feedback, and a clear reason when a profile is not selected.",
  },
  {
    title: "Win for us",
    body: "Long relationships with HR and BU heads, built on repeat mandates and careful closures.",
  },
] as const;

export const STRENGTHS = [
  {
    title: "Sales and marketing focus",
    body: "Specialised in pharma sales and marketing roles, from Medical Representative to VP.",
  },
  {
    title: "Therapy coverage",
    body: "Mandates across cardio, diabetic, ortho, gynaecology, respiratory and other key therapies.",
  },
  {
    title: "Senior closures",
    body: "Successful closures for ZSM, NSM, GM Sales, and Training Head roles.",
  },
  {
    title: "Pharma only",
    body: "The team works only in pharmaceutical segments and verticals, pan India.",
  },
] as const;

export const COVERAGE = [
  {
    region: "West",
    places: "Maharashtra, Gujarat, Goa, Chhattisgarh",
  },
  {
    region: "South",
    places: "Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana",
  },
  {
    region: "North",
    places:
      "Delhi, Punjab, Haryana, Jammu and Kashmir, Himachal Pradesh, Uttar Pradesh, Madhya Pradesh",
  },
  {
    region: "East",
    places:
      "West Bengal, Assam, North East states, Odisha, Bihar, Jharkhand",
  },
] as const;

export const INDUSTRY_POINTS = [
  {
    title: "Scale",
    body: "India's pharmaceutical industry is the third largest in the world, valued at $50 billion across 2020-2023.",
  },
  {
    title: "Exports",
    body: "India supplies medicines to more than 200 countries, including Africa, the US, and the UK, and meets 60% of world vaccine demand.",
  },
  {
    title: "Employment",
    body: "The industry employs more than 2.7 million people across branded generics, formulations, APIs, vaccines, biosimilars, and specialty therapies.",
  },
  {
    title: "Compliance",
    body: "Hiring sits inside a compliance-driven market shaped by DCGI, CDSCO, and GMP standards.",
  },
] as const;

export const PLACEMENT_STEPS = [
  {
    title: "Vacancy and JD clarity",
    body: "We confirm division, post, CTC range, location, and therapy before outreach starts.",
  },
  {
    title: "Market mapping",
    body: "Recruiters map the territory and contact relevant candidates for the open role.",
  },
  {
    title: "Screening",
    body: "Profiles are checked for experience, therapy, stability, location, and company background.",
  },
  {
    title: "Interview coordination",
    body: "Shortlisted candidates are scheduled, followed up, and guided through offer discussion.",
  },
  {
    title: "Joining support",
    body: "We stay with the candidate through pre-joining checks and post-joining follow-up.",
  },
] as const;

export const CANDIDATE_EXPECTATIONS = [
  "Clear update on hiring company, division, post, CTC limit, and location",
  "On-time interview and selection feedback",
  "A reason when a profile is not taken forward",
] as const;

export const CLOSURE_FACTORS = [
  "Age",
  "Experience",
  "Therapy",
  "CTC",
  "Location",
  "Stability",
  "Company background",
] as const;

export const FIELD_ROLES = [
  {
    title: "Medical Representative",
    points: [
      "Meet 10 to 12 doctors a day and detail brand benefits",
      "Work toward monthly territory targets, product-wise and rupee-wise",
    ],
  },
  {
    title: "Area Manager",
    points: [
      "Lead district targets through the MR team",
      "Hire, train, and review Medical Representatives in the district",
    ],
  },
  {
    title: "Regional Sales Manager",
    points: [
      "Drive regional targets through ABMs and MRs",
      "Coach the line team and grow new products and market share",
    ],
  },
] as const;

export const THERAPIES = [
  { name: "Gastro", note: "Stomach" },
  { name: "Oncology", note: "Cancer" },
  { name: "Ophthal", note: "Eye" },
  { name: "Cardiac", note: "Heart" },
  { name: "Ortho", note: "Bone" },
  { name: "Rheumatology", note: "Bone and joint pain" },
  { name: "Gynaecology", note: "Women's health" },
  { name: "Nephrology", note: "Kidney" },
  { name: "Urology", note: "Urinary" },
  { name: "ENT", note: "Ear, nose, throat" },
  { name: "Wound care", note: "Wound and ulcer" },
  { name: "Cardio-diabetic", note: "Cardiac and diabetes" },
  { name: "IVF", note: "Fertility" },
  { name: "OTC", note: "Over the counter" },
  { name: "Generics", note: "Unbranded" },
  { name: "Critical care", note: "Emergency medicines" },
  { name: "Paediatrics", note: "Child care" },
  { name: "Derma", note: "Skin" },
  { name: "Respiratory", note: "Asthma, sinus, TB" },
  { name: "Vaccines", note: "Preventive therapy" },
  { name: "Nutrition", note: "Baby, mother, adult" },
  { name: "IV fluids", note: "Intravenous" },
  { name: "Surgery", note: "Surgeons" },
  { name: "Endocrinology", note: "Hormone related" },
  { name: "CNS", note: "Neuro psychiatry" },
  { name: "Hepatology", note: "Liver" },
  { name: "Institutional", note: "Hospitals and government" },
] as const;

export const CTC_BANDS = [
  {
    role: "PSR / MR",
    age: "23-28 years",
    ctc: "2.3 to 6 lakhs",
  },
  {
    role: "ABM",
    age: "30-38 years",
    ctc: "4 to 8 lakhs",
  },
  {
    role: "RSM",
    age: "35-40 years",
    ctc: "7 to 13 lakhs",
  },
  {
    role: "ZSM",
    age: "38-45 years",
    ctc: "13 to 20 lakhs",
  },
  {
    role: "NSM",
    age: "40 and above",
    ctc: "20 to 40 lakhs",
  },
] as const;

export const CLIENT_LOGOS = [
  { name: "Alkem", src: "/portfolio/alkem.png", dark: true },
  { name: "Alembic", src: "/portfolio/alembic.jpeg", dark: false },
  { name: "Intas Pharmaceuticals", src: "/portfolio/intas.jpeg", dark: false },
  { name: "Aculife Healthcare", src: "/portfolio/aculife.jpeg", dark: false },
  { name: "Tablets India", src: "/portfolio/tablets-india.jpeg", dark: false },
  { name: "Franco-Indian", src: "/portfolio/franco-indian.jpeg", dark: false },
  { name: "IPCA", src: "/portfolio/ipca.jpeg", dark: false },
] as const;

export const CLIENT_NAMES = [
  "Aristo Pharma",
  "Fourrts",
  "Glenmark",
  "Emcure",
  "Mankind",
  "Zydus",
  "Merck",
  "MSD",
  "USV",
  "AstraZeneca",
  "Sanofi",
  "Micro Labs",
  "Alembic",
  "Abbott",
  "Alkem",
  "Intas",
  "IPCA",
  "Torrent Pharma",
  "Sun Pharma",
  "Pfizer",
  "Cipla",
  "Macleods",
  "Wockhardt",
  "Lupin",
  "Dr. Reddy's",
  "Biocon",
  "Aculife Healthcare",
  "Tablets India",
  "Franco-Indian",
] as const;

export const TESTIMONIALS = [
  {
    quote: [
      "Working with Cute Pharma Solutions has made a real difference to how we build our pharma sales teams. Mr. Rasool and his team have supported us on our most critical openings. These have ranged from Medical Representatives and Area Sales Managers to Regional and Senior Leadership roles.",
      "Mr. Rasool understands the pharma sales landscape well. He knows the demands of field roles, the expectations of therapy-area positions, and what separates strong leaders from good performers. Our briefings were always turned into sharply targeted searches. The candidates we received were well screened and matched to our culture, territory needs and growth plans.",
      "He is also responsive and transparent. We got regular updates and honest market feedback, and our urgent requirements were closed within the agreed timelines. For leadership hires, he handled confidential conversations with discretion and professionalism.",
      "Several of the people placed by Cute Pharma Solutions are now top performers on our team. We value this partnership and recommend Cute Pharma Solutions to any organisation that needs dependable pharma sales talent.",
    ],
    name: "Naveen",
    role: "HR Manager",
    company: "USV Pvt. Ltd.",
    photo: "/portfolio/testimonials/naveen.jpg",
  },
  {
    quote: [
      "Cute Pharma is one of the finest recruitment consulting firms, good understanding of client requirements and helps in identifying the right talent.",
      "Sound understanding of pharma industry and stand out for their speed, responsiveness and accuracy in providing suitable candidates.",
      "I have had very positive experience working with Mr. Rasule and his team and appreciate their professionalism, commitment and consistent support.",
      "Wishing them continued success!",
    ],
    name: "Ramesh Jakkula",
    role: "Sr. General Manager, Human Resource",
    company: "Virchow Group",
    photo: "/portfolio/testimonials/ramesh-jakkula.jpg",
  },
  {
    quote: [
      "Really appreciate Cute Consultancy Team for their quick turnaround in providing suitable profiles duly understanding our hiring priorities.",
      "Truly reliable consulting partners to work with!",
    ],
    name: "Srikanth",
    role: "VP-HR",
    company: "Celon Labs",
    photo: "/portfolio/testimonials/srikanth.jpg",
  },
  {
    quote: [
      "We have had a very positive experience working with Mr. Rasul, Cute Solutions. Their team has demonstrated a high level of professionalism, commitment and understanding of our requirements.",
      "Their prompt response, systematic approach and ability to provide suitable solutions have made our association smooth and effective. We appreciate their support, dedication and consistent efforts in delivering quality services.",
      "We look forward to continuing our association and wish them success in all their future endeavours.",
    ],
    name: "Dr. S. Viswamanickam Ph.D",
    role: "General Manager, HR",
    company: "",
    photo: "/portfolio/testimonials/viswamanickam.jpg",
  },
] as const;
