import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { stats, whyUs, locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Alrwyt Alwash",
  description:
    "Alrwyt Alwash is a Dubai-based AI digital marketing agency delivering results-driven growth for ambitious businesses across the UAE and beyond.",
};

const pillars = [
  {
    title: "Our Philosophy",
    body: "We believe marketing should be measured in outcomes — leads, customers and revenue — not vanity metrics. Everything we do ties back to your bottom line.",
  },
  {
    title: "Our Vision",
    body: "To be the region's most trusted AI-powered growth partner, setting the standard for what a modern digital agency can deliver for its clients.",
  },
  {
    title: "Our Mission",
    body: "To help ambitious businesses across Dubai and the UAE grow predictably through smart strategy, honest reporting and relentless optimisation.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About us"
        title="Results-driven growth, powered by AI"
        subtitle="We're a Dubai-based digital marketing agency on a mission to grow your business with smart funnels, proven strategy and a genuine partnership."
      />

      <section className="bg-ink pb-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-0 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-800 px-6 py-7 text-center">
              <p className="text-3xl font-semibold text-primary sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-white/55">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 90}
                className="rounded-2xl border border-stone-200 bg-white p-7"
              >
                <h3 className="text-xl font-semibold text-stone-900">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Why work with us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Experience that counts
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {whyUs.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 90}
                className="rounded-2xl border border-white/10 bg-ink-800 p-7"
              >
                <h3 className="text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{v.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
            <Reveal>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                One team, three locations
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Headquartered in Dubai with team members across Australia and
                Pakistan, we combine global talent with deep local market knowledge
                to serve clients around the clock.
              </p>
              <ul className="mt-6 space-y-3">
                {locations.map((l) => (
                  <li key={l.city} className="flex items-center gap-3 text-sm text-white/80">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-medium text-white">{l.city}</span>
                    <span className="text-white/50">{l.country}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                Work with us <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="/images/Team2.webp"
                alt="The Alrwyt Alwash team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
