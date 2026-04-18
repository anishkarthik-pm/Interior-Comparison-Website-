import { notFound } from "next/navigation";
import { cities, brands, getBrandBySlug, formatCurrency } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Metadata } from "next";
import { MapPin, Building2, Star, IndianRupee, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const cityData = cities.find((c) => c.slug === slug);
  if (!cityData) return {};
  const cityName = cityData.city;
  return {
    title: `Interior Designers in ${cityName} — Compare Brands & Pricing 2024`,
    description: `Find and compare top interior design companies in ${cityName}. Average cost ₹${cityData.avgCostPerSqft.min}–₹${cityData.avgCostPerSqft.max}/sq ft. ${cityData.brands.length} brands available. ${cityData.totalShowrooms} showrooms.`,
    alternates: { canonical: `/city/${slug}` },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const cityData = cities.find((c) => c.slug === slug);
  if (!cityData) notFound();

  const cityBrands = cityData.brands
    .map((id) => getBrandBySlug(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getBrandBySlug>>[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Interior Designers in ${cityData.city}`,
    description: `Top interior design companies in ${cityData.city}, India`,
    itemListElement: cityBrands.map((brand, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: brand.name,
      url: brand.website,
    })),
  };

  const otherCities = cities.filter((c) => c.slug !== slug).slice(0, 5);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-blue-400 text-sm mb-3">
            <MapPin size={14} />
            <span>India / {cityData.city}</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Interior Designers in {cityData.city}
          </h1>
          <p className="text-slate-400 mb-6 max-w-2xl">
            Compare {cityBrands.length} top interior design brands in {cityData.city}. Average cost ₹{cityData.avgCostPerSqft.min}–₹{cityData.avgCostPerSqft.max}/sq ft. {cityData.totalShowrooms} showrooms across the city.
          </p>

          {/* Key stats */}
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
              <Building2 size={14} className="text-blue-400" />
              <span>{cityBrands.length} brands available</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
              <MapPin size={14} className="text-emerald-400" />
              <span>{cityData.totalShowrooms} showrooms</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
              <IndianRupee size={14} className="text-amber-400" />
              <span>₹{cityData.avgCostPerSqft.min}–₹{cityData.avgCostPerSqft.max}/sq ft avg</span>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Brands in city */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Top Interior Brands in {cityData.city}</h2>
          <div className="space-y-3">
            {cityBrands.map((brand, idx) => (
              <div key={brand.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
                <span className="text-lg font-black text-slate-200 w-8 shrink-0">{idx + 1}</span>
                <div
                  className="w-12 h-12 rounded-xl brand-logo text-white text-sm shadow-sm shrink-0"
                  style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}bb)` }}
                >
                  {brand.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-900">{brand.name}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      brand.marketPresence === "High" ? "bg-emerald-50 text-emerald-700" :
                      brand.marketPresence === "Medium" ? "bg-amber-50 text-amber-700" :
                      "bg-blue-50 text-blue-700"
                    }`}>{brand.marketPresence}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                    <span className="flex items-center gap-0.5">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      {brand.rating}
                    </span>
                    <span>{formatCurrency(brand.pricePerSqft.min)}/sq ft</span>
                    <span>{brand.warrantyYears}yr warranty</span>
                    <span>{brand.deliveryDays} day delivery</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="px-3 py-1.5 bg-slate-50 text-slate-600 text-xs font-medium rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular styles */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Popular Design Styles in {cityData.city}</h2>
          <div className="flex flex-wrap gap-2">
            {cityData.popularStyles.map((style) => (
              <span key={style} className="px-4 py-2 bg-gradient-to-br from-blue-50 to-violet-50 text-slate-700 rounded-xl text-sm font-medium border border-blue-100">
                {style}
              </span>
            ))}
          </div>
        </div>

        {/* Average cost breakdown */}
        <div className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Average Interior Cost in {cityData.city}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { room: "2BHK Full Interior", min: cityData.avgCostPerSqft.min * 900, max: cityData.avgCostPerSqft.max * 900 },
              { room: "Modular Kitchen", min: 120000, max: 280000 },
              { room: "3-Door Wardrobe", min: 40000, max: 90000 },
            ].map(({ room, min, max }) => (
              <div key={room} className="bg-white rounded-xl p-4">
                <p className="text-xs text-slate-500 mb-1">{room}</p>
                <p className="font-bold text-slate-900 text-sm">{formatCurrency(min)} – {formatCurrency(max)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compare pairs */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-8">
          <h3 className="font-semibold text-slate-800 mb-3">Popular Comparisons in {cityData.city}</h3>
          <div className="flex flex-wrap gap-2">
            {cityBrands.slice(0, 2).length >= 2 && (
              <Link
                href={`/compare/${cityBrands[0].slug}-vs-${cityBrands[1].slug}`}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {cityBrands[0].name} vs {cityBrands[1].name}
                <ArrowRight size={13} />
              </Link>
            )}
            {cityBrands.length >= 3 && (
              <Link
                href={`/compare/${cityBrands[0].slug}-vs-${cityBrands[2].slug}`}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {cityBrands[0].name} vs {cityBrands[2].name}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        </div>

        {/* Other cities */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mb-8">
          <h3 className="font-semibold text-slate-800 mb-3">Interior Designers in Other Cities</h3>
          <div className="flex flex-wrap gap-2">
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/city/${c.slug}`}
                className="px-3 py-1.5 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {c.city}
              </Link>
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
