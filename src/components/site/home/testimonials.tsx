import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";
import { Reveal } from "@/components/site/reveal";

export function Testimonials() {
  return (
    <section className="section-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            What our clients are saying
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.author}
              delay={i * 90}
              className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7"
            >
              <div>
                <Quote className="h-8 w-8 text-primary" />
                <p className="mt-4 text-[15px] leading-relaxed text-stone-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-stone-200 pt-4">
                <p className="text-sm font-semibold text-stone-900">{t.author}</p>
                <p className="text-xs text-stone-500">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
