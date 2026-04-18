import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Leaderboard from "@/components/Leaderboard";
import { brands, formatCurrency } from "@/lib/data";
import Link from "next/link";
import { Trophy, TrendingUp, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Best Interior Design Companies in India 2024 — Ranked & Compared",
  description:
    "Ranking of top interior design brands in India by market presence, projects, funding and city coverage. Livspace, Homelane, DesignCafe and more.",
  alternates: { canonical: "/leaderboard" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best Interior Design Companies India 2024",
  itemListElement: brands.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: b.name,
    url: b.website,
    description: `${b.name}: ${b.yearsInMarket} years, ${b.cityCount}+ cities, ${b.warrantyYears}yr warranty`,
  })),
};

export default function LeaderboardPage() {
  const sorted = [...brands].sort((a, b) => a.rank - b.rank);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Trophy size={24} className="text-white" />
          </div>
          <h1 className="text-4xl font-black mb-3">Interior Brand Rankings 2024</h1>
          <p className="text-slate-400">
            India&apos;s interior brands ranked by market presence, experience, coverage and customer satisfaction.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <Leaderboard />

        {/* Detailed brand cards */}
        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-4">Detailed Brand Overview</h2>
          <div className="space-y-4">
            {sorted.map((brand, idx) => (
              <div key={brand.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <span className="text-2xl font-black text-slate-200">#{idx + 1}</span>
                    <div
                      className="w-14 h-14 rounded-2xl brand-logo text-white shadow-sm"
                      style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}bb)` }}
                    >
                      {brand.logo}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-lg font-bold text-slate-900">{brand.name}</h3>
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        brand.marketPresence === "High" ? "bg-emerald-50 text-emerald-700" :
                        brand.marketPresence === "Medium" ? "bg-amber-50 text-amber-700" :
                        "bg-blue-50 text-blue-700"
                      }`}>
                        <TrendingUp size={10} />
                        {brand.marketPresence}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">{brand.tagline}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                      {[
                        { label: "Founded", val: brand.founded },
                        { label: "Cities", val: `${brand.cityCount}+` },
                        { label: "Projects", val: `${(brand.projectsCompleted / 1000).toFixed(0)}K+` },
                        { label: "Funding", val: brand.fundingRaised },
                      ].map(({ label, val }) => (
                        <div key={label} className="bg-slate-50 rounded-xl p-2.5 text-center">
                          <p className="text-xs text-slate-400">{label}</p>
                          <p className="font-bold text-slate-800 text-sm">{val}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-700">
                        From {formatCurrency(brand.pricePerSqft.min)}/sq ft
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-sm text-slate-500">{brand.warrantyYears}yr warranty</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-sm text-slate-500">{brand.deliveryDays} days</span>
                    </div>
                  </div>

                  <Link
                    href={`/brands/${brand.slug}`}
                    className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-slate-50 text-slate-600 text-sm font-medium rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors shrink-0"
                  >
                    Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
