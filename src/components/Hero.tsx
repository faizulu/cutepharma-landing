"use client";

import { ArrowRight, GraduationCap } from "@phosphor-icons/react";
import { CANDIDATE_LOGIN, JOB_CATEGORIES } from "@/lib/constants";

const HIGHLIGHTS = JOB_CATEGORIES.slice(0, 6);

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 md:px-8 md:pb-16 md:pt-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[-10%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[900px] text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cand-light bg-white px-3.5 py-1.5 text-[12px] font-bold text-cand shadow-[0_2px_10px_rgba(37,99,235,0.08)]">
          <span className="h-2 w-2 rounded-full bg-cand" />
          For pharmacy job seekers
        </p>

        <h1 className="mx-auto text-[clamp(1.85rem,5vw,3.2rem)] font-extrabold leading-[1.12] tracking-tight text-ink">
          Find verified{" "}
          <span className="bg-gradient-to-br from-cand to-cand-dark bg-clip-text text-transparent">
            pharma jobs
          </span>{" "}
          across India
        </h1>

        <p className="mx-auto mt-4 max-w-[48ch] text-[15px] leading-relaxed text-muted sm:text-base">
          Browse openings by role, build your profile, and apply directly to
          recruiters. Candidates start here.
        </p>

        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-cand to-cand-dark px-6 text-[15px] font-extrabold text-white shadow-[0_14px_36px_rgba(37,99,235,0.38)] transition-transform active:scale-[0.98] hover:-translate-y-px sm:min-w-[280px] sm:px-7 sm:text-[16px]"
          >
            <GraduationCap weight="bold" className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap">Candidate Login / Register</span>
            <ArrowRight weight="bold" className="h-4 w-4 shrink-0" />
          </a>
          <a
            href="#job-roles"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-white px-6 text-[15px] font-bold text-ink transition-colors hover:border-cand-light hover:text-cand active:scale-[0.98]"
          >
            Browse job roles
          </a>
        </div>

        <div className="mx-auto mt-8 max-w-3xl sm:mt-10">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-faint">
            Popular roles
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {HIGHLIGHTS.map((job) => (
              <li key={job.id}>
                <a
                  href={`#job-roles`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-[12px] font-semibold text-ink transition-colors hover:border-cand-light hover:text-cand sm:px-3.5 sm:text-[13px]"
                >
                  <span className="rounded-full bg-cand-light px-1.5 py-0.5 text-[10px] font-extrabold text-cand">
                    {job.short}
                  </span>
                  {job.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
