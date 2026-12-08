"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm({ successEmail }: { successEmail: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      org: formData.get("org") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to submit form");
      }

      setStatus("success");
    } catch (err: any) {
      console.error("Form submit error:", err);
      setErrorMessage(err?.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-paper p-8 text-center shadow-soft">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-deep text-[#EAF1EE]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <h3 className="mt-4 font-display text-xl font-medium text-teal-deep">
          Message sent
        </h3>
        <p className="mt-2 text-[15px] text-ink-soft">
          Thanks for reaching out — our team will get back to you at <strong>{successEmail}</strong> shortly.
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setErrorMessage("");
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-sm border border-line px-5 py-2.5 text-sm font-semibold text-teal-deep transition-all duration-300 hover:border-teal-mid hover:bg-bg-soft"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-line bg-paper p-8 shadow-soft"
    >
      {status === "error" && (
        <div className="mb-6 rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">Unable to send message</p>
          <p className="mt-1">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-ink">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Doe"
            className="w-full border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-teal-mid"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="org" className="mb-1.5 block text-[13px] font-medium text-ink">
            Organisation
          </label>
          <input
            id="org"
            name="org"
            type="text"
            placeholder="City Care Hospital"
            className="w-full border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-teal-mid"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            className="w-full border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-teal-mid"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="mb-1.5 block text-[13px] font-medium text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            className="w-full border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-teal-mid"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-ink">
            How can we help? *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us a bit about your organisation and what you're looking for."
            className="w-full resize-none border border-line bg-bg px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-teal-mid"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex items-center gap-2 rounded-sm bg-teal-deep px-6 py-3 text-sm font-semibold text-[#F3F6F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-mid hover:shadow-[0_14px_26px_-14px_rgba(14,59,54,0.55)] disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
        {status !== "submitting" && (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current transition-transform duration-300 group-hover:translate-x-1" fill="none" strokeWidth={2} strokeLinecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        )}
      </button>
    </form>
  );
}
