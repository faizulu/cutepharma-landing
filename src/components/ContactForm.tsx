"use client";

import { FormEvent, useState } from "react";
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject || "Website enquiry"}`,
      "",
      message,
    ].join("\n");

    const mailto = `mailto:support@cutepharmajobs.com?subject=${encodeURIComponent(
      subject || "CutePharmaJobs enquiry",
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus("sent");
    form.reset();
  }

  if (status === "sent") {
    return (
      <div className="rounded-[16px] border border-cand-light bg-[linear-gradient(160deg,#eff6ff_0%,#ffffff_70%)] p-6 text-center sm:p-8">
        <CheckCircle weight="fill" className="mx-auto h-10 w-10 text-cand" />
        <h3 className="mt-3 text-lg font-extrabold text-ink">Message ready</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-muted">
          Your email app should open with the enquiry filled in. If it did not,
          write to{" "}
          <a
            href="mailto:support@cutepharmajobs.com"
            className="font-semibold text-cand underline-offset-2 hover:underline"
          >
            support@cutepharmajobs.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 inline-flex h-11 items-center justify-center rounded-xl border border-line bg-white px-5 text-[14px] font-bold text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-[13px] font-bold text-ink">Full name</span>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink outline-none placeholder:text-faint focus:border-cand focus:ring-2 focus:ring-cand-light"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-[13px] font-bold text-ink">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink outline-none placeholder:text-faint focus:border-cand focus:ring-2 focus:ring-cand-light"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-[13px] font-bold text-ink">Subject</span>
        <input
          name="subject"
          type="text"
          placeholder="How can we help?"
          className="h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink outline-none placeholder:text-faint focus:border-cand focus:ring-2 focus:ring-cand-light"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-[13px] font-bold text-ink">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your enquiry"
          className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink outline-none placeholder:text-faint focus:border-cand focus:ring-2 focus:ring-cand-light"
        />
      </label>

      {status === "error" ? (
        <p className="text-[13px] font-semibold text-red-600" role="alert">
          Please fill in your name, email, and message.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-cand to-cand-dark px-5 text-[15px] font-bold text-white shadow-[0_10px_28px_rgba(37,99,235,0.32)] transition-transform active:scale-[0.98] disabled:opacity-70 sm:w-auto sm:min-w-[200px]"
      >
        <PaperPlaneTilt weight="bold" className="h-4 w-4" />
        {status === "sending" ? "Opening email..." : "Send message"}
      </button>
    </form>
  );
}
