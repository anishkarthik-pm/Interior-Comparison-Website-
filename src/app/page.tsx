"use client";

import { useState } from "react";
import { brands } from "@/lib/data";
import BrandCard from "@/components/BrandCard";
import ComparisonTable from "@/components/ComparisonTable";
import CostCalculator from "@/components/CostCalculator";
import Leaderboard from "@/components/Leaderboard";
import DesignGallery from "@/components/DesignGallery";
import LeadForm from "@/components/LeadForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BarChart3, Zap, Shield, Star, ArrowRight, Search } from "lucide-react";
import Link from "next/link";

const quickComparisons = [
  { href: "/compare/livspace-vs-homelane", label: "Livspace vs Homelane" },
  { href: "/compare/homelane-vs-designcafe", label: "Homelane vs DesignCafe" },
  { href: "/compare/livspace-vs-designcafe", label: "Livspace vs DesignCafe" },
  { href: "/compare/livspace-vs-spacejoy", label: "Livspace vs Spacejoy" },
];

export default function HomePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [comparing, setComparing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const selectedBrands = brands.filter((b) => selectedIds.includes(b.id));

  const filteredBrands = searchQuery
    ? brands.filter(
        (b) =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.cities.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : brands;

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pt-14 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs font-medium text-blue-300 mb-6">
            <Zap size={11} />
            India&apos;s #1 Interior Brand Comparison Platform
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-5 leading-tight">
            Compare Interior Brands
            <span className="block gradient-text">Before You Decide</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Side-by-side pricing, materials, warranty, delivery timelines and reviews for Livspace, Homelane, DesignCafe and more. 100% free.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            {[
              { icon: <BarChart3 size={15} />, label: "6+ Brands", sub: "compared" },
              { icon: <Shield size={15} />, label: "50+ Attributes", sub: "tracked" },
              { icon: <Star size={15} />, label: "25K+ Reviews", sub: "analyzed" },
            ].map(({ icon, label, sub }) => (
              <div key={label} className="flex items-center gap-2 text-slate-300">
                <span className="text-blue-400">{icon}</span>
                <span className="font-semibold">{label}</span>
                <span className="text-slate-500">{sub}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {quickComparisons.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-sm font-medium text-white transition-colors"
              >
                {label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {!comparing ? (
          <>
            {/* Screen 1 — Brand selection */}
            <div className="mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Select Brands to Compare</h2>
                  <p className="text-slate-500 text-sm mt-1">Choose up to 3 brands to compare side-by-side</p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search brands or cities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {selectedIds.length >= 3 && (
                <div className="mb-4 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
                  <Shield size={15} className="text-amber-500" />
                  <p className="text-sm text-amber-700 font-medium">
                    You can compare up to 3 brands. Remove a brand to add another.
                  </p>
                </div>
              )}

              <div className="brand-grid">
                {filteredBrands.map((brand) => (
                  <BrandCard
                    key={brand.id}
                    brand={brand}
                    selected={selectedIds.includes(brand.id)}
                    onSelect={toggleSelect}
                    canSelect={selectedIds.length < 3 || selectedIds.includes(brand.id)}
                  />
                ))}
              </div>

              {filteredBrands.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                  <Search size={32} className="mx-auto mb-3 opacity-40" />
                  <p className="font-medium">No brands found for &ldquo;{searchQuery}&rdquo;</p>
                </div>
              )}
            </div>

            {/* Sticky compare CTA */}
            {selectedIds.length >= 2 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-sm">
                <button
                  onClick={() => setComparing(true)}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all text-sm flex items-center justify-center gap-2"
                >
                  <BarChart3 size={18} />
                  Compare {selectedIds.length} Brands
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Screen 2 — Comparison table */
          <div className="mb-10">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Side-by-Side Comparison</h2>
              <p className="text-slate-500 text-sm mt-1">
                Comparing {selectedBrands.map((b) => b.name).join(", ")}
              </p>
            </div>
            <ComparisonTable brands={selectedBrands} onReset={() => setComparing(false)} />
          </div>
        )}

        {/* Supporting sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Brand Leaderboard</h2>
            <Leaderboard />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Get Expert Guidance</h2>
            <LeadForm />
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Interior Cost Calculator</h2>
          <CostCalculator />
        </div>

        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Design Gallery</h2>
            <Link href="/gallery" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <DesignGallery />
        </div>

        {/* City SEO links */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Interior Designers by City</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {["Bangalore", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune"].map((city) => (
              <Link
                key={city}
                href={`/city/${city.toLowerCase()}`}
                className="text-center p-3 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-xl text-sm font-medium text-slate-600 transition-colors border border-transparent hover:border-blue-100"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
