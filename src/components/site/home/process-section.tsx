import { processSteps } from "@/lib/site";
import { Reveal } from "@/components/site/reveal";

export function ProcessSection() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Our process, your advantage
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            From idea to execution
          </h2>
          <p className="mt-4 text-base text-white/60">
            A clear, step-by-step approach to growth. We build smart funnels that
            drive results — and refine them until they compound.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.no}
              delay={i * 100}
              className="relative rounded-2xl border border-white/10 bg-ink-800 p-7"
            >
              <span className="text-5xl font-semibold text-white/10">{step.no}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{step.name}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{step.heading}</p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
