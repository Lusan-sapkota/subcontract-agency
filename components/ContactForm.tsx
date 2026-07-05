"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, string> = {};
    data.forEach((v, k) => {
      payload[k] = typeof v === "string" ? v : "";
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("success");
        setMessage(
          "Thanks — we received your brief. We'll get back to you within one business day.",
        );
        form.reset();
      } else {
        setStatus("error");
        setMessage(
          json.message || "Something went wrong. Please try again in a moment.",
        );
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const disabled = status === "submitting";

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {/* Honeypot — must remain empty. Hidden from humans + screen readers. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_website">Company website (leave blank)</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-stone-700">
            Your name <span className="text-[var(--color-brand)]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Jane Doe"
            className="field"
          />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-stone-700">
            Email <span className="text-[var(--color-brand)]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="jane@company.com"
            className="field"
          />
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="company" className="text-sm font-medium text-stone-700">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          maxLength={160}
          autoComplete="organization"
          placeholder="Optional"
          className="field"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="grid gap-1.5">
          <label htmlFor="projectType" className="text-sm font-medium text-stone-700">
            Project type
          </label>
          <select id="projectType" name="projectType" className="field" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            <option>Web app</option>
            <option>Mobile app</option>
            <option>E-commerce</option>
            <option>Cloud / DevOps</option>
            <option>AI / Data</option>
            <option>Other</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="budget" className="text-sm font-medium text-stone-700">
            Budget
          </label>
          <select id="budget" name="budget" className="field" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            <option>&lt; $10k</option>
            <option>$10k – $50k</option>
            <option>$50k – $150k</option>
            <option>$150k+</option>
            <option>Not sure</option>
          </select>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="timeline" className="text-sm font-medium text-stone-700">
            Timeline
          </label>
          <select id="timeline" name="timeline" className="field" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            <option>ASAP</option>
            <option>1 – 3 months</option>
            <option>3 – 6 months</option>
            <option>6+ months</option>
          </select>
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-stone-700">
          Tell us about the project{" "}
          <span className="text-[var(--color-brand)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="What are you building, who is it for, and what does success look like?"
          className="field resize-y"
        />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone-500">
          By submitting, you agree to be contacted about your project. We never
          share your details.
        </p>
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-brand)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-brand-2)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send brief"}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-4 py-3 text-sm ${
            status === "success"
              ? "border-[var(--color-leaf)]/30 bg-[var(--color-leaf)]/10 text-[var(--color-leaf)]"
              : "border-[var(--color-brand)]/30 bg-[var(--color-brand)]/10 text-[var(--color-brand)]"
          }`}
        >
          {message}
        </div>
      )}
    </form>
  );
}
