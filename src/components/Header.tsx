"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { CANDIDATE_LOGIN, EMPLOYER_LOGIN } from "@/lib/constants";

const NAV = [
  { href: "/", label: "Home", tone: "bg-cand" },
  { href: "/portfolio", label: "Who we are", tone: "bg-accent" },
  { href: "/#job-roles", label: "Search Jobs", tone: "bg-teal" },
  { href: EMPLOYER_LOGIN, label: "Hire Candidates", tone: "bg-emp", external: true },
  { href: "/contact", label: "Contact", tone: "bg-cand-dark" },
];

const SIMPLE_NAV = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Who we are" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-30 bg-white shadow-[0_4px_20px_rgba(18,50,74,0.08)]">
      <div className="mx-auto flex h-[96px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[108px] sm:px-6 md:h-[116px] md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 no-underline sm:gap-4">
          <Image
            src="/logo.png"
            alt="CutePharmaJobs"
            width={96}
            height={96}
            className="h-[72px] w-[72px] shrink-0 object-contain drop-shadow-sm sm:h-[84px] sm:w-[84px] md:h-[96px] md:w-[96px]"
            priority
          />
          <span className="flex min-w-0 flex-col leading-[1.05]">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent sm:text-[12px]">
              Cute
            </span>
            <span className="truncate text-[22px] font-extrabold tracking-tight text-cand sm:text-[26px] md:text-[30px]">
              Pharma
              <span className="text-accent">Jobs</span>
            </span>
            <span className="mt-0.5 hidden text-[11px] font-bold uppercase tracking-[0.14em] text-teal sm:inline">
              Pharma & Healthcare Portal
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={EMPLOYER_LOGIN}
            className="rounded-xl border-2 border-emp px-4 py-2.5 text-[13px] font-extrabold text-emp transition-colors hover:bg-emp-light"
          >
            Employer login
          </a>
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-5 text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,130,202,0.35)] transition-transform active:scale-[0.98]"
          >
            Candidate login
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cand px-3.5 text-white shadow-md lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X weight="bold" className="h-5 w-5" /> : <List weight="bold" className="h-5 w-5" />}
          <span className="text-[13px] font-extrabold">Menu</span>
        </button>
      </div>

      <nav
        className="hidden border-t border-line lg:block"
        aria-label="Primary colorful"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-5 overflow-hidden">
          {NAV.map((item) => {
            const className = `${item.tone} px-4 py-3.5 text-center text-[14px] font-extrabold uppercase tracking-[0.08em] text-white transition-opacity hover:opacity-90`;
            if (item.external) {
              return (
                <a key={item.label} href={item.href} className={className}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link key={item.label} href={item.href} className={className}>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-[1400px] flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
            {SIMPLE_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 text-[15px] font-extrabold ${
                    active ? "bg-cand-light text-cand" : "text-ink hover:bg-page"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid gap-2 border-t border-line pt-4">
              <a
                href={CANDIDATE_LOGIN}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark text-[15px] font-extrabold text-white"
              >
                Candidate Login / Register
              </a>
              <a
                href={EMPLOYER_LOGIN}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-br from-emp to-emp-dark text-[14px] font-extrabold text-white"
              >
                Employer Login / Register
              </a>
              <Link
                href="/#job-roles"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-accent text-[14px] font-extrabold text-white"
              >
                Search Jobs
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
