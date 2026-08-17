// Central content model for the Alrwyt Alwash site.
// All copy, links and figures below are sourced from alrwytalwash.com.

export const site = {
  name: "Alrwyt Alwash",
  tagline: "#1 Dubai AI Digital Marketing Agency",
  logo: "/images/logo.webp",
  phoneDisplay: "+971 56 853 0930",
  phone: "+971568530930",
  whatsapp: "https://wa.me/971568530930",
  email: "info@alrwytalwash.com",
  linkedin: "https://www.linkedin.com/company/alrwyt-alwash/",
  copyright: "© 2026 All rights reserved by Alrwyt Alwash",
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const clientLogos = [
  { src: "/images/alpha-logo-1.webp", alt: "Alpha" },
  { src: "/images/insicon-logo.webp", alt: "Insicon" },
  { src: "/images/ixora-logo.webp", alt: "Ixora" },
  { src: "/images/fit-logo.webp", alt: "Quick Fit Autos" },
  { src: "/images/thinlizzy-logo.webp", alt: "Thin Lizzy" },
];

export type Service = {
  title: string;
  label: string;
  description: string;
  slug: string;
};

// 14 core services shown on the homepage service grid.
export const services: Service[] = [
  {
    title: "Local SEO",
    label: "FOR DUBAI & UAE BUSINESSES",
    description:
      "Dominate the map pack and local search so nearby customers find you first — Google Business Profile optimisation, local citations and review growth.",
    slug: "local-seo",
  },
  {
    title: "National SEO",
    label: "FOR SCALING BRANDS",
    description:
      "Technical, on-page and authority-building SEO that lifts your rankings across the country and compounds organic traffic month over month.",
    slug: "national-seo",
  },
  {
    title: "Paid Media & Ads",
    label: "FOR FAST, MEASURABLE GROWTH",
    description:
      "High-intent Google, Meta and remarketing campaigns engineered around ROAS — every dirham spent is tracked back to revenue.",
    slug: "paid-media",
  },
  {
    title: "Website Design & Development",
    label: "FOR HIGH-CONVERTING SITES",
    description:
      "Fast, modern, conversion-focused websites and landing pages built to turn visitors into qualified leads.",
    slug: "web-development",
  },
  {
    title: "AI Integration",
    label: "FOR SMARTER OPERATIONS",
    description:
      "AI agents, chat and automation woven into your funnel to capture, qualify and follow up with leads around the clock.",
    slug: "ai-integration",
  },
  {
    title: "Social Media Marketing",
    label: "FOR BRANDS THAT WANT ATTENTION",
    description:
      "Content, community and campaigns that build a following and drive real business — not just vanity metrics.",
    slug: "social-media",
  },
  {
    title: "Content Marketing",
    label: "FOR AUTHORITY & TRUST",
    description:
      "SEO content and storytelling that ranks, educates and moves prospects through every stage of the buying journey.",
    slug: "content-marketing",
  },
  {
    title: "Conversion Rate Optimisation",
    label: "FOR MORE FROM YOUR TRAFFIC",
    description:
      "Data-led testing on your funnel and pages so more of the traffic you already have turns into paying customers.",
    slug: "cro",
  },
  {
    title: "Email Marketing",
    label: "FOR RETENTION & REVENUE",
    description:
      "Lifecycle email and nurture flows that keep your brand top of mind and turn one-time buyers into repeat revenue.",
    slug: "email-marketing",
  },
  {
    title: "Remarketing",
    label: "FOR WINNING BACK VISITORS",
    description:
      "Precision remarketing across search, social and display to re-engage the 97% who don't convert on the first visit.",
    slug: "remarketing",
  },
  {
    title: "Digital PR",
    label: "FOR REPUTATION & LINKS",
    description:
      "Earn coverage and authoritative backlinks that raise your brand's profile and strengthen your search rankings.",
    slug: "digital-pr",
  },
  {
    title: "eCommerce Growth",
    label: "FOR ONLINE STORES",
    description:
      "Shopify and WooCommerce SEO, product-page optimisation and growth marketing that scales online store revenue.",
    slug: "ecommerce",
  },
];

export type Step = { no: string; name: string; heading: string; body: string };

export const processSteps: Step[] = [
  {
    no: "01",
    name: "Discover & Plan",
    heading: "Research & Strategy",
    body: "We start by understanding your business, audience and market. We audit your current presence, analyse competitors and map a clear, data-backed strategy tied to real revenue goals — not guesswork.",
  },
  {
    no: "02",
    name: "Design & Implement",
    heading: "Build Smart Funnels",
    body: "Our team builds the assets that move the needle — high-converting pages, SEO foundations, paid campaigns and AI automation — engineered to attract, capture and qualify the right leads.",
  },
  {
    no: "03",
    name: "Optimize & Scale",
    heading: "Test, Refine, Grow",
    body: "We continuously test, measure and optimise every touchpoint. As results compound, we scale what works so your growth becomes predictable, sustainable and defensible.",
  },
];

export type CaseStudy = {
  name: string;
  category: string;
  description: string;
  slug: string;
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    name: "Liv Hospital & Medical Centre",
    category: "Healthcare SEO",
    description:
      "A DHA-compliant healthcare SEO strategy that grew qualified patient enquiries through local search dominance.",
    slug: "liv-hospital",
    image: "/images/liv-mockup.webp",
  },
  {
    name: "Digital World Tech",
    category: "Web & SEO",
    description:
      "A full digital revamp and search strategy that transformed a tech brand's online visibility and lead flow.",
    slug: "digital-world-tech",
    image: "/images/Team1.webp",
  },
  {
    name: "Dubai Private Adventure",
    category: "Paid Media & Web",
    description:
      "Conversion-focused website and paid campaigns that filled the calendar for a luxury tourism operator.",
    slug: "dubai-private-adventure",
    image: "/images/Team2.webp",
  },
  {
    name: "Quick Fit Autos",
    category: "Local SEO & Ads",
    description:
      "Local SEO and high-intent ads that drove a steady stream of booked service appointments.",
    slug: "quick-fit-autos",
    image: "/images/Team3.webp",
  },
  {
    name: "Taliguard",
    category: "Brand & Growth",
    description:
      "Positioning, web and growth marketing that launched a new brand into a competitive market.",
    slug: "taliguard",
    image: "/images/Team4.webp",
  },
];

