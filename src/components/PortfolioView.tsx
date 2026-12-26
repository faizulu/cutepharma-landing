"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Buildings,
  ChartLineUp,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Compass,
  FirstAid,
  GlobeHemisphereEast,
  Handshake,
  Heartbeat,
  MapPin,
  Quotes,
  ShieldCheck,
  Target,
  UsersThree,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import { CANDIDATE_LOGIN, EMPLOYER_LOGIN } from "@/lib/constants";
import {
  CANDIDATE_EXPECTATIONS,
  CLIENT_LOGOS,
  CLIENT_NAMES,
  CLOSURE_FACTORS,
  COVERAGE,
  CTC_BANDS,
  FIELD_ROLES,
  INDUSTRY_POINTS,
  PHILOSOPHY,
  PLACEMENT_STEPS,
  PORTFOLIO,
  PORTFOLIO_STATS,
  STRENGTHS,
  TESTIMONIALS,
  THERAPIES,
} from "@/lib/portfolio";

const INDUSTRY_FIGURES = [
  { value: "$50B", label: "Industry value, 2020-2023" },
  { value: "200", label: "Countries supplied by India" },
  { value: "60%", label: "Of world vaccine demand" },
  { value: "2.7M", label: "People employed" },
] as const;

const THEMES = [
  {
    bar: "bg-cand",
    icon: "bg-cand text-white",
    soft: "bg-cand-light",
    text: "text-cand",
    border: "border-cand/25",
    panel: "bg-gradient-to-br from-cand to-cand-dark",
  },
  {
    bar: "bg-accent",
    icon: "bg-accent text-white",
    soft: "bg-accent-light",
    text: "text-accent-dark",
    border: "border-accent/30",
    panel: "bg-gradient-to-br from-accent to-accent-dark",
  },
  {
    bar: "bg-teal",
    icon: "bg-teal text-white",
    soft: "bg-[#e7f8fb]",
    text: "text-teal-dark",
    border: "border-teal/30",
    panel: "bg-gradient-to-br from-teal to-teal-dark",
  },
  {
    bar: "bg-emp",
    icon: "bg-emp text-white",
    soft: "bg-emp-light",
    text: "text-emp-dark",
    border: "border-emp/30",
    panel: "bg-gradient-to-br from-emp-dark to-[#2f8a2c]",
  },
] as const;

const STRENGTH_ICONS: Icon[] = [Handshake, Heartbeat, Target, ShieldCheck];
const COVERAGE_ICONS: Icon[] = [Compass, MapPin, Buildings, GlobeHemisphereEast];
const INDUSTRY_ICONS: Icon[] = [ChartLineUp, GlobeHemisphereEast, UsersThree, ShieldCheck];
const ROLE_ICONS: Icon[] = [FirstAid, UsersThree, ChartLineUp];
const VALUE_TONES = [
  "bg-cand text-white",
  "bg-accent text-white",
  "bg-teal text-white",
  "bg-emp-dark text-white",
  "bg-ink text-white",
] as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

type RailCard = { kind: "quote"; index: number } | { kind: "cta" };

const RAIL_CARDS: readonly RailCard[] = [
  { kind: "quote", index: 0 },
  { kind: "quote", index: 1 },
  { kind: "quote", index: 2 },
  { kind: "quote", index: 3 },
  { kind: "cta" },
];

const CARD_BASE =
  "flex h-[430px] w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] sm:w-[360px]";

