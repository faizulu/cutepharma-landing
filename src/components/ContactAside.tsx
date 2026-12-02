"use client";

import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react";

const ITEMS = [
  {
    icon: EnvelopeSimple,
    label: "Email",
    body: (
      <a
        href="mailto:support@cutepharmajobs.com"
        className="mt-1 block text-[15px] font-semibold text-ink hover:text-cand"
      >
        support@cutepharmajobs.com
      </a>
    ),
  },
  {
    icon: Phone,
    label: "Support",
    body: (
      <p className="mt-1 text-[15px] font-semibold text-ink">
        Candidate and employer helpdesk
      </p>
    ),
  },
  {
    icon: MapPin,
    label: "Location",
    body: (
      <p className="mt-1 text-[15px] font-semibold text-ink">
        Serving pharmacy talent across India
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
