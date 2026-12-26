"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight, Quotes } from "@phosphor-icons/react";
import { TESTIMONIALS } from "@/lib/portfolio";

const TONES = [
  { bar: "bg-cand", icon: "bg-cand text-white", text: "text-cand", border: "border-cand/25" },
  { bar: "bg-accent", icon: "bg-accent text-white", text: "text-accent-dark", border: "border-accent/30" },
  { bar: "bg-teal", icon: "bg-teal text-white", text: "text-teal-dark", border: "border-teal/30" },
  { bar: "bg-emp", icon: "bg-emp text-white", text: "text-emp-dark", border: "border-emp/30" },
] as const;

export function HomeTestimonials() {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollByCard = (dir: 1 | -1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector("figure");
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
  const scrollByCardRef = useRef(scrollByCard);

  useEffect(() => {
    scrollByCardRef.current = scrollByCard;
  });

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => scrollByCardRef.current(1), 4200);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  return (
    <section className="border-t border-line bg-white px-4 py-12 sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[12px] font-extrabold tracking-wide text-accent">Testimonials</p>
            <h2 className="mt-1 text-[clamp(1.4rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
              What hiring teams say
            </h2>
            <p className="mt-2 max-w-[54ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
              HR leaders who have hired with Cute Pharma Solutions.
            </p>
          </div>
          <Link
            href="/portfolio#testimonials"
            className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl border border-cand/30 bg-cand-light px-4 text-[14px] font-extrabold text-cand"
          >
            See all testimonials
            <ArrowRight weight="bold" className="h-4 w-4" />
          </Link>
        </div>

        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Hiring team testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-8 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:thin]"
        >
          {TESTIMONIALS.map((item, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <figure
                key={item.name}
                className={`flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[16px] border bg-white shadow-[0_12px_28px_rgba(18,50,74,0.06)] sm:w-[360px] lg:w-[420px] ${tone.border}`}
              >
                <div className={`h-1.5 shrink-0 ${tone.bar}`} />
                <div className="flex min-h-0 flex-1 flex-col p-5">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${tone.icon}`}>
                    <Quotes weight="fill" className="h-4 w-4" />
                  </span>
                  <blockquote className="mt-4 text-[14.5px] leading-relaxed text-ink">
                    <p className="line-clamp-6">{item.quote.join(" ")}</p>
                  </blockquote>
                  <Link
                    href="/portfolio#testimonials"
                    className={`mt-3 inline-flex items-center gap-1 self-start text-[13px] font-extrabold ${tone.text}`}
                  >
                    Read full testimonial
                    <ArrowRight weight="bold" className="h-3.5 w-3.5" />
                  </Link>
                  <figcaption className="mt-auto flex shrink-0 items-center gap-3 border-t border-line pt-4">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-extrabold text-ink">{item.name}</p>
                      <p className="line-clamp-2 text-[12px] leading-snug text-muted">{item.role}</p>
                      {item.company ? (
                        <p className={`truncate text-[12px] font-bold ${tone.text}`}>{item.company}</p>
                      ) : null}
                    </div>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
