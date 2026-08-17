import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";
import { Reveal } from "@/components/site/reveal";

export function ServicesSection() {
  return (
    <section id="services" className="section-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
            We are great at
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Digital marketing &amp; growth services
          </h2>
          <p className="mt-4 text-base text-stone-600">
            One partner for every channel that moves the needle — built to attract,
            capture and convert the right customers into predictable revenue.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.slug}
              delay={(i % 3) * 80}
              className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-stone-900 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400">
                  {s.label}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-stone-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {s.description}
                </p>
              </div>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900"
              >
                Learn more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
