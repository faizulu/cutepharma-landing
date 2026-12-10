"use client";

import { motion, useReducedMotion } from "motion/react";
import { Buildings, CheckCircle } from "@phosphor-icons/react";
import {
  CANDIDATE_LOGIN,
  CANDIDATE_REGISTER,
  EMPLOYER_LOGIN,
  HOW_IT_WORKS_CANDIDATE,
} from "@/lib/constants";

export function HowItWorks() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-line bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          How candidates use CutePharmaJobs
        </h2>
        <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
          This portal is built first for job seekers. Follow the candidate steps
          below. Employer login is only for companies that want to hire.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.55fr_0.85fr] lg:gap-7 lg:items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[18px] border-2 border-cand/35 bg-[linear-gradient(160deg,#dff3ff_0%,#ffffff_42%)] p-5 shadow-[0_18px_44px_rgba(0,130,202,0.12)] sm:p-7 md:p-8"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="rounded-full bg-cand px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                For candidates
              </p>
              <p className="rounded-full bg-accent px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                Primary path
              </p>
            </div>

            <h3 className="mt-3 text-[clamp(1.25rem,2.4vw,1.75rem)] font-extrabold leading-snug text-ink">
              Search latest pharma jobs and register correctly
            </h3>
            <p className="mt-2 max-w-[58ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
              Looking for sales, PMT, medical affairs, QA, manufacturing or
              other pharma roles? Start here. Candidate registration keeps your
              applications, profile and job alerts in one place.
            </p>

            <ol className="mt-6 space-y-4">
              {HOW_IT_WORKS_CANDIDATE.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-3 rounded-2xl border border-cand/15 bg-white/80 p-3.5 sm:p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cand to-cand-dark text-[13px] font-extrabold text-white shadow-[0_8px_16px_rgba(0,130,202,0.28)]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-extrabold text-ink">{step.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted sm:text-[14px]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={CANDIDATE_REGISTER}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-5 text-[14px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,130,202,0.3)]"
              >
                Create candidate account
              </a>
              <a
                href={CANDIDATE_LOGIN}
                className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-cand bg-white px-5 text-[14px] font-extrabold text-cand"
              >
                Candidate Login
              </a>
            </div>

            <ul className="mt-5 space-y-2">
              {[
                "Free for job seekers",
                "Covers sales, PMT, QA, plant and more",
                "Separate from employer signup",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-2 text-[13px] font-semibold text-ink"
                >
                  <CheckCircle weight="fill" className="h-4 w-4 text-cand" />
                  {line}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.aside
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[16px] border border-line bg-page p-5 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emp-light text-emp">
                <Buildings weight="duotone" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-emp">
                  Employers only
                </p>
                <h3 className="text-[16px] font-extrabold text-ink">
                  Need to hire?
                </h3>
              </div>
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              Companies and recruiters post vacancies from a separate employer
              portal. Job seekers should not use this login.
            </p>

            <a
              href={EMPLOYER_LOGIN}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl border border-emp/40 bg-white px-4 text-[13px] font-bold text-emp transition-colors hover:bg-emp-light"
            >
              Employer Login
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
