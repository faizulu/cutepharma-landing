"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  ChalkboardTeacher,
  Factory,
  GlobeHemisphereEast,
  GraduationCap,
  Handshake,
  Heartbeat,
  Package,
  PawPrint,
  ShieldCheck,
  Truck,
  Users,
  UsersThree,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import {
  JOB_CATEGORIES,
  candidateRegisterForRole,
} from "@/lib/constants";

const ICONS: Record<string, Icon> = {
  sales: Handshake,
  pmt: Briefcase,
  "medical-affairs": Heartbeat,
  training: ChalkboardTeacher,
  "qa-qc": ShieldCheck,
  "supply-chain": Truck,
  "animal-health": PawPrint,
  "business-development": UsersThree,
  "hr-admin": Users,
  international: GlobeHemisphereEast,
  manufacturing: Factory,
  "regulatory-affairs": Package,
};

const THEMES = [
  {
    name: "blue",
    card: "border-cand/40 bg-gradient-to-br from-[#dff3ff] via-white to-white hover:border-cand hover:shadow-[0_16px_40px_rgba(0,130,202,0.22)]",
    bar: "bg-gradient-to-r from-cand to-[#35b4f0]",
    icon: "bg-cand text-white shadow-[0_8px_18px_rgba(0,130,202,0.35)]",
    badge: "bg-cand text-white",
    cta: "text-cand",
  },
  {
    name: "orange",
    card: "border-accent/40 bg-gradient-to-br from-[#ffe8d4] via-white to-white hover:border-accent hover:shadow-[0_16px_40px_rgba(255,121,0,0.22)]",
    bar: "bg-gradient-to-r from-accent to-[#ffb347]",
    icon: "bg-accent text-white shadow-[0_8px_18px_rgba(255,121,0,0.35)]",
    badge: "bg-accent text-white",
    cta: "text-accent-dark",
  },
  {
    name: "teal",
    card: "border-teal/40 bg-gradient-to-br from-[#d8f5fa] via-white to-white hover:border-teal hover:shadow-[0_16px_40px_rgba(23,162,184,0.22)]",
    bar: "bg-gradient-to-r from-teal to-[#4fd0e4]",
    icon: "bg-teal text-white shadow-[0_8px_18px_rgba(23,162,184,0.35)]",
    badge: "bg-teal text-white",
    cta: "text-teal-dark",
  },
  {
    name: "green",
    card: "border-emp/40 bg-gradient-to-br from-[#e2f9e0] via-white to-white hover:border-emp hover:shadow-[0_16px_40px_rgba(77,194,71,0.22)]",
    bar: "bg-gradient-to-r from-emp to-[#8be07f]",
    icon: "bg-emp text-white shadow-[0_8px_18px_rgba(77,194,71,0.35)]",
    badge: "bg-emp text-white",
    cta: "text-emp-dark",
  },
] as const;

export function JobCategories() {
  const reduce = useReducedMotion();

  return (
    <section
      id="job-roles"
      className="relative overflow-hidden border-t border-line bg-[linear-gradient(180deg,#ffffff_0%,#f4f9fc_100%)] px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,121,0,0.12)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,130,202,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="mb-2 inline-flex rounded-full bg-accent px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
            Job categories
          </p>
          <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
            Choose your job function
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Tap a function to open candidate registration. You will not be sent
            to the employer portal.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {JOB_CATEGORIES.map((job, i) => {
            const Icon = ICONS[job.id] ?? GraduationCap;
            const theme = THEMES[i % THEMES.length];

            return (
              <motion.li
                key={job.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: reduce ? 0 : Math.min(i * 0.04, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <a
                  href={candidateRegisterForRole(job.id)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[18px] border-2 p-4 pt-5 transition-all active:scale-[0.99] md:p-5 ${theme.card}`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-1.5 ${theme.bar}`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${theme.icon}`}
                    >
                      <Icon weight="bold" className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide ${theme.badge}`}
                    >
                      {job.short}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[15px] font-extrabold tracking-tight text-ink md:text-base">
                      {job.label} Jobs
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-snug text-muted">
                      {job.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {job.roles.map((role) => (
                        <li
                          key={role}
                          className="rounded-full border border-line bg-white/80 px-2.5 py-1 text-[11px] font-semibold leading-snug text-ink"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span
                    className={`mt-5 inline-flex items-center gap-1.5 text-[13px] font-extrabold ${theme.cta}`}
                  >
                    Register as candidate
                    <ArrowRight
                      weight="bold"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
