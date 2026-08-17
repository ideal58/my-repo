import Image from "next/image";
import { clientLogos } from "@/lib/site";

export function TrustedBy() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <section className="border-y border-white/10 bg-ink py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-white/40">
          Trusted by industry leaders &amp; fast-growing startups
        </p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee flex w-max items-center gap-16">
            {row.map((logo, i) => (
              <Image
                key={i}
                src={logo.src}
                alt={logo.alt}
                width={140}
                height={56}
                className="h-10 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
