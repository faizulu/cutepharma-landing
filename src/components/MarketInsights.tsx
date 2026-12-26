"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Buildings,
  Flask,
  Megaphone,
  PawPrint,
  TrendUp,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import {
  CANDIDATE_REGISTER,
  POPULAR_COMPANIES,
  POPULAR_POSITIONS,
} from "@/lib/constants";

type Position = (typeof POPULAR_POSITIONS)[number];

const POSITION_GROUPS: readonly {
  title: string;
  note: string;
  icon: Icon;
  tone: string;
  chip: string;
  roles: readonly Position[];
  ladder?: boolean;
}[] = [
  {
    title: "Field sales ladder",
    note: "From first job to national head",
    icon: TrendUp,
    tone: "bg-cand text-white",
    chip: "border-cand/25 bg-cand-light text-cand",
    ladder: true,
    roles: [
      "Medical Representative",
      "Area Business Manager (ABM)",
      "Regional Sales Manager (RSM)",
      "Zonal Sales Manager (ZSM)",
      "National Sales Manager (NSM)",
    ],
  },
  {
    title: "Marketing and medical",
    note: "Brand and scientific roles",
    icon: Megaphone,
    tone: "bg-accent text-white",
    chip: "border-accent/30 bg-accent-light text-accent-dark",
    roles: ["Product Manager", "Medical Advisor"],
  },
  {
    title: "Business and animal health",
    note: "Growth and veterinary sales",
    icon: PawPrint,
    tone: "bg-teal text-white",
    chip: "border-teal/30 bg-[#e7f8fb] text-teal-dark",
    roles: [
      "Business Development Manager (BDM), Pharma",
      "Veterinary Medical Representative",
    ],
  },
  {
    title: "Quality, regulatory and plant",
    note: "Manufacturing and compliance",
    icon: Flask,
    tone: "bg-emp-dark text-white",
    chip: "border-emp/30 bg-emp-light text-emp-dark",
    roles: ["QA Executive", "Regulatory Affairs Executive", "Production Officer"],
  },
];

const COMPANY_LOGOS: Record<(typeof POPULAR_COMPANIES)[number], string> = {
  "Ajanta Pharma": "/companies/ajanta.png",
  "IPCA Labs": "/companies/ipca.png",
  "Centaur Pharma": "/companies/centaur.png",
  "Alembic Pharma": "/companies/alembic.png",
  "Cadila Pharma": "/companies/cadila.png",
  "Dr Reddy": "/companies/dr-reddys.png",
  "Glenmark Pharma": "/companies/glenmark.png",
  "Hetero Healthcare": "/companies/hetero.png",
  "Indoco Remedies": "/companies/indoco.png",
  "Novo Medisciences": "/companies/novo.png",
};

export function MarketInsights() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="border-t border-line bg-page px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-extrabold tracking-wide text-accent">
              Where candidates are hired
            </p>
            <h2 className="mt-1 text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
              Popular positions and companies
            </h2>
          </div>
          <p className="max-w-[56ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Openings across sales, product, medical affairs, quality, regulatory
            and plant functions with leading companies.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <motion.div
            {...fade()}
            className="flex flex-col rounded-[20px] border border-line bg-white p-5 shadow-[0_12px_28px_rgba(18,50,74,0.05)] sm:p-6"
          >
            <h3 className="text-lg font-extrabold text-ink">Popular positions</h3>
            <div className="mt-4 flex flex-1 flex-col divide-y divide-line">
              {POSITION_GROUPS.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <div key={group.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${group.tone}`}
                      >
                        <GroupIcon weight="bold" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[14px] font-extrabold leading-tight text-ink">
                          {group.title}
                        </p>
                        <p className="text-[12px] text-muted">{group.note}</p>
                      </div>
                    </div>
                    <ul className="mt-3 flex flex-wrap items-center gap-2">
                      {group.roles.map((role, i) => (
                        <li key={role} className="flex items-center gap-2">
                          <a
                            href={CANDIDATE_REGISTER}
                            className={`inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-transform hover:-translate-y-0.5 ${group.chip}`}
                          >
                            {group.ladder ? (
                              <span className="mr-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-extrabold">
                                {i + 1}
                              </span>
                            ) : null}
                            {role}
                          </a>
                          {group.ladder && i < group.roles.length - 1 ? (
                            <ArrowRight
                              weight="bold"
                              className="hidden h-3.5 w-3.5 text-muted sm:block"
                            />
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            {...fade(0.05)}
            className="flex flex-col rounded-[20px] border border-line bg-white p-5 shadow-[0_12px_28px_rgba(18,50,74,0.05)] sm:p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-ink">Popular companies</h3>
              <span className="flex items-center gap-1.5 rounded-full bg-cand-light px-3 py-1 text-[12px] font-extrabold text-cand">
                <Buildings weight="bold" className="h-3.5 w-3.5" />
                {POPULAR_COMPANIES.length}+ hiring
              </span>
            </div>
            <ul className="mt-4 grid flex-1 auto-rows-fr grid-cols-2 gap-2.5">
              {POPULAR_COMPANIES.map((company) => (
                <li
                  key={company}
                  className="flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-[14px] border border-line bg-page px-3 py-3"
                >
                  <span className="flex h-12 w-full items-center justify-center rounded-xl bg-white px-2">
                    <Image
                      src={COMPANY_LOGOS[company]}
                      alt={`${company} logo`}
                      width={180}
                      height={56}
                      className="max-h-10 w-auto max-w-full object-contain"
                    />
                  </span>
                  <span className="text-center text-[12px] font-bold leading-snug text-ink sm:text-[13px]">
                    {company}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-[14px] bg-accent-light px-4 py-3 text-[13px] leading-relaxed text-ink">
              Plus many more recruiters posting sales, PMT, QA, regulatory,
              manufacturing and international roles across India.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
