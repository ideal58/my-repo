import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Alrwyt Alwash",
  description: "How Alrwyt Alwash collects, uses and protects your information.",
};

const sections = [
  {
    h: "Information we collect",
    p: "We collect the information you provide when you contact us or request a consultation — such as your name, email address, phone number and any details about your business or enquiry.",
  },
  {
    h: "How we use your information",
    p: "We use your information to respond to enquiries, provide our services, improve our offering and, where you have opted in, send you relevant updates. We do not sell your personal data.",
  },
  {
    h: "Cookies & analytics",
    p: "Our website may use cookies and analytics tools to understand how visitors use the site so we can improve it. You can control cookies through your browser settings.",
  },
  {
    h: "Data security",
    p: "We take reasonable technical and organisational measures to protect your information against unauthorised access, loss or misuse.",
  },
  {
    h: "Your rights",
    p: "You may request access to, correction of, or deletion of your personal data at any time by contacting us.",
  },
  {
    h: "Contact us",
    p: `If you have any questions about this policy or your data, email us at ${site.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-ink pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="space-y-8">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-xl font-semibold text-white">{s.h}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
