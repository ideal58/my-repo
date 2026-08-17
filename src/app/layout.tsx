import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Alrwyt Alwash — #1 Dubai AI Digital Marketing Agency",
  description:
    "Results-driven digital solutions powered by AI. We build smart funnels that generate 5–10 qualified leads a month — risk free. SEO, paid media, web development and more in Dubai.",
  metadataBase: new URL("https://alrwytalwash.com"),
  icons: { icon: "/images/logo.webp" },
  openGraph: {
    title: "Alrwyt Alwash — #1 Dubai AI Digital Marketing Agency",
    description:
      "Results-driven digital solutions powered by AI. Get 5–10 qualified leads a month — no result, no payment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${interTight.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
