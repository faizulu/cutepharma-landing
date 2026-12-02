"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { CANDIDATE_LOGIN, EMPLOYER_LOGIN } from "@/lib/constants";

const NAV = [
  { href: "/", label: "Home" },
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
    <header className="relative z-30 border-b border-line/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 md:h-[72px] md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 no-underline sm:gap-3">
          <Image
            src="/logo.png"
            alt="CutePharmaJobs"
            width={48}
            height={48}
            className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11 md:h-12 md:w-12"
            priority
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[15px] font-extrabold tracking-tight text-ink sm:text-[17px] md:text-[19px]">
              CutePharmaJobs
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.12em] text-cand sm:inline">
              Pharma & Healthcare Portal
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                  active
                    ? "bg-cand-light text-cand"
                    : "text-muted hover:bg-page hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={EMPLOYER_LOGIN}
            className="text-[13px] font-semibold text-muted transition-colors hover:text-emp"
          >
            Employer login
          </a>
          <a
            href={CANDIDATE_LOGIN}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark px-4 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.28)] transition-transform active:scale-[0.98]"
          >
            Candidate login
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X weight="bold" className="h-5 w-5" /> : <List weight="bold" className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-[1400px] flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 text-[15px] font-semibold ${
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
                className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-br from-cand to-cand-dark text-[15px] font-bold text-white"
              >
                Candidate Login / Register
              </a>
              <a
                href={EMPLOYER_LOGIN}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-line text-[14px] font-semibold text-emp"
              >
                Employer login
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
