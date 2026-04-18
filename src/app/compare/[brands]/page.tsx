import { notFound } from "next/navigation";
import { brands, getBrandBySlug } from "@/lib/data";
import ComparisonPageClient from "@/components/ComparisonPageClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Metadata } from "next";
import { Check, X, Star } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ brands: string }>;
}

export async function generateStaticParams() {
  const slugs: string[][] = [];
  for (let i = 0; i < brands.length; i++) {
    for (let j = i + 1; j < brands.length; j++) {
      slugs.push([`${brands[i].slug}-vs-${brands[j].slug}`]);
    }
  }
  return slugs.map(([s]) => ({ brands: s }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brands: brandSlug } = await params;
  const parts = brandSlug.split("-vs-");
  const [b1, b2] = [getBrandBySlug(parts[0]), getBrandBySlug(parts.slice(1).join("-"))];
  if (!b1 || !b2) return {};
  return {
    title: `${b1.name} vs ${b2.name} — Detailed Comparison 2024`,
    description: `Compare ${b1.name} and ${b2.name} on pricing, materials, warranty, delivery and more. Find which is better for your home in India.`,
    alternates: { canonical: `/compare/${brandSlug}` },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { brands: brandSlug } = await params;
  const parts = brandSlug.split("-vs-");
  const b1 = getBrandBySlug(parts[0]);
  const b2 = getBrandBySlug(parts.slice(1).join("-"));

  if (!b1 || !b2) notFound();

  const comparisonBrands = [b1, b2];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${b1.name} vs ${b2.name} — Complete Comparison`,
    description: `Detailed comparison of ${b1.name} and ${b2.name} for Indian homeowners`,
    datePublished: "2024-01-01",
    author: { "@type": "Organization", name: "InteriorCompare" },
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            {[b1, b2].map((b, i) => (
              <>
                <div key={b.id} className="flex flex-col items-center gap-2">
                  <div
                    className="w-16 h-16 rounded-2xl brand-logo text-white text-xl shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${b.colors.primary}, ${b.colors.primary}bb)` }}
                  >
                    {b.logo}
                  </div>
                  <span className="text-sm font-semibold">{b.name}</span>
                </div>
                {i === 0 && (
                  <span className="text-2xl font-black text-slate-400 mt-[-16px]">vs</span>
                )}
              </>
            ))}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black mb-3">
            {b1.name} vs {b2.name}
          </h1>
          <p className="text-slate-400 text-base">
            Comprehensive comparison: pricing, materials, warranty, delivery & more
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Quick verdict */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {comparisonBrands.map((brand) => (
            <div key={brand.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl brand-logo text-white text-sm shadow-sm"
                  style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}bb)` }}
                >
                  {brand.logo}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{brand.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs text-slate-500">{brand.rating} · {(brand.reviewCount / 1000).toFixed(1)}k reviews</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Pros</p>
                {brand.pros.slice(0, 3).map((pro) => (
                  <div key={pro} className="flex items-start gap-2">
                    <Check size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-600">{pro}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Cons</p>
                {brand.cons.slice(0, 2).map((con) => (
                  <div key={con} className="flex items-start gap-2">
                    <X size={13} className="text-red-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-600">{con}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full comparison table */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Full Feature Comparison</h2>
          <ComparisonPageClient brands={comparisonBrands} />
        </div>

        {/* Verdict */}
        <div className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Our Verdict</h2>
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              <strong>{b1.name}</strong> ({b1.yearsInMarket} years, {b1.cityCount}+ cities) is better for homeowners who want the widest network coverage and strongest track record, especially in metro cities. Starting at ₹{b1.pricePerSqft.min}/sq ft with a {b1.warrantyYears}-year warranty, it&apos;s a premium but reliable choice.
            </p>
            <p>
              <strong>{b2.name}</strong> ({b2.yearsInMarket} years, {b2.cityCount}+ cities) offers competitive pricing starting at ₹{b2.pricePerSqft.min}/sq ft with a {b2.deliveryDays}-day delivery commitment — making it ideal for budget-conscious buyers who don&apos;t want to compromise on quality.
            </p>
            <p className="font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
              💡 Our recommendation: If budget is a priority, go with {b1.pricePerSqft.min <= b2.pricePerSqft.min ? b1.name : b2.name}. If warranty and delivery speed matter most, {b1.warrantyYears >= b2.warrantyYears && b1.deliveryDays <= b2.deliveryDays ? b1.name : b2.name} is the better pick.
            </p>
          </div>
        </div>

        {/* Related comparisons */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-8">
          <h3 className="font-semibold text-slate-800 mb-3">Related Comparisons</h3>
          <div className="flex flex-wrap gap-2">
            {brands.filter((b) => b.id !== b1.id && b.id !== b2.id).slice(0, 4).map((b) => (
              <Link
                key={b.id}
                href={`/compare/${b1.slug}-vs-${b.slug}`}
                className="px-3 py-1.5 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {b1.name} vs {b.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Lead form */}
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-slate-900 mb-4 text-center">Still Unsure? Get Expert Advice</h2>
          <LeadForm />
        </div>
      </main>

      <Footer />
    </>
  );
}