function TestimonialRail() {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const scrollBy = (dir: 1 | -1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector("figure, [data-rail-card]");
    const step = card instanceof HTMLElement ? card.offsetWidth + 16 : node.clientWidth * 0.8;
    const max = node.scrollWidth - node.clientWidth;
    const behavior = reduce ? "auto" : "smooth";
    if (dir === 1 && node.scrollLeft >= max - 8) {
      node.scrollTo({ left: 0, behavior });
      return;
    }
    if (dir === -1 && node.scrollLeft <= 8) {
      node.scrollTo({ left: max, behavior });
      return;
    }
    node.scrollBy({ left: dir * step, behavior });
  };
  const scrollByRef = useRef(scrollBy);

  useEffect(() => {
    scrollByRef.current = scrollBy;
  });

  useEffect(() => {
    if (reduce || paused || open !== null) return;
    const id = window.setInterval(() => scrollByRef.current(1), 4200);
    return () => window.clearInterval(id);
  }, [open, paused, reduce]);

  const show = (index: number) => {
    setOpen(index);
    dialogRef.current?.showModal();
  };

  const full = open === null ? null : TESTIMONIALS[open];

  return (
    <div className="mt-6">
      <div className="mb-3 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Scroll testimonials left"
          onClick={() => scrollBy(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-cand-light"
        >
          <CaretLeft weight="bold" className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Scroll testimonials right"
          onClick={() => scrollBy(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-cand text-white transition-colors hover:bg-cand-dark"
        >
          <CaretRight weight="bold" className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label="Client testimonials"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:thin]"
      >
        {RAIL_CARDS.map((card, n) => {
          const theme = THEMES[n % THEMES.length];

          if (card.kind === "quote") {
            const item = TESTIMONIALS[card.index];
            const long = item.quote.join(" ").length > 330;
            return (
              <figure
                key={item.name}
                className={`${CARD_BASE} border bg-white shadow-[0_12px_28px_rgba(18,50,74,0.06)] ${theme.border}`}
              >
                <div className={`h-1.5 shrink-0 ${theme.bar}`} />
                <div className="flex min-h-0 flex-1 flex-col p-5">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${theme.icon}`}>
                    <Quotes weight="fill" className="h-4 w-4" />
                  </span>
                  <blockquote className="mt-4 min-h-0 flex-1 overflow-hidden text-[14.5px] leading-relaxed text-ink">
                    <p className="line-clamp-[9]">{item.quote.join(" ")}</p>
                  </blockquote>
                  {long ? (
                    <button
                      type="button"
                      onClick={() => show(card.index)}
                      className={`mt-2 inline-flex items-center gap-1 self-start text-[13px] font-extrabold ${theme.text}`}
                    >
                      Read full testimonial
                      <ArrowRight weight="bold" className="h-3.5 w-3.5" />
                    </button>
                  ) : null}
                  <figcaption className="mt-4 flex shrink-0 items-center gap-3 border-t border-line pt-4">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      width={52}
                      height={52}
                      className="h-[52px] w-[52px] shrink-0 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-extrabold text-ink">{item.name}</p>
                      <p className="line-clamp-2 text-[12px] leading-snug text-muted">{item.role}</p>
                      {item.company ? (
                        <p className={`truncate text-[12px] font-bold ${theme.text}`}>{item.company}</p>
                      ) : null}
                    </div>
                  </figcaption>
                </div>
              </figure>
            );
          }

          return (
            <div
              key="cta"
              data-rail-card=""
              className={`${CARD_BASE} justify-between bg-ink p-6 text-white`}
            >
              <Briefcase weight="bold" className="h-8 w-8 text-accent" />
              <div>
                <h3 className="text-[1.4rem] font-extrabold leading-tight">
                  Hiring for a pharma team?
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/80">
                  Talk to the Trichy team about your next mandate.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-[14px] font-extrabold text-white"
                >
                  Contact us
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto w-[min(92vw,680px)] rounded-[22px] p-0 backdrop:bg-ink/60"
      >
        {full ? (
          <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Image
                src={full.photo}
                alt={full.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl object-cover object-top"
              />
              <div>
                <p className="text-[16px] font-extrabold text-ink">{full.name}</p>
                <p className="text-[13px] text-muted">{full.role}</p>
                {full.company ? (
                  <p className="text-[13px] font-bold text-cand">{full.company}</p>
                ) : null}
              </div>
            </div>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink">
              {full.quote.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-cand px-5 text-[14px] font-extrabold text-white"
            >
              Close
            </button>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-extrabold tracking-wide text-accent">
      {children}
    </p>
  );
}

export function PortfolioView() {
  return (
    <>
      <section className="px-4 pb-6 pt-5 sm:px-6 sm:pt-6 md:px-8">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[24px] border border-cand/15 bg-white shadow-[0_22px_56px_rgba(0,105,168,0.12)] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
          <div className="relative flex flex-col justify-between gap-8 bg-[linear-gradient(180deg,#f4fbff_0%,#ffffff_58%)] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
            <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-cand via-teal to-accent" />
            <div>
              <p className="inline-flex rounded-full bg-cand px-3 py-1 text-[12px] font-extrabold text-white">
                Cute Solutions, Trichy
              </p>
              <h1 className="mt-4 max-w-[11ch] text-[clamp(2.15rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-ink">
                Who we are
              </h1>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-muted sm:text-[16px]">
                A pharma recruitment partner, founded in 2011 and serving
                clients and candidates across India.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CANDIDATE_LOGIN}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cand px-5 text-[14px] font-extrabold text-white shadow-[0_10px_22px_rgba(0,130,202,0.28)] transition-transform active:translate-y-px"
                >
                  Search as a Candidate
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border-2 border-accent bg-accent-light px-5 text-[14px] font-extrabold text-accent-dark transition-transform active:translate-y-px"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <div>
              <ul className="flex flex-wrap gap-2">
                {PORTFOLIO.values.map((value, i) => (
                  <li
                    key={value}
                    className={`rounded-full px-3 py-1 text-[12px] font-extrabold ${VALUE_TONES[i]}`}
                  >
                    {value}
                  </li>
                ))}
              </ul>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-4">
                {PORTFOLIO_STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`rounded-[14px] px-3 py-2.5 ${THEMES[i].soft}`}
                  >
                    <dd className={`text-[1.25rem] font-extrabold tracking-tight sm:text-[1.35rem] ${THEMES[i].text}`}>
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-[11px] font-semibold leading-snug text-muted">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-cand-light sm:min-h-[340px] lg:min-h-full">
            <Image
              src="/portfolio/handshake-office.jpg"
              alt="Two professionals shaking hands across an office desk"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 740px"
              className="object-cover object-[center_42%]"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 md:px-8 md:py-10">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_16px_40px_rgba(18,50,74,0.06)] lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="relative min-h-[240px] sm:min-h-[320px] lg:min-h-[420px]">
            <Image
              src="/portfolio/clinic-consult.jpg"
              alt="A doctor consulting a patient across a clinic desk"
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover object-left"
            />
          </Reveal>
          <Reveal
            delay={0.05}
            className="flex flex-col justify-center bg-[linear-gradient(180deg,#fff8f1_0%,#ffffff_70%)] px-5 py-7 sm:px-8 sm:py-9"
          >
            <SectionLabel>Since {PORTFOLIO.founded}</SectionLabel>
            <h2 className="mt-2 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold leading-tight tracking-tight text-ink">
              About us and our journey
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Cute Solutions is headquartered in Trichy and services pan India
              hiring. The team brings talent acquisition experience focused only
              on pharmaceutical segments and verticals.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Candidates use CutePharmaJobs to search and apply. Employers work
              with the same team for mandates, screening, and closures.
            </p>
            <p className="mt-5 rounded-[14px] border-l-4 border-accent bg-accent-light px-4 py-3 text-[14px] font-semibold leading-relaxed text-ink">
              Sales and marketing hiring, from Medical Representative to VP,
              has been the core of this work since 2011.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#0069a8_0%,#0082ca_55%,#17a2b8_100%)] px-4 py-10 text-white sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-extrabold text-white/75">
                How we work
              </p>
              <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight">
                Our philosophy
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-white/85">
              Every mandate has to work for the client, the candidate, and the
              long-term relationship.
            </p>
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {PHILOSOPHY.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.04}
                className="rounded-[18px] border border-white/15 bg-white/10 px-5 py-5 backdrop-blur-sm"
              >
                <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-extrabold text-white ${THEMES[i].bar}`}>
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/85">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>What we do best</SectionLabel>
              <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold leading-tight tracking-tight text-ink">
                Core strength
              </h2>
            </div>
            <p className="max-w-[42ch] text-[14px] leading-relaxed text-muted">
              Fifteen years in the market, with repeat work from more than 25
              clients.
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((item, i) => {
              const theme = THEMES[i];
              const Icon = STRENGTH_ICONS[i];
              return (
                <Reveal
                  key={item.title}
                  delay={i * 0.03}
                  className={`overflow-hidden rounded-[18px] border bg-white shadow-[0_10px_24px_rgba(18,50,74,0.05)] ${theme.border}`}
                >
                  <div className={`h-1.5 ${theme.bar}`} />
                  <div className="px-4 py-4">
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${theme.icon}`}>
                      <Icon weight="bold" className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 text-[15px] font-extrabold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>Where we hire</SectionLabel>
              <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight text-ink">
                Pan India coverage
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-muted">
              A pan India team supports western, southern, northern, and eastern
              requirements.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COVERAGE.map((item, i) => {
              const theme = THEMES[i];
              const Icon = COVERAGE_ICONS[i];
              return (
                <div
                  key={item.region}
                  className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_12px_28px_rgba(18,50,74,0.08)]"
                >
                  <div className={`flex items-center justify-between px-4 py-3 text-white ${theme.panel}`}>
                    <p className="text-[1.35rem] font-extrabold tracking-tight">
                      {item.region}
                    </p>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                      <Icon weight="bold" className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="flex-1 px-4 py-3 text-[13px] leading-relaxed text-ink">
                    {item.places}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-10 text-white sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>The market we serve</SectionLabel>
          <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight">
            The pharma industry we hire for
          </h2>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {INDUSTRY_FIGURES.map((item, i) => (
              <div
                key={item.label}
                className="rounded-[16px] border border-white/10 bg-white/5 px-4 py-4"
              >
                <dd className={`text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold tracking-tight ${i % 2 === 0 ? "text-[#7ec8f0]" : "text-[#ffb15a]"}`}>
                  {item.value}
                </dd>
                <dt className="mt-1 text-[12px] font-semibold text-white/70">
                  {item.label}
                </dt>
              </div>
            ))}
          </dl>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {INDUSTRY_POINTS.map((item, i) => {
              const theme = THEMES[i];
              const Icon = INDUSTRY_ICONS[i];
              return (
                <div
                  key={item.title}
                  className="rounded-[16px] bg-white px-4 py-4 text-ink"
                >
                  <div className="flex items-center gap-2">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${theme.icon}`}>
                      <Icon weight="bold" className="h-4 w-4" />
                    </span>
                    <h3 className="text-[15px] font-extrabold">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>From vacancy to joining</SectionLabel>
              <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight text-ink">
                How a placement moves
              </h2>
            </div>
            <p className="max-w-[48ch] text-[14px] leading-relaxed text-muted">
              The right candidate for the right position, with support after
              joining.
            </p>
          </div>
          <ol className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {PLACEMENT_STEPS.map((step, i) => {
              const theme = THEMES[i % THEMES.length];
              return (
                <Reveal
                  key={step.title}
                  delay={i * 0.03}
                  className={`rounded-[16px] border px-4 py-4 ${theme.border} ${theme.soft}`}
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-extrabold text-white ${theme.bar}`}>
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-[14px] font-extrabold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>Sales line we place</SectionLabel>
          <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight text-ink">
            Field roles we know well
          </h2>
          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {FIELD_ROLES.map((role, i) => {
              const theme = THEMES[i];
              const Icon = ROLE_ICONS[i];
              return (
                <Reveal
                  key={role.title}
                  className={`overflow-hidden rounded-[18px] border bg-white ${theme.border}`}
                >
                  <div className={`flex items-center gap-2 px-4 py-3 text-white ${theme.panel}`}>
                    <Icon weight="bold" className="h-4 w-4" />
                    <h3 className="text-[15px] font-extrabold">{role.title}</h3>
                  </div>
                  <ul className="space-y-2 px-4 py-4">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] leading-relaxed text-muted"
                      >
                        <CheckCircle
                          weight="fill"
                          className={`mt-0.5 h-4 w-4 shrink-0 ${theme.text}`}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[18px] bg-cand px-4 py-4 text-white sm:px-5">
              <h3 className="text-[15px] font-extrabold">
                What decides a closure
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/85">
                Profiles are reviewed against the same practical filters used on
                pharma sales mandates.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {CLOSURE_FACTORS.map((factor) => (
                  <li
                    key={factor}
                    className="rounded-full bg-white px-3 py-1 text-[12px] font-extrabold text-cand"
                  >
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[18px] bg-emp-dark px-4 py-4 text-white sm:px-5">
              <h3 className="text-[15px] font-extrabold">
                What candidates can expect
              </h3>
              <ul className="mt-3 space-y-2">
                {CANDIDATE_EXPECTATIONS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-[13px] leading-relaxed text-white/90"
                  >
                    <CheckCircle
                      weight="fill"
                      className="mt-0.5 h-4 w-4 shrink-0 text-white"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>Specialty hiring</SectionLabel>
              <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight text-ink">
                Therapies and specialties
              </h2>
            </div>
            <p className="max-w-[46ch] text-[14px] leading-relaxed text-muted">
              Sales hiring often depends on therapy background. These are the
              specialties covered in our mandates.
            </p>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {THERAPIES.map((item, i) => {
              const theme = THEMES[i % THEMES.length];
              return (
                <li
                  key={item.name}
                  className={`rounded-[12px] border px-3 py-2.5 ${theme.border} ${theme.soft}`}
                >
                  <p className={`text-[13px] font-extrabold ${theme.text}`}>
                    {item.name}
                  </p>
                  <p className="text-[12px] font-semibold text-muted">{item.note}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>Indicative market bands</SectionLabel>
          <h2 className="mt-1 text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold tracking-tight text-ink">
            Sales age and CTC bands
          </h2>
          <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-muted">
            Indicative market bands used for pharma sales roles. CTC means cost
            to company, the annual salary package.
          </p>
          <div className="mt-5 overflow-hidden rounded-[18px] border border-cand/20 bg-white shadow-[0_12px_28px_rgba(0,130,202,0.08)]">
            <div className="hidden grid-cols-[140px_1fr_160px] bg-cand px-4 py-2.5 text-[12px] font-extrabold text-white sm:grid">
              <span>Role</span>
              <span>CTC</span>
              <span className="text-right">Age band</span>
            </div>
            <ol>
              {CTC_BANDS.map((band, i) => (
                <li
                  key={band.role}
                  className={`grid items-baseline gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-[140px_1fr_160px] sm:gap-2 ${i % 2 === 1 ? "bg-cand-light/60" : "bg-white"}`}
                >
                  <p className="text-[14px] font-extrabold text-ink">
                    {band.role}
                  </p>
                  <p className="text-[1.15rem] font-extrabold tracking-tight text-cand">
                    {band.ctc}
                  </p>
                  <p className="text-[13px] font-semibold text-muted sm:text-right">
                    {band.age}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>Client work</SectionLabel>
          <h2 className="mt-1 max-w-[28ch] text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold leading-tight tracking-tight text-ink">
            Companies we have onboarded candidates with
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {CLIENT_LOGOS.map((logo, i) => (
              <li
                key={logo.name}
                className={`flex h-28 items-center justify-center overflow-hidden rounded-[14px] px-3 ${
                  logo.dark ? "bg-ink" : `border ${THEMES[i % THEMES.length].border} bg-white`
                }`}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={220}
                  height={96}
                  className="max-h-[72px] w-auto max-w-full object-contain"
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] leading-6 text-muted">
            {CLIENT_NAMES.join(", ")}
          </p>
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-24 px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="mt-1 max-w-[22ch] text-[clamp(1.45rem,2.6vw,2.05rem)] font-extrabold leading-tight tracking-tight text-ink">
            What hiring teams say
          </h2>
          <TestimonialRail />
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 md:px-8 md:py-12">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[24px] shadow-[0_18px_44px_rgba(0,105,168,0.14)] lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="bg-[linear-gradient(135deg,#0069a8_0%,#0082ca_70%)] px-5 py-8 text-white sm:px-8 sm:py-9">
            <h2 className="max-w-[16ch] text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold leading-tight">
              {PORTFOLIO.mantra}
            </h2>
            <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-white/90">
              Search openings as a candidate, or talk to the Trichy team about a
              hiring mandate.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={CANDIDATE_LOGIN}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-[14px] font-extrabold text-cand"
              >
                Search as a Candidate
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/50 px-5 text-[14px] font-extrabold text-white"
              >
                Contact us
              </Link>
            </div>
          </Reveal>
          <Reveal className="bg-accent px-5 py-8 text-white sm:px-7 sm:py-9">
            <h3 className="text-lg font-extrabold">
              Hiring for a pharma team?
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/90">
              Employers post vacancies from a separate portal. Candidates should
              stay on candidate login.
            </p>
            <a
              href={EMPLOYER_LOGIN}
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[14px] font-extrabold text-accent-dark"
            >
              <Briefcase weight="bold" className="h-4 w-4" />
              Employer login
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
