import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DepthGauge } from "@/components/layout/depth-gauge";
import { MotionProvider } from "@/components/motion/motion-provider";
import { site } from "@/lib/site";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The full name leads, so a search for "Md. Danial Dirar" or "Danial Dirar"
  // matches the title outright.
  title: {
    default: `${site.fullName} — ${site.role}`,
    template: `%s — ${site.fullName}`,
  },
  description: site.description,
  applicationName: site.fullName,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    site.fullName,
    site.name,
    "ML engineer Bangladesh",
    "AI engineer Dhaka",
    "machine learning",
    "generative AI",
    "local AI",
    "groundwater prediction",
    "Barind Tract",
    "managed aquifer recharge",
    "BRAC University",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.fullName,
    locale: "en_US",
    title: `${site.fullName} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.bing ? { other: { "msvalidate.01": site.verification.bing } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The site is dark only. `dark` ships in the static HTML (shadcn's `dark:`
    // variant keys off it) and no script ever removes it.
    // data-scroll-behavior: Next skips the CSS smooth scroll on route changes.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
      style={{ colorScheme: "dark" }}
    >
      {/* suppressHydrationWarning: browser extensions inject attributes on
          <body> before React hydrates. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        {/* Who this site is about, on every page: one Person entity with
            the same profiles everywhere, and the site that belongs to it. */}
        <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
        <MotionProvider>
          <Navbar />
          <DepthGauge />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
