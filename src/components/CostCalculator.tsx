"use client";

import { useState } from "react";
import { brands, formatCurrency, costMultipliers, cityPremiums } from "@/lib/data";
import { Calculator, MapPin, Home, IndianRupee, ChevronRight } from "lucide-react";
import Link from "next/link";

const cities = ["Bangalore", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune", "Ahmedabad", "Kolkata", "Gurgaon", "Noida"];
const homeTypes = ["1BHK", "2BHK", "3BHK", "4BHK", "Villa"];
const budgetRanges = [
  { label: "₹3–5 Lakhs", min: 300000, max: 500000 },
  { label: "₹5–8 Lakhs", min: 500000, max: 800000 },
  { label: "₹8–12 Lakhs", min: 800000, max: 1200000 },
  { label: "₹12–20 Lakhs", min: 1200000, max: 2000000 },
  { label: "₹20L+", min: 2000000, max: 5000000 },
];

interface Result {
  min: number;
  max: number;
  recommended: typeof brands;
  breakdown: Record<string, number>;
}

export default function CostCalculator() {
  const [city, setCity] = useState("");
  const [homeType, setHomeType] = useState("");
  const [budgetRange, setBudgetRange] = useState<{ min: number; max: number } | null>(null);
  const [houseSize, setHouseSize] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const calculate = () => {
    if (!city || !homeType || !houseSize || !budgetRange) return;

    const sqft = parseInt(houseSize);
    const cityMult = cityPremiums[city] ?? 1.0;
    const typeMult = costMultipliers[homeType] ?? 1.0;
    const baseMin = 1600;
    const baseMax = 2800;

    const adjMin = Math.round(baseMin * cityMult * typeMult * sqft);
    const adjMax = Math.round(baseMax * cityMult * typeMult * sqft);

    const breakdown = {
      kitchen: Math.round(adjMin * 0.3),
      bedrooms: Math.round(adjMin * 0.35),
      livingRoom: Math.round(adjMin * 0.2),
      bathrooms: Math.round(adjMin * 0.1),
      miscellaneous: Math.round(adjMin * 0.05),
    };

    const recommended = brands
      .filter((b) => b.cities.some((c) => c.toLowerCase() === city.toLowerCase()))
      .filter((b) => b.pricing.estimated2BHK.min <= budgetRange.max)
      .sort((a, b) => a.pricePerSqft.min - b.pricePerSqft.min)
      .slice(0, 3);

    setResult({ min: adjMin, max: adjMax, recommended, breakdown });
  };

  const isValid = city && homeType && houseSize && budgetRange && parseInt(houseSize) > 100;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="calculator">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-violet-600 px-6 py-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Calculator size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Interior Cost Calculator</h2>
            <p className="text-blue-100 text-sm">Get an instant estimate + brand recommendations</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          {/* City */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
              <MapPin size={12} className="text-slate-400" />
              City
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select city</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Home type */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
              <Home size={12} className="text-slate-400" />
              Home Type
            </label>
            <div className="flex flex-wrap gap-2">
              {homeTypes.map((t) => (
                <button
                  key={t}
                  onClick={() => setHomeType(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                    homeType === t
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* House size */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Carpet Area (sq ft)
            </label>
            <input
              type="number"
              value={houseSize}
              onChange={(e) => setHouseSize(e.target.value)}
              placeholder="e.g. 900"
              min={100}
              max={10000}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1.5">
              <IndianRupee size={12} className="text-slate-400" />
              Budget Range
            </label>
            <select
              value={budgetRange ? JSON.stringify(budgetRange) : ""}
              onChange={(e) => setBudgetRange(e.target.value ? JSON.parse(e.target.value) : null)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select budget</option>
              {budgetRanges.map((b) => (
                <option key={b.label} value={JSON.stringify({ min: b.min, max: b.max })}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={calculate}
          disabled={!isValid}
          className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${
            isValid
              ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          Calculate My Interior Cost
        </button>

        {/* Results */}
        {result && (
          <div className="mt-6 space-y-4 fade-in-up">
            {/* Cost estimate */}
            <div className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-2xl p-5">
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Estimated Interior Cost</p>
              <p className="text-3xl font-bold text-slate-900">
                {formatCurrency(result.min)} <span className="text-slate-400 font-normal text-xl">–</span> {formatCurrency(result.max)}
              </p>
              <p className="text-xs text-slate-500 mt-1">For {houseSize} sq ft {homeType} in {city}</p>
            </div>

            {/* Cost breakdown */}
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-3 uppercase tracking-wide">Cost Breakdown</p>
              <div className="space-y-2.5">
                {[
                  { label: "Modular Kitchen", value: result.breakdown.kitchen, color: "bg-blue-500" },
                  { label: "Bedrooms & Wardrobes", value: result.breakdown.bedrooms, color: "bg-violet-500" },
                  { label: "Living Room", value: result.breakdown.livingRoom, color: "bg-emerald-500" },
                  { label: "Bathrooms", value: result.breakdown.bathrooms, color: "bg-amber-500" },
                  { label: "Miscellaneous", value: result.breakdown.miscellaneous, color: "bg-slate-400" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600">{label}</span>
                        <span className="font-semibold text-slate-700">{formatCurrency(value)}</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${color} rounded-full`}
                          style={{ width: `${(value / result.min) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended brands */}
            {result.recommended.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-slate-600 mb-3 uppercase tracking-wide">
                  Recommended Brands for Your Budget
                </p>
                <div className="space-y-2">
                  {result.recommended.map((brand, idx) => (
                    <Link
                      key={brand.id}
                      href={`/brands/${brand.slug}`}
                      className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                    >
                      <span className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-600">
                        {idx + 1}
                      </span>
                      <div
                        className="w-9 h-9 rounded-lg brand-logo text-white text-xs"
                        style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}cc)` }}
                      >
                        {brand.logo}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">{brand.name}</p>
                        <p className="text-xs text-slate-500">
                          {formatCurrency(brand.pricePerSqft.min)}/sq ft · {brand.warrantyYears}yr warranty
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
