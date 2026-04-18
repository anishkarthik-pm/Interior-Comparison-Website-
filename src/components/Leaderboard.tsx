import { brands } from "@/lib/data";
import { Trophy, TrendingUp, MapPin, Briefcase, Star } from "lucide-react";
import Link from "next/link";

const rankedBrands = [...brands].sort((a, b) => a.rank - b.rank);

const presenceColor: Record<string, string> = {
  High: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  Growing: "bg-blue-100 text-blue-700",
};

const rankStyle = ["", "bg-amber-400", "bg-slate-400", "bg-amber-700"];

export default function Leaderboard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-5 py-5 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center">
            <Trophy size={18} className="text-amber-500" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-lg">Interior Brand Leaderboard</h2>
            <p className="text-xs text-slate-500">Ranked by market presence, experience & reach</p>
          </div>
        </div>
      </div>

      {/* Column headers */}
      <div className="hidden sm:grid grid-cols-12 gap-2 px-5 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider border-b border-slate-50 bg-slate-50/50">
        <span className="col-span-1">#</span>
        <span className="col-span-3">Brand</span>
        <span className="col-span-2 text-center">Rating</span>
        <span className="col-span-2 text-center">Cities</span>
        <span className="col-span-2 text-center">Projects</span>
        <span className="col-span-2 text-center">Presence</span>
      </div>

      {/* Brand rows */}
      <div className="divide-y divide-slate-50">
        {rankedBrands.map((brand, idx) => (
          <Link
            key={brand.id}
            href={`/brands/${brand.slug}`}
            className="flex sm:grid sm:grid-cols-12 items-center gap-3 sm:gap-2 px-5 py-4 hover:bg-slate-50 transition-colors"
          >
            {/* Rank */}
            <div className="sm:col-span-1 flex items-center">
              {idx < 3 ? (
                <div className={`w-7 h-7 rounded-full ${rankStyle[idx + 1]} flex items-center justify-center shadow-sm`}>
                  <Trophy size={13} className="text-white" />
                </div>
              ) : (
                <span className="w-7 h-7 flex items-center justify-center text-sm font-bold text-slate-400">
                  {idx + 1}
                </span>
              )}
            </div>

            {/* Brand info */}
            <div className="sm:col-span-3 flex items-center gap-2.5 flex-1 sm:flex-none">
              <div
                className="w-10 h-10 rounded-xl brand-logo text-white text-xs shrink-0 shadow-sm"
                style={{ background: `linear-gradient(135deg, ${brand.colors.primary}, ${brand.colors.primary}bb)` }}
              >
                {brand.logo}
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">{brand.name}</p>
                <p className="text-xs text-slate-400">{brand.yearsInMarket} yrs · est {brand.founded}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="sm:col-span-2 hidden sm:flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Star size={13} className="text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold text-slate-700">{brand.rating}</span>
              </div>
              <span className="text-xs text-slate-400">{(brand.reviewCount / 1000).toFixed(1)}k reviews</span>
            </div>

            {/* Cities */}
            <div className="sm:col-span-2 hidden sm:flex flex-col items-center">
              <div className="flex items-center gap-1">
                <MapPin size={12} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">{brand.cityCount}</span>
              </div>
              <span className="text-xs text-slate-400">{brand.showroomCount} showrooms</span>
            </div>

            {/* Projects */}
            <div className="sm:col-span-2 hidden sm:flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Briefcase size={12} className="text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">
                  {(brand.projectsCompleted / 1000).toFixed(0)}K+
                </span>
              </div>
              <span className="text-xs text-slate-400">{brand.designersCount}+ designers</span>
            </div>

            {/* Market Presence */}
            <div className="sm:col-span-2 flex sm:justify-center">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${presenceColor[brand.marketPresence]}`}>
                <span className="flex items-center gap-1">
                  <TrendingUp size={10} />
                  {brand.marketPresence}
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">
        <p className="text-xs text-slate-400 text-center">
          Rankings based on years in market, projects completed, city coverage, and funding raised.
        </p>
      </div>
    </div>
  );
}
