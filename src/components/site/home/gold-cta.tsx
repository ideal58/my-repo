import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function GoldCta() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="gold-gradient relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
            Book a discovery call
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Your next great growth decision starts with one conversation.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-ink/70 sm:text-base">
            If your marketing isn&apos;t where you want it to be, 30 minutes with us
            might tell you why — and more often than not, we&apos;re exactly the team
            to fix it.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            Book a Free Discovery Call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
