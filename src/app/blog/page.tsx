import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { posts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Alrwyt Alwash",
  description:
    "Insights on SEO, AI, eCommerce and digital growth from the Alrwyt Alwash team — practical strategies for businesses in Dubai and the UAE.",
};

export default function BlogPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Insights"
        title="Access our comprehensive blog archive"
        subtitle="Practical, data-backed guidance on SEO, AI, eCommerce and digital growth — written to help your business win."
      />

      <section className="bg-ink py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 3) * 80}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-800"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-700">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-white/50">
                    <span className="rounded-full bg-primary/15 px-2.5 py-1 font-semibold text-primary">
                      {p.category}
                    </span>
                    <span>{p.date}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
                    {p.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    Read article
                    <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-center text-sm text-white/50">
            More articles are published regularly on{" "}
            <a
              href="https://alrwytalwash.com/news/"
              className="font-semibold text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              alrwytalwash.com
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
