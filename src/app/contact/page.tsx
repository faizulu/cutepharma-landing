import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { ContactForm } from "@/components/ContactForm";
import { ContactAside } from "@/components/ContactAside";

export const metadata: Metadata = {
  title: "Contact – CutePharmaJobs",
  description:
    "Contact CutePharmaJobs for candidate support, employer questions, or partnership enquiries.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="px-4 py-10 sm:px-6 sm:py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-cand">
            Contact
          </p>
          <h1 className="mt-3 max-w-[20ch] text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-ink">
            We are here to help
          </h1>
          <p className="mt-4 max-w-[55ch] text-[15px] leading-relaxed text-muted sm:text-base">
            Need help searching sales, PMT, QA, regulatory or plant jobs,
            candidate registration, or posting employer vacancies? Call,
            WhatsApp, or send a message and our team will respond.
          </p>

          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <ContactAside />

            <div className="rounded-[16px] border border-line bg-white p-5 sm:p-7">
              <h2 className="text-lg font-extrabold text-ink">Send a message</h2>
              <p className="mt-1 text-[14px] text-muted">
                Fill in the form and we will get back to you.
              </p>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
