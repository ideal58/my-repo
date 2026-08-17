import { Hero } from "@/components/site/home/hero";
import { TrustedBy } from "@/components/site/home/trusted-by";
import { ServicesSection } from "@/components/site/home/services-section";
import { ProcessSection } from "@/components/site/home/process-section";
import { CaseStudies } from "@/components/site/home/case-studies";
import { GoldCta } from "@/components/site/home/gold-cta";
import { WhyUs } from "@/components/site/home/why-us";
import { Testimonials } from "@/components/site/home/testimonials";
import { Faq } from "@/components/site/home/faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustedBy />
      <ServicesSection />
      <ProcessSection />
      <WhyUs />
      <CaseStudies />
      <GoldCta />
      <Testimonials />
      <Faq />
    </main>
  );
}
