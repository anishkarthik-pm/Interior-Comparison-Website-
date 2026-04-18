"use client";

import { Brand } from "@/types";
import { formatCurrency } from "@/lib/data";
import { Check, Star, MapPin, Shield, Clock, Wrench, Building2, ChevronRight, X } from "lucide-react";
import Link from "next/link";

interface BrandCardProps {
  brand: Brand;
  selected: boolean;
  onSelect: (id: string) => void;
  canSelect: boolean;
}

export default function BrandCard({ brand, selected, onSelect, canSelect }: BrandCardProps) {
  const trustBadge = brand.marketPresence === "High"
    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : brand.marketPresence === "Medium"
    ? "bg-amber-50 text-amber-700 border-amber-200"
    : "bg-blue-50 text-blue-700 border-blue-200";

  return (
    <div
      className={`relative bg-white rounded-2xl border-2 transition-all duration-200 overflow-hidden group ${
        selected
          ? "border-blue-500 shadow-lg shadow-blue-100"
          : "border-slate-100 hover:border-slate-200 hover:shadow-md"
      }`}
    >
      {/* Selection indicator */}
      {selected && (
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={() => onSelect(brand.id)}
            className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shadow-md check-pop"
            aria-label="Deselect brand"
          >
            <Check size={14} className="text-white" strokeWidth={3} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="p-5 pb-4">
        <div className="flex items-start gap-3 mb-4">
          {/* Logo */}
          <div
            className="w-14 h-14 rounded-2xl brand-logo text-white shrink-0 shadow-sm"
            style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}cc)` }}
          >
            {brand.logo}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-slate-900 text-lg leading-tight">{brand.name}</h3>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${trustBadge}`}>
                {brand.marketPresence}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 truncate">{brand.tagline}</p>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.floor(brand.rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-700">{brand.rating}</span>
              <span className="text-xs text-slate-400">({(brand.reviewCount / 1000).toFixed(1)}k)</span>
            </div>
          </div>
        </div>

        {/* Price per sqft — hero stat */}
        <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4">
          <p className="text-xs text-slate-500 mb-0.5">Starting price</p>
          <p className="text-xl font-bold text-slate-900">
            {formatCurrency(brand.pricePerSqft.min)}
            <span className="text-sm font-normal text-slate-500"> – {formatCurrency(brand.pricePerSqft.max)}</span>
            <span className="text-sm font-medium text-slate-500"> / sq ft</span>
          </p>
        </div>

        {/* Trust factors */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <TrustItem
            icon={<Clock size={13} className="text-blue-500" />}
            label="In Market"
            value={`${brand.yearsInMarket} yrs`}
          />
          <TrustItem
            icon={<Shield size={13} className="text-emerald-500" />}
            label="Warranty"
            value={`${brand.warrantyYears} yrs`}
          />
          <TrustItem
            icon={<Clock size={13} className="text-violet-500" />}
            label="Delivery"
            value={`${brand.deliveryDays} days`}
          />
          <TrustItem
            icon={<MapPin size={13} className="text-rose-500" />}
            label="Cities"
            value={`${brand.cityCount}+ cities`}
          />
        </div>

        {/* Hardware brands */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Wrench size={12} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">Hardware</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {brand.hardwareBrands.map((hw) => (
              <span key={hw} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg font-medium">
                {hw}
              </span>
            ))}
          </div>
        </div>

        {/* Cities */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Building2 size={12} className="text-slate-400" />
            <span className="text-xs text-slate-500 font-medium">{brand.showroomCount} showrooms in {brand.cityCount}+ cities</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {brand.popularCities.slice(0, 4).map((city) => (
              <span key={city} className="text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded-lg">
                {city}
              </span>
            ))}
            {brand.popularCities.length > 4 && (
              <span className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded-lg">
                +{brand.popularCities.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-slate-50 px-5 py-4 flex items-center gap-2">
        <button
          onClick={() => onSelect(brand.id)}
          disabled={!canSelect && !selected}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            selected
              ? "bg-blue-50 text-blue-600 border border-blue-200"
              : canSelect
              ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {selected ? (
            <span className="flex items-center justify-center gap-1.5">
              <X size={14} />
              Remove
            </span>
          ) : canSelect ? (
            "Add to Compare"
          ) : (
            "Max 3 brands"
          )}
        </button>

        <Link
          href={`/brands/${brand.slug}`}
          className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all"
          aria-label={`View ${brand.name} details`}
        >
          <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}

function TrustItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-2.5 py-2">
      {icon}
      <div className="min-w-0">
        <p className="text-xs text-slate-400 leading-none">{label}</p>
        <p className="text-xs font-semibold text-slate-700 mt-0.5 truncate">{value}</p>
      </div>
    </div>
  );
}
