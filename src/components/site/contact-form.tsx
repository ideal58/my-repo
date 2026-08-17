"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  function update(k: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New enquiry from ${form.name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-primary/70";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/60">Name</label>
          <input required value={form.name} onChange={update("name")} placeholder="Your name" className={field} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/60">Email</label>
          <input required type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" className={field} />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-white/60">Company</label>
        <input value={form.company} onChange={update("company")} placeholder="Your company" className={field} />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-white/60">How can we help?</label>
        <textarea required value={form.message} onChange={update("message")} rows={5} placeholder="Tell us about your goals…" className={field} />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] sm:w-auto"
      >
        Send message <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
