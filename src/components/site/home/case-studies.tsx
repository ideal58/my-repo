import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/lib/site";
import { Reveal } from "@/components/site/reveal";

export function CaseStudies() {
  return (
    <section className="section-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              How we helped others succeed
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
              Transforming brands with proven strategies
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-stone-900 px-5 py-2.5 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
          >
            All work <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {caseStudies.slice(0, 4).map((c, i) => (
            <Reveal
              key={c.slug}
              delay={(i % 2) * 90}
              className="group overflow-hidden rounded-3xl border border-stone-200 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-stone-800 backdrop-blur">
                  {c.category}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <h3 className="text-lg font-semibold text-stone-900">{c.name}</h3>
                  <p className="mt-1.5 text-sm text-stone-600">{c.description}</p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stone-900" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
