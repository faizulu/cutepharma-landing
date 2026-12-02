"use client";

import {
  EnvelopeSimple,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SITE } from "@/lib/constants";

const ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    body: (
      <a
        href={SITE.phoneHref}
        className="mt-1 block text-[15px] font-semibold text-ink hover:text-cand"
      >
        {SITE.phone}
      </a>
    ),
  },
  {
    icon: EnvelopeSimple,
    label: "Email",
    body: (
      <a
        href={SITE.emailHref}
        className="mt-1 block break-all text-[15px] font-semibold text-ink hover:text-cand"
      >
        {SITE.email}
      </a>
    ),
  },
  {
    icon: WhatsappLogo,
    label: "WhatsApp",
    body: (
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 block text-[15px] font-semibold text-ink hover:text-cand"
      >
        Chat on WhatsApp
      </a>
    ),
  },
  {
    icon: MapPin,
    label: "Coverage",
    body: (
      <p className="mt-1 text-[15px] font-semibold text-ink">
        Pharma jobs across 450+ cities in India
      </p>
    ),
  },
];

export function ContactAside() {
  return (
    <aside className="space-y-3">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="rounded-[16px] border border-line bg-white p-5"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cand-light text-cand">
                <Icon weight="duotone" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[13px] font-bold text-faint">{item.label}</p>
                {item.body}
              </div>
            </div>
          </div>
        );
      })}
    </aside>
  );
}
