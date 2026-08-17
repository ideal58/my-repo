import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ContactForm } from "@/components/site/contact-form";
import { site, locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Alrwyt Alwash",
  description:
    "Book a free discovery call with Alrwyt Alwash. Let's talk about growing your leads and revenue — no result, no payment.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Let's talk"
        title="Book a free discovery call"
        subtitle="Tell us where you want to grow. We'll audit your presence and show you exactly how we'd get you there — no obligation."
      />

      <section className="bg-ink pb-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-white">Get in touch</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Prefer to reach out directly? We usually reply within one business
              day.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${site.phone}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-800 p-5 transition-colors hover:border-primary/50"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/50">Call us</span>
                  <span className="block text-sm font-semibold text-white">{site.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-800 p-5 transition-colors hover:border-primary/50"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/50">WhatsApp</span>
                  <span className="block text-sm font-semibold text-white">Chat with us instantly</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-800 p-5 transition-colors hover:border-primary/50"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-white/50">Email</span>
                  <span className="block text-sm font-semibold text-white">{site.email}</span>
                </span>
              </a>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Our locations
              </p>
              <ul className="mt-4 space-y-3">
                {locations.map((l) => (
                  <li key={l.city} className="flex items-center gap-3 text-sm text-white/75">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-medium text-white">{l.city}</span>
                    <span className="text-white/45">{l.country}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-ink-800 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">Send us a message</h2>
            <p className="mt-1.5 text-sm text-white/55">
              Fill in the form and we&apos;ll get back to you shortly.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
