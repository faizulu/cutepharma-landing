import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { CANDIDATE_LOGIN, JOB_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About – CutePharmaJobs",
  description:
    "Learn how CutePharmaJobs connects pharmacy candidates with verified employers and recruiters across India.",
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
            Built for pharmacy careers across India
          </h1>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-muted sm:text-base">
            CutePharmaJobs is a pharma and healthcare job portal that helps
            candidates find verified openings and connect with recruiters. We
            keep candidate and employer journeys separate so job seekers land in
            the right place every time.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[1100px] gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Candidate first",
              body: "Registration and applications start in the candidate portal, not the employer side.",
            },
            {
              title: "Role-based discovery",
              body: "Browse MR, ABM, RSM, ZSM, NSM, Product, QA, leadership, and more.",
            },
            {
              title: "Verified employers",
              body: "Apply to recruiters and companies hiring across pharmacy and healthcare.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[16px] border border-line bg-white p-5 sm:p-6"
            >
              <h2 className="text-[17px] font-extrabold text-ink">{item.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-[1100px] rounded-[16px] border border-cand-light bg-white p-5 sm:mt-12 sm:p-8">
          <h2 className="text-[clamp(1.25rem,3vw,1.6rem)] font-extrabold text-ink">
            Roles we cover
          </h2>
          <p className="mt-2 text-[14px] text-muted">
            From field sales to senior leadership, candidates can explore the
            full pharma career path.
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {JOB_CATEGORIES.map((job) => (
              <li
                key={job.id}
                className="rounded-xl border border-line bg-page px-4 py-3 text-[14px] font-semibold text-ink"
              >
                <span className="mr-2 text-cand">{job.short}</span>
                {job.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1100px] flex-col gap-3 sm:mt-12 sm:flex-row">
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-6 text-[15px] font-bold text-white"
          >
            Candidate Login / Register
          </a>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-line bg-white px-6 text-[15px] font-bold text-ink"
          >
            Contact us
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
