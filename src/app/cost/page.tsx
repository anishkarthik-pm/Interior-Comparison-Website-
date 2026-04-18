import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CostCalculator from "@/components/CostCalculator";
import LeadForm from "@/components/LeadForm";
import { formatCurrency } from "@/lib/data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Interior Cost Calculator India 2024 — Per Sq Ft, 2BHK, 3BHK",
  description:
    "Free interior design cost calculator for India. Get instant estimates for 1BHK, 2BHK, 3BHK in Bangalore, Mumbai, Delhi and 10+ cities. Compare brand quotes.",
  alternates: { canonical: "/cost" },
};

const costGuides = [
  { label: "1BHK Interior Cost", sqft: 500, multiplier: 0.6 },
  { label: "2BHK Interior Cost", sqft: 900, multiplier: 1.0 },
  { label: "3BHK Interior Cost", sqft: 1400, multiplier: 1.5 },
  { label: "4BHK Interior Cost", sqft: 2000, multiplier: 2.0 },
];

const cityAverages = [
  { city: "Bangalore", min: 1800, max: 3200 },
  { city: "Mumbai", min: 2000, max: 4000 },
  { city: "Delhi", min: 1600, max: 3500 },
  { city: "Hyderabad", min: 1600, max: 3000 },
  { city: "Chennai", min: 1500, max: 2800 },
  { city: "Pune", min: 1500, max: 2800 },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the average interior design cost in India?",
      acceptedAnswer: { "@type": "Answer", text: "The average interior design cost in India ranges from ₹1,500 to ₹3,500 per sq ft depending on city, materials and brand. A 2BHK typically costs ₹6–14 lakhs for complete modular interiors." },
    },
    {
      "@type": "Question",
      name: "How much does a modular kitchen cost in India?",
      acceptedAnswer: { "@type": "Answer", text: "A modular kitchen in India costs between ₹1,00,000 and ₹3,50,000 depending on size, material finish and hardware brand used. Acrylic finishes cost more than laminates." },
    },
  ],
};

export default function CostPage() {
  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black mb-3">Interior Design Cost India 2024</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Free calculator for accurate cost estimates. Compare quotes from Livspace, Homelane, DesignCafe across all major cities.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Calculator */}
        <CostCalculator />

        {/* Quick reference */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Cost Reference</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {costGuides.map(({ label, sqft, multiplier }) => {
              const baseMin = 1600, baseMax = 2800;
              return (
                <div key={label} className="p-4 bg-slate-50 rounded-xl text-center">
                  <p className="text-xs text-slate-500 mb-1">{label}</p>
                  <p className="font-bold text-slate-900 text-sm">
                    {formatCurrency(baseMin * sqft * multiplier)} – {formatCurrency(baseMax * sqft * multiplier)}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">~{sqft} sq ft</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* City averages */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Interior Cost by City (Per Sq Ft)</h2>
          <div className="space-y-3">
            {cityAverages.map(({ city, min, max }) => (
              <div key={city} className="flex items-center gap-3">
                <Link href={`/city/${city.toLowerCase()}`} className="text-sm font-semibold text-blue-600 hover:underline w-28 shrink-0">
                  {city}
                </Link>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-violet-400 rounded-full"
                    style={{ width: `${(max / 4000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-slate-700 shrink-0">
                  ₹{min} – ₹{max}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* What's included */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">What&apos;s Included in Interior Costs?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {[
              { title: "Modular Kitchen (~30%)", desc: "Cabinets, countertop, appliance spaces, sink fitting" },
              { title: "Wardrobes & Bedrooms (~35%)", desc: "Sliding/hinged wardrobes, study unit, bed designs" },
              { title: "Living Room (~20%)", desc: "TV unit, display shelving, false ceiling, lighting" },
              { title: "Bathrooms (~10%)", desc: "Vanity unit, mirror cabinet, tile work" },
              { title: "Miscellaneous (~5%)", desc: "Foyer unit, balcony furniture, utility area" },
              { title: "Not Usually Included", desc: "Civil work, flooring, painting, electrical, plumbing" },
            ].map(({ title, desc }) => (
              <div key={title} className="p-4 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-800 mb-1">{title}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lead form */}
        <LeadForm />
      </main>

      <Footer />
    </>
  );
}
