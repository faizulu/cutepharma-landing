"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Buildings,
  Briefcase,
  MapPin,
  Smiley,
} from "@phosphor-icons/react";
import { STATS } from "@/lib/constants";

const THEMES = [
  {
    icon: MapPin,
    panel: "bg-gradient-to-br from-cand to-cand-dark",
    glow: "shadow-[0_12px_28px_rgba(0,130,202,0.28)]",
  },
  {
    icon: Briefcase,
    panel: "bg-gradient-to-br from-accent to-accent-dark",
    glow: "shadow-[0_12px_28px_rgba(255,121,0,0.28)]",
  },
  {
    icon: Buildings,
    panel: "bg-gradient-to-br from-teal to-teal-dark",
    glow: "shadow-[0_12px_28px_rgba(23,162,184,0.28)]",
  },
  {
    icon: Smiley,
    panel: "bg-gradient-to-br from-emp to-emp-dark",
    glow: "shadow-[0_12px_28px_rgba(77,194,71,0.28)]",
  },
] as const;

export function StatsStrip() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y border-line bg-[linear-gradient(180deg,#eef7fc_0%,#ffffff_100%)] px-4 py-8 sm:px-6 sm:py-10 md:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cand/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-5 text-center sm:mb-6 sm:text-left">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-accent sm:text-[12px]">
            Why candidates trust us
          </p>
          <h2 className="mt-1 text-[1.15rem] font-extrabold tracking-tight text-ink sm:text-xl">
            Pharma hiring numbers that matter
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5">
          {STATS.map((stat, i) => {
            const theme = THEMES[i % THEMES.length];
            const Icon = theme.icon;

            return (
              <motion.article
                key={stat.label}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.4,
                  delay: reduce ? 0 : i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative overflow-hidden rounded-2xl ${theme.panel} ${theme.glow} px-3.5 py-4 text-white sm:px-5 sm:py-6`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/15"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -bottom-6 -left-3 h-16 w-16 rounded-full bg-black/10"
                />

                <div className="relative z-10 flex flex-col items-start gap-2 sm:gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 sm:h-10 sm:w-10 sm:rounded-xl">
                    <Icon weight="bold" className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="text-[1.55rem] font-extrabold leading-none tracking-tight sm:text-[2rem] md:text-[2.15rem]">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-bold leading-snug text-white/90 sm:text-[13px]">
                    {stat.label}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
