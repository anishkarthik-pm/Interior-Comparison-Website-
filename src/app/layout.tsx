import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://interiorcompare.in"),
  title: {
    default: "InteriorCompare — Compare Interior Design Brands in India",
    template: "%s | InteriorCompare India",
  },
  description:
    "Compare top interior design companies in India — Livspace, Homelane, DesignCafe and more. Side-by-side pricing, materials, warranty, delivery timelines and reviews. Free cost calculator.",
  keywords: [
    "interior design comparison India",
    "Livspace vs Homelane",
    "best interior designers India",
    "modular kitchen cost India",
    "interior design cost 2BHK",
    "home interior brands India",
  ],
  authors: [{ name: "InteriorCompare" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://interiorcompare.in",
    siteName: "InteriorCompare India",
    title: "InteriorCompare — Compare Interior Design Brands in India",
    description: "Compare Livspace, Homelane, DesignCafe. Real pricing, materials, warranty. Make an informed decision.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "InteriorCompare — Compare Interior Design Brands India",
    description: "Compare top Indian interior brands. Pricing, materials, warranty, timelines.",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "InteriorCompare India",
  url: "https://interiorcompare.in",
  description: "Compare interior design companies in India",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://interiorcompare.in/search?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta name="theme-color" content="#2563eb" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
