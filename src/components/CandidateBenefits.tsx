"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  Buildings,
  CheckCircle,
  FileText,
  Lightning,
  UserCircle,
} from "@phosphor-icons/react";
import {
  CANDIDATE_REGISTER,
  EMPLOYER_LOGIN,
} from "@/lib/constants";

const BENEFITS = [
  {
    icon: Lightning,
    title: "Browse verified openings",
    body: "Pharma roles from recruiters across India, updated regularly.",
  },
  {
    icon: FileText,
    title: "Apply in one click",
    body: "Send your profile straight to hiring teams without confusion.",
  },
  {
    icon: UserCircle,
    title: "Free candidate profile",
    body: "Build a CV-ready profile once and reuse it for every application.",
  },
];

const EMPLOYER_POINTS = [
  "Post and manage pharma job listings",
  "Access active pharmacy candidate profiles",
  "Track applicants in real time",
];

export function CandidateBenefits() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-line bg-page px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="max-w-xl text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          Why candidates start on CutePharmaJobs
        </h2>

        <div className="mt-8 grid gap-5 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch lg:gap-10">
          <ul className="space-y-4">
            {BENEFITS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: reduce ? 0 : i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex gap-4 rounded-[16px] border border-line bg-white p-4 md:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cand-light text-cand">
                    <Icon weight="duotone" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-ink">{item.title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          <motion.aside
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-[16px] bg-gradient-to-br from-cand to-cand-dark p-6 text-white shadow-[0_20px_50px_rgba(0,130,202,0.32)] md:p-8"
          >
            <div>
              <p className="text-[13px] font-bold uppercase tracking-wide text-white/75">
                Candidate portal
              </p>
              <h3 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight">
                Register once. Apply to the roles that match your career path.
              </h3>
              <ul className="mt-5 space-y-2.5 text-[14px] text-white/90">
                {[
                  "Sales from Medical Representative to BU Head",
                  "PMT, Medical Affairs, QA / QC and Regulatory",
                  "Supply chain, manufacturing, HR, animal health and international",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle
                      weight="fill"
                      className="mt-0.5 h-4 w-4 shrink-0 text-white"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={CANDIDATE_REGISTER}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-2xl bg-white px-5 text-[15px] font-bold text-cand transition-transform active:scale-[0.98] hover:-translate-y-px"
            >
              Create candidate account
            </a>
          </motion.aside>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 overflow-hidden rounded-[16px] border-2 border-emp/40 bg-white sm:mt-10"
        >
          <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-5 sm:p-7 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emp-light text-emp ring-1 ring-[#a7f3d0]">
                  <Buildings weight="duotone" className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-emp-light px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-emp">
                  Employer portal
                </span>
              </div>

              <h3 className="mt-4 text-[clamp(1.2rem,2.5vw,1.5rem)] font-extrabold tracking-tight text-ink">
                Hiring pharmacy talent? Use Employer Login
              </h3>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
                Employers and recruiters post vacancies, manage applications,
                and connect with verified pharmacy candidates from a separate
                portal.
              </p>

              <ul className="mt-5 space-y-2.5">
                {EMPLOYER_POINTS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-[14px] text-ink"
                  >
                    <CheckCircle
                      weight="fill"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emp"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-4 border-t border-emp/25 bg-[linear-gradient(160deg,#e9f9e8_0%,#ffffff_70%)] p-5 sm:p-7 lg:border-l lg:border-t-0 md:p-8">
              <p className="text-[13px] font-bold text-muted">
                Only for companies and recruiters. Candidates should use the
                blue Candidate Login above.
              </p>
              <a
                href={EMPLOYER_LOGIN}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-emp to-emp-dark px-5 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(5,150,105,0.28)] transition-transform active:scale-[0.98] hover:-translate-y-px"
              >
                <Briefcase weight="bold" className="h-4 w-4" />
                Employer Login / Register
              </a>
              <p className="text-[12px] text-faint">
                Opens{" "}
                <span className="font-semibold text-emp">
                  cutepharmajobs.com/employer/login
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
