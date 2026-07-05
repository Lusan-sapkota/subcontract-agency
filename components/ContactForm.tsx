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

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      
      if (res.ok) {
        setStatus("success");
        setMessage("Thanks! We'll be in touch within one business day.");
      } else {
        setStatus("error");
        setMessage("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-stone-700">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Doe"
            className="input"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-stone-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            className="input"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="company" className="text-sm font-medium text-stone-700">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="Optional"
          className="input"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="space-y-2">
          <label htmlFor="projectType" className="text-sm font-medium text-stone-700">
            Project type
          </label>
          <select id="projectType" name="projectType" className="input" defaultValue="">
            <option value="" disabled>Select...</option>
            <option>Web app</option>
            <option>Mobile app</option>
            <option>E-commerce</option>
            <option>Cloud / DevOps</option>
            <option>AI / Data</option>
            <option>Other</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="budget" className="text-sm font-medium text-stone-700">
            Budget
          </label>
          <select id="budget" name="budget" className="input" defaultValue="">
            <option value="" disabled>Select...</option>
            <option>Under NPR 100k</option>
            <option>NPR 100k – 500k</option>
            <option>NPR 500k – 1.5M</option>
            <option>NPR 1.5M – 5M</option>
            <option>NPR 5M – 15M</option>
            <option>NPR 15M – 50M</option>
            <option>NPR 50M+</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="timeline" className="text-sm font-medium text-stone-700">
            Timeline
          </label>
          <select id="timeline" name="timeline" className="input" defaultValue="">
            <option value="" disabled>Select...</option>
            <option>ASAP</option>
            <option>1 – 3 months</option>
            <option>3 – 6 months</option>
            <option>6+ months</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-stone-700">
          Tell us about the project
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="What are you building, who is it for, and what does success look like?"
          className="input resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3">
        <p className="text-xs text-stone-500">
          By submitting, you agree to be contacted about your project.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send brief"}
        </button>
      </div>

      {message && (
        <div
          className={status === "success" ? "flash-success" : "flash-error"}
          role={status === "success" ? "status" : "alert"}
        >
          {message}
        </div>
      )}
    </form>
  );
}
