import Link from "next/link";
import { ArrowUpRight, Sparkles, Star } from "lucide-react";
import { stats } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="hero-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <div className="fade-up mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Results-Driven Digital Solutions Powered by AI
        </div>

        <h1 className="fade-up mx-auto mt-7 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
          Struggling to get leads?{" "}
          <span className="relative whitespace-nowrap text-primary">
            We&apos;re here to grow
          </span>{" "}
          your business — risk free.
        </h1>

        <p className="fade-up mx-auto mt-6 max-w-2xl text-pretty text-base text-white/65 sm:text-lg">
          Get <span className="font-semibold text-white">5–10 qualified leads</span> in
          a month with smart, AI-powered funnels. No result, no payment — that&apos;s
          our promise as Dubai&apos;s #1 AI digital marketing agency.
        </p>

        <div className="fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Schedule a Call
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
          >
            See Our Work
          </Link>
        </div>

        <div className="fade-up mt-6 flex items-center justify-center gap-2 text-sm text-white/55">
          <span className="flex text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </span>
          Trusted by startups & growing brands across the UAE
        </div>

        <dl className="fade-up mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink-800 px-6 py-6">
              <dt className="text-3xl font-semibold text-primary">{s.value}</dt>
              <dd className="mt-1 text-xs text-white/55">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
