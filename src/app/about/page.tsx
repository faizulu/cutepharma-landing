import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import {
  CANDIDATE_LOGIN,
  EMPLOYER_LOGIN,
  JOB_CATEGORIES,
  POPULAR_COMPANIES,
  SITE,
  STATS,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "About – CutePharmaJobs",
  description:
    "CutePharmaJobs helps pharma professionals search sales, PMT, medical affairs, QA, regulatory and manufacturing jobs across India, and helps employers post vacancies.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="px-4 py-10 sm:px-6 sm:py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[900px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-cand">
            About us
          </p>
          <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-ink">
            About CutePharmaJobs
          </h1>
          <h2 className="mt-4 text-[clamp(1.05rem,2.2vw,1.35rem)] font-bold leading-snug text-ink">
            Every candidate should have access to vacancies for their desired
            location and position.
          </h2>
          <p className="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-muted sm:text-base">
            CutePharmaJobs is a one-stop platform for pharma professionals to
            search the latest jobs by location and designation across India. We
            also give managers and employers a simple way to post pharma
            vacancies. Candidate and employer portals stay separate so job
            seekers register in the right place.
          </p>
          <Link
            href="/portfolio"
            className="mt-5 inline-flex h-11 items-center justify-center rounded-xl border-2 border-cand bg-white px-5 text-[14px] font-bold text-cand"
          >
            Who we are
          </Link>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1100px] grid-cols-2 gap-3 sm:mt-10 md:grid-cols-4 md:gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[16px] border border-line bg-white px-4 py-5 text-center"
            >
              <p className="text-2xl font-extrabold text-cand">{stat.value}</p>
              <p className="mt-1 text-[13px] font-semibold text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-[1100px] gap-5 lg:mt-12 lg:grid-cols-2">
          <article className="rounded-[16px] border border-cand-light bg-white p-5 sm:p-7">
            <h2 className="text-xl font-extrabold text-ink">
              To search latest pharma jobs
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
              Candidates can search Sales, PMT, Medical Affairs, Training, QA /
              QC, Supply Chain, Animal Health, Business Development, HR and
              Admin, International Business, Manufacturing and Regulatory
              Affairs roles.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
              Choose your role, open candidate registration, build your profile,
              and apply to recruiters hiring across cities in India.
            </p>
            <a
              href={CANDIDATE_LOGIN}
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-5 text-[14px] font-bold text-white"
            >
              Search as a Candidate
            </a>
          </article>

          <article className="rounded-[16px] border border-[#a7f3d0] bg-white p-5 sm:p-7">
            <h2 className="text-xl font-extrabold text-ink">
              To post pharma vacancies
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
              Managers and employers from the pharmaceutical industry can post
              vacancies on a pan-India basis. Jobs can be shared with relevant
              candidates by location and designation for faster hiring.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">
              If you are hiring pharmacy talent, use Employer Login. Candidates
              looking for a job should always use Candidate Login.
            </p>
            <a
              href={EMPLOYER_LOGIN}
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-br from-emp to-emp-dark px-5 text-[14px] font-bold text-white"
            >
              Post as an Employer
            </a>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-[1100px] rounded-[16px] border border-line bg-white p-5 sm:mt-12 sm:p-8">
          <h2 className="text-[clamp(1.25rem,3vw,1.6rem)] font-extrabold text-ink">
            Roles we cover
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            Functions and designations across the pharma career path.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {JOB_CATEGORIES.map((job) => (
              <article
                key={job.id}
                className="rounded-xl border border-line bg-page px-4 py-4"
              >
                <h3 className="text-[15px] font-extrabold text-ink">
                  <span className="mr-2 text-cand">{job.short}</span>
                  {job.label}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {job.roles.map((role) => (
                    <li
                      key={role}
                      className="rounded-full border border-line bg-white px-2.5 py-1 text-[12px] font-semibold text-ink"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1100px] rounded-[16px] border border-line bg-page p-5 sm:p-8">
          <h2 className="text-[clamp(1.25rem,3vw,1.6rem)] font-extrabold text-ink">
            Popular companies hiring
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {POPULAR_COMPANIES.map((company) => (
              <li
                key={company}
                className="rounded-xl border border-line bg-white px-3 py-3 text-center text-[13px] font-semibold text-ink"
              >
                {company}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1100px] flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap">
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-6 text-[15px] font-bold text-white"
          >
            Candidate Login / Register
          </a>
          <a
            href={EMPLOYER_LOGIN}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-emp to-emp-dark px-6 text-[15px] font-bold text-white"
          >
            Employer Login / Register
          </a>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-line bg-white px-6 text-[15px] font-bold text-ink"
          >
            Contact us
          </Link>
        </div>

        <p className="mx-auto mt-6 max-w-[1100px] text-[13px] text-muted">
          Need help? Call{" "}
          <a href={SITE.phoneHref} className="font-semibold text-cand">
            {SITE.phone}
          </a>{" "}
          or email{" "}
          <a href={SITE.emailHref} className="font-semibold text-cand">
            {SITE.email}
          </a>
          .
        </p>
      </section>
    </SiteShell>
  );
}
