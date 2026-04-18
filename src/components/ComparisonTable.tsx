"use client";

import { Brand } from "@/types";
import { formatCurrency } from "@/lib/data";
import { Check, X, ExternalLink, Star, Shield, Clock, MapPin, ArrowLeft, Phone, FileText, Layers } from "lucide-react";
import Link from "next/link";

interface ComparisonTableProps {
  brands: Brand[];
  onReset: () => void;
}

interface RowItem {
  label: string;
  key: string;
  render: (brand: Brand) => React.ReactNode;
}

const BoolIcon = ({ value }: { value: boolean }) =>
  value ? (
    <span className="inline-flex items-center justify-center w-6 h-6 bg-emerald-50 rounded-full">
      <Check size={14} className="text-emerald-600" strokeWidth={2.5} />
    </span>
  ) : (
    <span className="inline-flex items-center justify-center w-6 h-6 bg-red-50 rounded-full">
      <X size={14} className="text-red-500" strokeWidth={2.5} />
    </span>
  );

const sectionData: { title: string; icon: React.ReactNode; rows: RowItem[] }[] = [
  {
    title: "Pricing",
    icon: <span className="text-lg">₹</span>,
    rows: [
      { label: "Price per sq ft", key: "price_sqft", render: (b) => `${formatCurrency(b.pricePerSqft.min)} – ${formatCurrency(b.pricePerSqft.max)}` },
      { label: "Estimated 2BHK", key: "2bhk", render: (b) => `${formatCurrency(b.pricing.estimated2BHK.min)} – ${formatCurrency(b.pricing.estimated2BHK.max)}` },
      { label: "Wardrobe cost", key: "wardrobe", render: (b) => `${formatCurrency(b.pricing.wardrobeCost.min)} – ${formatCurrency(b.pricing.wardrobeCost.max)}` },
      { label: "Kitchen cost", key: "kitchen", render: (b) => `${formatCurrency(b.pricing.kitchenCost.min)} – ${formatCurrency(b.pricing.kitchenCost.max)}` },
      { label: "Hidden charges", key: "hidden", render: (b) => <BoolIcon value={!b.pricing.hiddenCharges} /> },
    ],
  },
  {
    title: "Materials",
    icon: <Layers size={16} />,
    rows: [
      { label: "Plywood type", key: "plywood", render: (b) => b.materials.plywoodType },
      { label: "MDF / HDF usage", key: "mdf", render: (b) => b.materials.mdfHdf },
      { label: "Laminate quality", key: "laminate", render: (b) => b.materials.laminateQuality },
      { label: "Edge banding", key: "edge", render: (b) => b.materials.edgeBanding },
      { label: "Back panel", key: "backpanel", render: (b) => b.materials.backPanel },
    ],
  },
  {
    title: "Hardware",
    icon: <span className="text-base">🔩</span>,
    rows: [
      { label: "Hardware brands", key: "hwbrands", render: (b) => b.hardwareBrands.join(", ") },
      { label: "Hardware warranty", key: "hwwarranty", render: (b) => `${b.warrantyYears} years` },
    ],
  },
  {
    title: "Design Experience",
    icon: <span className="text-base">🎨</span>,
    rows: [
      { label: "Free consultation", key: "consult", render: (b) => <BoolIcon value={b.design.freeConsultation} /> },
      { label: "3D design", key: "3d", render: (b) => <BoolIcon value={b.design.design3D} /> },
      { label: "Design revisions", key: "revisions", render: (b) => `${b.design.revisions} times` },
    ],
  },
  {
    title: "Delivery",
    icon: <Clock size={16} />,
    rows: [
      { label: "Avg project timeline", key: "timeline", render: (b) => `${b.delivery.avgTimeline} days` },
      { label: "Installation duration", key: "install", render: (b) => `${b.delivery.installationDays} days` },
      { label: "Delay penalties", key: "penalty", render: (b) => <BoolIcon value={b.delivery.delayPenalty} /> },
    ],
  },
  {
    title: "Warranty",
    icon: <Shield size={16} />,
    rows: [
      { label: "Product warranty", key: "prodwarr", render: (b) => `${b.warranty.productYears} years` },
      { label: "Service warranty", key: "servwarr", render: (b) => `${b.warranty.serviceYears} year` },
    ],
  },
  {
    title: "Transparency",
    icon: <FileText size={16} />,
    rows: [
      { label: "Material spec sheet", key: "matsheet", render: (b) => <BoolIcon value={b.transparency.materialSheet} /> },
      { label: "BOQ available", key: "boq", render: (b) => <BoolIcon value={b.transparency.boqAvailable} /> },
      { label: "Price breakdown", key: "pricebk", render: (b) => <BoolIcon value={b.transparency.priceBreakdown} /> },
    ],
  },
  {
    title: "Showrooms",
    icon: <MapPin size={16} />,
    rows: [
      { label: "Cities served", key: "cities", render: (b) => `${b.cityCount}+ cities` },
      { label: "Number of showrooms", key: "showrooms", render: (b) => `${b.showroomCount} showrooms` },
    ],
  },
  {
    title: "Market Presence",
    icon: <Star size={16} />,
    rows: [
      { label: "Years in market", key: "years", render: (b) => `${b.yearsInMarket} years (est. ${b.founded})` },
      { label: "Projects completed", key: "projects", render: (b) => `${(b.projectsCompleted / 1000).toFixed(0)}K+` },
      { label: "Number of designers", key: "designers", render: (b) => `${b.designersCount}+` },
      { label: "Market presence", key: "presence", render: (b) => (
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          b.marketPresence === "High" ? "bg-emerald-50 text-emerald-700" :
          b.marketPresence === "Medium" ? "bg-amber-50 text-amber-700" :
          "bg-blue-50 text-blue-700"
        }`}>{b.marketPresence}</span>
      )},
      { label: "Funding raised", key: "funding", render: (b) => b.fundingRaised },
    ],
  },
];

export default function ComparisonTable({ brands, onReset }: ComparisonTableProps) {
  if (brands.length === 0) return null;

  const colWidth = brands.length === 1 ? "w-72" : brands.length === 2 ? "w-56" : "w-48";

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Back button */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={16} />
          Edit selection
        </button>
        <span className="text-xs text-slate-400 font-medium">
          Comparing {brands.length} brand{brands.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="comparison-scroll">
        <table className="w-full">
          {/* Brand header row */}
          <thead>
            <tr className="sticky-header bg-white border-b border-slate-100">
              <th className="text-left px-5 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider w-40 shrink-0">
                Feature
              </th>
              {brands.map((brand) => (
                <th key={brand.id} className={`${colWidth} px-4 py-4 text-center`}>
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="w-12 h-12 rounded-xl brand-logo text-white text-sm shadow-sm"
                      style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}bb)` }}
                    >
                      {brand.logo}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{brand.name}</p>
                      <div className="flex items-center justify-center gap-1 mt-0.5">
                        <Star size={10} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs text-slate-500">{brand.rating}</span>
                      </div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sectionData.map((section) => (
              <>
                {/* Section header */}
                <tr key={`section-${section.title}`} className="bg-slate-50">
                  <td
                    colSpan={brands.length + 1}
                    className="px-5 py-3 text-xs font-bold text-slate-600 uppercase tracking-wider"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-slate-400">{section.icon}</span>
                      {section.title}
                    </span>
                  </td>
                </tr>

                {/* Section rows */}
                {section.rows.map((row, rowIdx) => (
                  <tr
                    key={`${section.title}-${row.key}`}
                    className={`comparison-row border-b border-slate-50 transition-colors ${rowIdx % 2 === 0 ? "bg-white" : "bg-slate-50/30"}`}
                  >
                    <td className="px-5 py-3.5 text-xs font-medium text-slate-500 w-40 whitespace-nowrap">
                      {row.label}
                    </td>
                    {brands.map((brand) => (
                      <td key={brand.id} className={`${colWidth} px-4 py-3.5 text-center text-sm text-slate-700`}>
                        {row.render(brand)}
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            ))}

            {/* CTAs */}
            <tr className="bg-white">
              <td className="px-5 py-5 text-xs font-medium text-slate-400">Actions</td>
              {brands.map((brand) => (
                <td key={brand.id} className={`${colWidth} px-4 py-5`}>
                  <div className="flex flex-col gap-2">
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      <ExternalLink size={12} />
                      Visit Website
                    </a>
                    <Link
                      href={`/#lead-form?brand=${brand.id}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 border border-slate-200 text-slate-600 text-xs font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <Phone size={12} />
                      Get Quote
                    </Link>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
