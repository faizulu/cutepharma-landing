"use client";

import { ArrowRight, GraduationCap } from "@phosphor-icons/react";
import Image from "next/image";
import { CANDIDATE_LOGIN, JOB_CATEGORIES } from "@/lib/constants";

const HIGHLIGHTS = JOB_CATEGORIES.slice(0, 6);

const PILL_TONES = [
  { chip: "bg-cand text-white", ring: "border-cand/30" },
  { chip: "bg-accent text-white", ring: "border-accent/30" },
  { chip: "bg-teal text-white", ring: "border-teal/30" },
  { chip: "bg-emp text-white", ring: "border-emp/30" },
] as const;

function RolePill({
  job,
  tone,
}: {
  job: (typeof HIGHLIGHTS)[number];
  tone: (typeof PILL_TONES)[number];
}) {
  return (
    <a
      href="#job-roles"
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border-2 bg-white px-3.5 py-2.5 text-[12px] font-extrabold whitespace-nowrap text-ink shadow-[0_8px_20px_rgba(18,50,74,0.1)] sm:px-4 sm:text-[13px] ${tone.ring}`}
    >
      <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${tone.chip}`}>
        {job.short}
      </span>
      {job.label}
    </a>
  );
}

export function Hero() {
  const train = [...HIGHLIGHTS, ...HIGHLIGHTS, ...HIGHLIGHTS];

  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-10 md:px-8 md:pb-16 md:pt-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,130,202,0.14)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[-8%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,121,0,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[960px] text-center">
        <div className="mb-4 flex justify-center sm:mb-5">
          <Image
            src="/logo.png"
            alt="CutePharmaJobs logo"
            width={220}
            height={220}
            className="h-[140px] w-[140px] object-contain drop-shadow-[0_16px_36px_rgba(0,130,202,0.28)] sm:h-[180px] sm:w-[180px] md:h-[220px] md:w-[220px]"
            priority
          />
        </div>

        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-light px-3 py-1 text-[11px] font-extrabold text-accent-dark sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[12px]">
          <span className="h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2" />
          Latest pharma jobs across India
        </p>

        <h1 className="mx-auto max-w-[16ch] text-[1.75rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:max-w-none sm:text-[clamp(1.9rem,5.2vw,3.4rem)] sm:leading-[1.1]">
          Post and search{" "}
          <span className="text-cand">pharma</span>{" "}
          <span className="text-accent">jobs</span> in India
        </h1>

        <p className="mx-auto mt-3 max-w-[36ch] text-[14px] leading-relaxed text-muted sm:mt-4 sm:max-w-[54ch] sm:text-[15px] md:text-base">
          Search as a candidate for MR, ASM, RSM, ZSM, NSM, PMT, QA and more.
          Register in the candidate portal so you never land on employer signup
          by mistake.
        </p>

        <div className="mx-auto mt-6 grid w-full max-w-md gap-2.5 sm:mt-8 sm:flex sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-cand to-cand-dark px-5 text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,130,202,0.28)] transition-transform active:scale-[0.98] sm:h-14 sm:min-w-[280px] sm:rounded-2xl sm:px-7 sm:text-[16px] sm:shadow-[0_18px_40px_rgba(0,130,202,0.42)] sm:hover:-translate-y-0.5"
          >
            <GraduationCap weight="bold" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="whitespace-nowrap">Search as a Candidate</span>
            <ArrowRight weight="bold" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          </a>
          <a
            href="#job-roles"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-dark px-5 text-[14px] font-extrabold text-white shadow-[0_6px_16px_rgba(255,121,0,0.25)] transition-transform active:scale-[0.98] sm:h-12 sm:rounded-2xl sm:px-6 sm:text-[15px] sm:shadow-[0_16px_36px_rgba(255,121,0,0.4)] sm:hover:-translate-y-0.5"
          >
            Browse job roles
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-8 w-[100vw] max-w-[100vw] left-1/2 -translate-x-1/2 sm:mt-12">
        <p className="mb-4 text-center text-[11px] font-extrabold uppercase tracking-[0.16em] text-faint sm:text-[12px]">
          Popular roles
        </p>

        <div className="role-train relative overflow-hidden py-2">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f4f9fc] to-transparent sm:w-20"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f4f9fc] to-transparent sm:w-20"
          />

          <div className="role-train-track flex w-max items-center gap-3">
            {train.map((job, i) => (
              <RolePill
                key={`${job.id}-${i}`}
                job={job}
                tone={PILL_TONES[i % PILL_TONES.length]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
