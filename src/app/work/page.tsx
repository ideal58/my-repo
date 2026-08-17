import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { caseStudies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work — Alrwyt Alwash",
  description:
    "Case studies from Alrwyt Alwash — how our AI-powered growth strategies transformed brands across healthcare, eCommerce, tourism and more.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our creative showcase"
        title="Work that speaks for itself"
        subtitle="The proof is in the results. Explore how we've helped ambitious brands grow their leads, revenue and reputation."
      />

      <section className="bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((c, i) => (
              <Reveal
                key={c.slug}
                delay={(i % 2) * 90}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-800"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-700">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {c.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{c.name}</h3>
                    <p className="mt-1.5 text-sm text-white/60">{c.description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-white/10 bg-ink-800 p-10 text-center">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Your project could be next.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/60">
              Let&apos;s talk about your goals and build a growth plan that delivers
              measurable results.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
