"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  CANDIDATE_REGISTER,
  POPULAR_COMPANIES,
  POPULAR_POSITIONS,
} from "@/lib/constants";

export function MarketInsights() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-line bg-page px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          Popular positions and companies
        </h2>
        <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
          Based on how pharma hiring works across India: Medical Rep, ASM, RSM,
          ZSM and leadership roles with leading companies.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[16px] border border-line bg-white p-5 sm:p-7"
          >
            <h3 className="text-lg font-extrabold text-ink">Popular positions</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {POPULAR_POSITIONS.map((role) => (
                <li key={role}>
                  <a
                    href={CANDIDATE_REGISTER}
                    className="block rounded-xl border border-line bg-page px-3.5 py-3 text-[13px] font-semibold text-ink transition-colors hover:border-cand-light hover:text-cand sm:text-[14px]"
                  >
                    {role}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[16px] border border-line bg-white p-5 sm:p-7"
          >
            <h3 className="text-lg font-extrabold text-ink">Popular companies</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2">
              {POPULAR_COMPANIES.map((company) => (
                <li
                  key={company}
                  className="rounded-xl border border-line bg-page px-3.5 py-3 text-[13px] font-semibold text-ink sm:text-[14px]"
                >
                  {company}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              Plus many more recruiters posting Medical Rep, Area Sales Manager,
              Regional, Zonal and National roles across India.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
