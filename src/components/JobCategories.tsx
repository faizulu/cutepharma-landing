"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Buildings,
  ClipboardText,
  GlobeHemisphereEast,
  GraduationCap,
  Handshake,
  MagnifyingGlass,
  MapPin,
  ShieldCheck,
  Storefront,
  UsersThree,
  Briefcase,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import {
  JOB_CATEGORIES,
  candidateRegisterForRole,
} from "@/lib/constants";

const ICONS: Record<string, Icon> = {
  "medical-representative": Handshake,
  "area-business-manager": MapPin,
  "regional-sales-manager": UsersThree,
  "zonal-sales-manager": Buildings,
  "national-sales-manager": Storefront,
  "product-manager": ClipboardText,
  "qa-qc-regulatory": ShieldCheck,
  "sales-admin-distribution": MagnifyingGlass,
  "gm-avp-vp": Briefcase,
  international: GlobeHemisphereEast,
  others: GraduationCap,
};

export function JobCategories() {
  const reduce = useReducedMotion();

  return (
    <section
      id="job-roles"
      className="relative border-t border-line bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 max-w-2xl md:mb-10">
          <h2 className="text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
            Choose your job category
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Tap a role to open candidate registration. You will not be sent to
            the employer portal.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {JOB_CATEGORIES.map((job, i) => {
            const Icon = ICONS[job.id] ?? GraduationCap;
            const featured = i < 5;

            return (
              <motion.li
                key={job.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : Math.min(i * 0.04, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={featured && i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <a
                  href={candidateRegisterForRole(job.id)}
                  className={`group flex h-full flex-col justify-between rounded-[16px] border p-4 transition-all active:scale-[0.99] md:p-5 ${
                    featured
                      ? "border-cand-light bg-[linear-gradient(160deg,#eff6ff_0%,#ffffff_55%)] hover:border-cand hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)]"
                      : "border-line bg-page hover:border-cand-light hover:bg-white hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        featured
                          ? "bg-white text-cand shadow-sm ring-1 ring-cand-light"
                          : "bg-white text-cand ring-1 ring-line"
                      }`}
                    >
                      <Icon weight="duotone" className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-cand ring-1 ring-cand-light">
                      {job.short}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[15px] font-extrabold tracking-tight text-ink md:text-base">
                      {job.label} Jobs
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-muted">
                      {job.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-cand">
                    Register as candidate
                    <ArrowRight
                      weight="bold"
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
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
