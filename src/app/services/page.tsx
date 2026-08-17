import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { services, processSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Alrwyt Alwash",
  description:
    "SEO, paid media, web development, AI integration and more. One partner for every channel that grows your leads and revenue in Dubai and the UAE.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="What we do"
        title="Services that drive real results"
        subtitle="From search to social to smart automation — we build and run the full growth engine so you can focus on your business."
      />

      <section className="bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                key={s.slug}
                delay={(i % 3) * 70}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-ink-800 p-6 transition-all hover:-translate-y-1 hover:border-primary/60"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary/80">
                    {s.label}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {s.description}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white"
                >
                  Get started
                  <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              A simple, proven process
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <Reveal
                key={step.no}
                delay={i * 90}
                className="rounded-2xl border border-stone-200 bg-white p-7"
              >
                <span className="text-5xl font-semibold text-stone-200">{step.no}</span>
                <h3 className="mt-3 text-xl font-semibold text-stone-900">{step.name}</h3>
                <p className="mt-1 text-sm font-medium text-stone-500">{step.heading}</p>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">{step.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              Book a free discovery call <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
