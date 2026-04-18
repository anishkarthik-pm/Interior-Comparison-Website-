import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { newsItems } from "@/lib/data";
import { Calendar, Tag, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Interior Design News India — New Launches, Hardware & Brands",
  description:
    "Latest news in the Indian interior design ecosystem. New product launches from Hettich, Blum, Hafele, Ebco, Livspace and more.",
  alternates: { canonical: "/news" },
};

const brandColors: Record<string, string> = {
  Hettich: "bg-blue-100 text-blue-700",
  Blum: "bg-violet-100 text-violet-700",
  Hafele: "bg-emerald-100 text-emerald-700",
  Greenlam: "bg-amber-100 text-amber-700",
  Ebco: "bg-rose-100 text-rose-700",
  Livspace: "bg-blue-100 text-blue-700",
};

const categoryIcons: Record<string, string> = {
  "Hardware Launch": "🔩",
  "Brand News": "📢",
  "Material Launch": "🪵",
};

export default function NewsPage() {
  const featured = newsItems[0];
  const rest = newsItems.slice(1);

  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black mb-3">Interior Industry News</h1>
          <p className="text-slate-400">New launches, brand updates and product innovations from the Indian interior ecosystem</p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Featured story */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-6xl">
            {categoryIcons[featured.category] ?? "📰"}
          </div>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${brandColors[featured.brand] ?? "bg-slate-100 text-slate-600"}`}>
                {featured.brand}
              </span>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Tag size={10} />
                {featured.category}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">{featured.title}</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">{featured.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar size={12} />
                {new Date(featured.publishDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </div>
              <button className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700">
                Read more <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {rest.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-4xl">
                {categoryIcons[item.category] ?? "📰"}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${brandColors[item.brand] ?? "bg-slate-100 text-slate-600"}`}>
                    {item.brand}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 text-sm mb-2 leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-500 mb-3 line-clamp-2">{item.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(item.publishDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                  </span>
                  <button className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-0.5">
                    Read <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand filter */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Filter by Brand</h3>
          <div className="flex flex-wrap gap-2">
            {["Hettich", "Blum", "Hafele", "Ebco", "Greenlam", "Livspace", "Homelane"].map((brand) => (
              <button
                key={brand}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${brandColors[brand] ?? "bg-slate-50 text-slate-600 border-slate-200"} hover:opacity-80`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* SEO text */}
        <div className="bg-slate-50 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3">About Interior Industry News</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We track new product launches, brand expansions, and innovations across the Indian interior design ecosystem. From new hardware systems by Hettich and Blum to new laminate collections by Greenlam and Merino, we keep you informed about the latest developments that affect your home interior decisions.
          </p>
        </div>
      </main>

      <Link
        href="/#lead-form"
        className="fixed bottom-6 right-6 px-5 py-3 bg-blue-600 text-white text-sm font-bold rounded-2xl shadow-lg hover:bg-blue-700 transition-colors z-50"
      >
        Get Free Estimate
      </Link>

      <Footer />
    </>
  );
}
