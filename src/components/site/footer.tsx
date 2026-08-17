import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8.25h4V24h-4V8.25ZM8.5 8.25h3.84v2.15h.05c.53-1 1.84-2.15 3.79-2.15 4.05 0 4.8 2.67 4.8 6.14V24h-4v-6.86c0-1.64-.03-3.75-2.28-3.75-2.29 0-2.64 1.79-2.64 3.63V24h-4V8.25Z" />
    </svg>
  );
}
import { navItems, services, site, locations } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white/70">
      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
          <div>
            <h3 className="max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Let&apos;s take your business to the next level.
            </h3>
            <p className="mt-2 max-w-lg text-sm text-white/60">
              Book a free discovery call — no result, no payment. Your next great
              growth decision starts with one conversation.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Book a Free Discovery Call
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src={site.logo}
              alt={site.name}
              width={40}
              height={40}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Alrwyt Alwash
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/55">
            {site.tagline}. Results-driven digital solutions powered by AI —
            engineered to grow your leads and revenue.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-primary hover:text-primary"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href="/services" className="hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${site.phone}`} className="flex items-center gap-2.5 hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> {site.email}
              </a>
            </li>
            {locations.map((l) => (
              <li key={l.city} className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary" /> {l.city}, {l.country}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/45 sm:flex-row sm:px-6">
          <p>{site.copyright}</p>
          <p>
            <Link href="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
