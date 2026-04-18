import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteUpload from "@/components/QuoteUpload";
import { CheckCircle, TrendingDown, AlertTriangle, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Interior Quote Analyzer — Detect Hidden Charges & Benchmark Pricing",
  description:
    "Upload your interior design quote and instantly see if you're being overcharged. We benchmark against 50,000+ quotes from Livspace, Homelane, DesignCafe and more.",
  alternates: { canonical: "/quotes" },
};

const features = [
  {
    icon: <FileText size={20} className="text-blue-600" />,
    title: "AI-Powered Extraction",
    desc: "Upload PDF or image quotes. Our AI extracts all line items, materials and hardware specifications automatically.",
    bg: "bg-blue-50",
  },
  {
    icon: <TrendingDown size={20} className="text-emerald-600" />,
    title: "Market Benchmark",
    desc: "Compare your quote against 50,000+ historical quotes from top interior brands across India.",
    bg: "bg-emerald-50",
  },
  {
    icon: <AlertTriangle size={20} className="text-amber-600" />,
    title: "Hidden Cost Detection",
    desc: "Identify items that are commonly bundled, duplicated or overpriced in interior quotes.",
    bg: "bg-amber-50",
  },
  {
    icon: <CheckCircle size={20} className="text-violet-600" />,
    title: "Quality Grade",
    desc: "Get an A–C rating on your quote based on pricing fairness, material quality and completeness.",
    bg: "bg-violet-50",
  },
];

export default function QuotesPage() {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black mb-3">Interior Quote Analyzer</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Stop overpaying. Upload your interior quote and instantly see if the pricing is fair — benchmarked against thousands of real quotes from across India.
          </p>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* How it works */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {features.map(({ icon, title, desc, bg }) => (
            <div key={title} className={`${bg} rounded-2xl p-4`}>
              <div className="mb-2">{icon}</div>
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Upload tool */}
        <QuoteUpload />

        {/* Tips */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Tips Before Accepting a Quote</h2>
          <div className="space-y-3">
            {[
              "Always ask for a detailed BOQ (Bill of Quantities) with material specifications",
              "Verify plywood grade — BWP is water-resistant, BWR is only water-repellent",
              "Check if hardware brands like Hettich or Blum are included, not generic alternatives",
              "Ensure edge banding thickness is specified — 2mm ABS is premium, 0.8mm PVC is basic",
              "Confirm if installation, delivery and GST are included in the quoted price",
              "Ask for 10-year warranty in writing, not just verbally",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-600">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
