"use client";

import { useState } from "react";
import { designItems, formatCurrency, getBrandById } from "@/lib/data";
import { DesignItem } from "@/types";
import { Layers, IndianRupee, Tag } from "lucide-react";

const categories: { key: DesignItem["category"] | "all"; label: string; emoji: string }[] = [
  { key: "all", label: "All", emoji: "🏠" },
  { key: "kitchen", label: "Kitchen", emoji: "🍳" },
  { key: "wardrobe", label: "Wardrobe", emoji: "👔" },
  { key: "bedroom", label: "Bedroom", emoji: "🛏" },
  { key: "living", label: "Living Room", emoji: "🛋" },
  { key: "tvunit", label: "TV Unit", emoji: "📺" },
];

const categoryGradients: Record<string, string> = {
  kitchen: "from-orange-400 to-amber-500",
  wardrobe: "from-violet-400 to-purple-600",
  bedroom: "from-blue-400 to-cyan-500",
  living: "from-emerald-400 to-teal-500",
  tvunit: "from-rose-400 to-pink-500",
};

const categoryPatterns: Record<string, string> = {
  kitchen: "🍳",
  wardrobe: "👔",
  bedroom: "🛏",
  living: "🛋",
  tvunit: "📺",
};

export default function DesignGallery() {
  const [activeCategory, setActiveCategory] = useState<DesignItem["category"] | "all">("all");

  const filtered = activeCategory === "all"
    ? designItems
    : designItems.filter((d) => d.category === activeCategory);

  return (
    <div>
      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {categories.map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap border transition-all shrink-0 ${
              activeCategory === key
                ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-200 hover:bg-blue-50"
            }`}
          >
            <span>{emoji}</span>
            {label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const brandRefs = item.brands.slice(0, 2).map((id) => getBrandById(id)).filter(Boolean);

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-md hover:border-slate-200 transition-all group"
            >
              {/* Image placeholder with gradient */}
              <div className={`h-44 bg-gradient-to-br ${categoryGradients[item.category]} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-30">
                  {categoryPatterns[item.category]}
                </div>
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-xs font-semibold text-white/90 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg">
                    {item.style}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2">{item.title}</h3>

                {/* Cost */}
                <div className="flex items-center gap-1.5 mb-3">
                  <IndianRupee size={12} className="text-emerald-500" />
                  <span className="text-sm font-bold text-emerald-600">
                    {formatCurrency(item.estimatedCost.min)} – {formatCurrency(item.estimatedCost.max)}
                  </span>
                </div>

                {/* Materials */}
                <div className="mb-3">
                  <div className="flex items-center gap-1 mb-1.5">
                    <Layers size={11} className="text-slate-400" />
                    <span className="text-xs text-slate-400">Materials</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.materials.slice(0, 2).map((m) => (
                      <span key={m} className="text-xs bg-slate-50 text-slate-600 px-2 py-0.5 rounded-lg">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Available from brands */}
                {brandRefs.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1 mb-1.5">
                      <Tag size={11} className="text-slate-400" />
                      <span className="text-xs text-slate-400">Available from</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {brandRefs.map((brand) => brand && (
                        <div
                          key={brand.id}
                          className="w-6 h-6 rounded-lg brand-logo text-white text-xs"
                          style={{ background: brand.colors.primary }}
                          title={brand.name}
                        >
                          {brand.logo}
                        </div>
                      ))}
                      {item.brands.length > 2 && (
                        <span className="text-xs text-slate-400">+{item.brands.length - 2}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
