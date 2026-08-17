import { CheckCircle2 } from "lucide-react";
import { whyUs } from "@/lib/site";
import { Reveal } from "@/components/site/reveal";

export function WhyUs() {
  return (
    <section className="bg-ink pb-8 pt-4 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Why Alrwyt Alwash
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Empowering your business to thrive
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {whyUs.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 90}
              className="rounded-2xl border border-white/10 bg-ink-800 p-7"
            >
              <CheckCircle2 className="h-7 w-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
