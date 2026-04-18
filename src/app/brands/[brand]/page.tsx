import { notFound } from "next/navigation";
import { brands, getBrandBySlug, formatCurrency } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Metadata } from "next";
import { Star, MapPin, Shield, Clock, Check, X, ExternalLink, Phone, Layers, Wrench } from "lucide-react";
import Link from "next/link";

interface Props {
  params: Promise<{ brand: string }>;
}

export async function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return {};
  return {
    title: `${brand.name} Review 2024 — Pricing, Materials & Warranty`,
    description: `Complete ${brand.name} review: pricing from ₹${brand.pricePerSqft.min}/sq ft, ${brand.warrantyYears}-year warranty, ${brand.deliveryDays}-day delivery, ${brand.cityCount}+ cities. Is it right for you?`,
    alternates: { canonical: `/brands/${slug}` },
  };
}

export default async function BrandDetailPage({ params }: Props) {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brand.name,
    url: brand.website,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: brand.rating,
      reviewCount: brand.reviewCount,
      bestRating: 5,
    },
  };

  const competitors = brands.filter((b) => b.id !== brand.id).slice(0, 3);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div
        className="py-12 px-4 text-white"
        style={{ background: `linear-gradient(135deg, ${brand.colors.primary}ee, ${brand.colors.primary}99)` }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 bg-white/20 rounded-2xl brand-logo text-white text-2xl shadow-lg shrink-0">
              {brand.logo}
            </div>
            <div>
              <h1 className="text-3xl font-black mb-1">{brand.name}</h1>
              <p className="text-white/80 mb-3">{brand.tagline}</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Star size={15} className="text-amber-300 fill-amber-300" />
                  <span className="font-bold">{brand.rating}</span>
                  <span className="text-white/60 text-sm">({(brand.reviewCount / 1000).toFixed(1)}k reviews)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-white/70" />
                  <span className="text-sm">{brand.cityCount}+ cities</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield size={13} className="text-white/70" />
                  <span className="text-sm">{brand.warrantyYears}-year warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Key stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Starting Price", value: `${formatCurrency(brand.pricePerSqft.min)}/sq ft`, icon: "₹" },
            { label: "Warranty", value: `${brand.warrantyYears} years`, icon: <Shield size={16} /> },
            { label: "Delivery", value: `${brand.deliveryDays} days`, icon: <Clock size={16} /> },
            { label: "Projects", value: `${(brand.projectsCompleted / 1000).toFixed(0)}K+`, icon: "🏠" },
          ].map(({ label, value, icon }) => (
            <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-slate-900">{typeof icon === "string" ? icon : icon}</div>
              <div className="text-lg font-bold text-slate-900 mt-1">{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Pricing</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Estimated 2BHK interior", min: brand.pricing.estimated2BHK.min, max: brand.pricing.estimated2BHK.max },
              { label: "Modular wardrobe", min: brand.pricing.wardrobeCost.min, max: brand.pricing.wardrobeCost.max },
              { label: "Modular kitchen", min: brand.pricing.kitchenCost.min, max: brand.pricing.kitchenCost.max },
            ].map(({ label, min, max }) => (
              <div key={label} className="p-4 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-500 mb-1">{label}</p>
                <p className="font-bold text-slate-900">{formatCurrency(min)} – {formatCurrency(max)}</p>
              </div>
            ))}
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-500 mb-1">Hidden charges</p>
              <p className="font-bold text-slate-900 flex items-center gap-2">
                {brand.pricing.hiddenCharges ? (
                  <><X size={16} className="text-red-500" /> May apply</>
                ) : (
                  <><Check size={16} className="text-emerald-500" /> No hidden charges</>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Materials */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers size={18} className="text-slate-500" /> Materials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Plywood", value: brand.materials.plywoodType },
              { label: "MDF/HDF", value: brand.materials.mdfHdf },
              { label: "Laminate", value: brand.materials.laminateQuality },
              { label: "Edge banding", value: brand.materials.edgeBanding },
              { label: "Back panel", value: brand.materials.backPanel },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-3">
                <span className="text-xs font-semibold text-slate-400 w-24 shrink-0">{label}</span>
                <span className="text-sm text-slate-700 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hardware */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Wrench size={18} className="text-slate-500" /> Hardware Brands
          </h2>
          <div className="flex flex-wrap gap-2">
            {brand.hardwareBrands.map((hw) => (
              <span key={hw} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold">
                {hw}
              </span>
            ))}
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
            <h3 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
              <Check size={16} className="text-emerald-600" /> Pros
            </h3>
            <div className="space-y-2">
              {brand.pros.map((pro) => (
                <div key={pro} className="flex items-start gap-2">
                  <Check size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                  <span className="text-sm text-emerald-800">{pro}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
            <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
              <X size={16} className="text-red-500" /> Cons
            </h3>
            <div className="space-y-2">
              {brand.cons.map((con) => (
                <div key={con} className="flex items-start gap-2">
                  <X size={13} className="text-red-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-red-800">{con}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={brand.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            <ExternalLink size={16} />
            Visit {brand.name}
          </a>
          <Link
            href="/#lead-form"
            className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
          >
            <Phone size={16} />
            Get Free Quote
          </Link>
        </div>

        {/* Compare with others */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Compare {brand.name} With</h3>
          <div className="flex flex-wrap gap-2">
            {competitors.map((comp) => (
              <Link
                key={comp.id}
                href={`/compare/${brand.slug}-vs-${comp.slug}`}
                className="px-3 py-2 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {brand.name} vs {comp.name}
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