export type Testimonial = { quote: string; author: string; role: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "Alrwyt Alwash delivered exactly what they promised — a consistent stream of qualified enquiries within the first month. Their AI-driven approach genuinely sets them apart.",
    author: "Liv Hospital & Medical Centre",
    role: "Healthcare",
  },
  {
    quote:
      "The team rebuilt our funnel from the ground up. Our cost per lead dropped while conversions climbed. Transparent, data-led and easy to work with.",
    author: "Digital World Tech",
    role: "Technology",
  },
  {
    quote:
      "We finally have predictable growth. The local SEO work put us at the top of the map pack and the bookings followed. Highly recommended.",
    author: "Quick Fit Autos",
    role: "Automotive",
  },
];

export type Value = { title: string; body: string };

export const whyUs: Value[] = [
  {
    title: "Experience That Counts",
    body: "A senior team that has delivered results across healthcare, eCommerce, real estate, tourism and tech — we've seen what works and what doesn't.",
  },
  {
    title: "AI-Driven Growth",
    body: "We combine proven marketing fundamentals with modern AI tooling to move faster, target sharper and squeeze more out of every campaign.",
  },
  {
    title: "Focused on You",
    body: "You get a dedicated team, clear reporting and a partner genuinely invested in your outcomes — measured in leads and revenue, not impressions.",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What does 'No result, no payment' actually mean?",
    a: "We're confident in our process. For qualifying engagements we structure our lead-generation offer so that if we don't deliver the agreed results, you don't pay for them. It removes the risk and keeps us fully accountable to outcomes.",
  },
  {
    q: "How quickly can I expect to see leads?",
    a: "Paid media and conversion-focused funnels can start producing qualified leads within the first month. SEO compounds over time — most clients see meaningful movement within 60–90 days and durable growth beyond that.",
  },
  {
    q: "What kind of businesses do you work with?",
    a: "We work with ambitious businesses across Dubai and the UAE — healthcare and clinics, eCommerce stores, real estate, tourism, automotive and professional services — as well as brands scaling nationally and internationally.",
  },
  {
    q: "How is Alrwyt Alwash different from other agencies?",
    a: "We lead with AI-driven strategy, obsess over measurable ROI and structure engagements around results rather than retainers-for-activity. You get transparency, a senior team and a genuine growth partner.",
  },
  {
    q: "Do you offer a free consultation?",
    a: "Yes. Book a free discovery call and we'll audit your current presence, identify the biggest opportunities and outline exactly how we'd grow your leads — no obligation.",
  },
];

export const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "5–10", label: "Qualified leads / month" },
  { value: "3", label: "Global locations" },
  { value: "AI", label: "Powered strategy" },
];

export const locations = [
  { city: "Dubai", country: "United Arab Emirates" },
  { city: "Sydney", country: "Australia" },
  { city: "Lahore", country: "Pakistan" },
];

export type Post = {
  title: string;
  excerpt: string;
  category: string;
  image: string;
  slug: string;
  date: string;
};

export const posts: Post[] = [
  {
    title: "9 eCommerce SEO Tips to Increase Sales in 2026",
    excerpt:
      "Actionable, data-backed eCommerce SEO tactics you can apply this quarter to rank higher and convert more shoppers.",
    category: "eCommerce SEO",
    image: "/images/blog-ecommerce-seo.webp",
    slug: "ecommerce-seo-tips-2026",
    date: "2026",
  },
  {
    title: "E-Commerce SEO Evolution: Leveraging AI for Better Rankings",
    excerpt:
      "How AI is reshaping eCommerce search — and the practical ways to put it to work for your online store.",
    category: "AI & SEO",
    image: "/images/blog-healthcare-seo.webp",
    slug: "ecommerce-seo-ai-rankings",
    date: "2026",
  },
  {
    title: "Healthcare SEO Dubai: 7 Questions to Ask Before Hiring",
    excerpt:
      "A practical checklist for clinics choosing a healthcare SEO partner in Dubai — what to ask before you sign.",
    category: "Healthcare SEO",
    image: "/images/blog-healthcare-seo.webp",
    slug: "healthcare-seo-dubai-questions",
    date: "2026",
  },
];
