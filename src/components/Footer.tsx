import Image from "next/image";
import Link from "next/link";
import { CANDIDATE_LOGIN, EMPLOYER_LOGIN } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
      <div className="mx-auto grid max-w-[1400px] gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
            <Image
              src="/logo.png"
              alt="CutePharmaJobs"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span className="text-[15px] font-extrabold text-ink">
              CutePharmaJobs
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
            India&apos;s pharma and healthcare job portal connecting candidates
            with verified employers and recruiters.
          </p>
        </div>

        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-faint">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <Link href="/" className="font-semibold text-ink hover:text-cand">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="font-semibold text-ink hover:text-cand">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="font-semibold text-ink hover:text-cand">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/#job-roles" className="font-semibold text-ink hover:text-cand">
                Job categories
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-faint">
            Portals
          </p>
          <ul className="mt-3 space-y-2 text-[14px]">
            <li>
              <a href={CANDIDATE_LOGIN} className="font-semibold text-cand hover:underline">
                Candidate login
              </a>
            </li>
            <li>
              <a href={EMPLOYER_LOGIN} className="font-semibold text-emp hover:underline">
                Employer login
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-faint">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-[14px] text-muted">
            <li>
              <a
                href="mailto:support@cutepharmajobs.com"
                className="font-semibold text-ink hover:text-cand"
              >
                support@cutepharmajobs.com
              </a>
            </li>
            <li>India</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1400px] flex-col gap-2 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Cute Pharma Jobs. All rights reserved.</p>
        <p>
          Hiring pharmacy talent?{" "}
          <a
            href={EMPLOYER_LOGIN}
            className="font-semibold text-emp underline-offset-2 hover:underline"
          >
            Employer login
          </a>
        </p>
      </div>
    </footer>
  );
}
