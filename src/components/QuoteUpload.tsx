"use client";

import { useState } from "react";
import { Upload, FileText, AlertTriangle, CheckCircle, TrendingDown, Info } from "lucide-react";

interface QuoteAnalysis {
  items: { name: string; qty: number; rate: number; total: number; status: "fair" | "overpriced" | "good" }[];
  totalBrand: number;
  marketAvg: number;
  savings: number;
  alerts: string[];
  grade: "A" | "B" | "C";
}

const sampleAnalysis: QuoteAnalysis = {
  items: [
    { name: "Modular Kitchen (L-Shape, 10ft)", qty: 1, rate: 185000, total: 185000, status: "overpriced" },
    { name: "Master Bedroom Wardrobe (3-door)", qty: 1, rate: 68000, total: 68000, status: "fair" },
    { name: "Kid Bedroom Wardrobe (2-door)", qty: 1, rate: 38000, total: 38000, status: "good" },
    { name: "TV Unit with Storage", qty: 1, rate: 42000, total: 42000, status: "overpriced" },
    { name: "Living Room False Ceiling", qty: 1, rate: 35000, total: 35000, status: "fair" },
    { name: "Installation Charges", qty: 1, rate: 28000, total: 28000, status: "overpriced" },
  ],
  totalBrand: 396000,
  marketAvg: 310000,
  savings: 86000,
  alerts: [
    "Kitchen quote is 22% above market average for L-shape 10ft",
    "TV unit price includes hidden hardware premium — verify brand",
    "Installation charges are separately added but often included by other brands",
    "No mention of edge banding thickness in the spec sheet",
  ],
  grade: "C",
};

const statusStyle: Record<string, string> = {
  fair: "bg-amber-50 text-amber-700",
  overpriced: "bg-red-50 text-red-700",
  good: "bg-emerald-50 text-emerald-700",
};

const statusLabel: Record<string, string> = {
  fair: "Market Rate",
  overpriced: "Overpriced",
  good: "Good Deal",
};

export default function QuoteUpload() {
  const [step, setStep] = useState<"upload" | "analyzing" | "result">("upload");
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = () => {
    setStep("analyzing");
    setTimeout(() => setStep("result"), 2000);
  };

  if (step === "result") {
    return (
      <div className="space-y-4">
        {/* Grade */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black ${
              sampleAnalysis.grade === "A" ? "bg-emerald-100 text-emerald-600" :
              sampleAnalysis.grade === "B" ? "bg-amber-100 text-amber-600" :
              "bg-red-100 text-red-600"
            }`}>
              {sampleAnalysis.grade}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Quote Analysis Complete</h3>
              <p className="text-slate-500 text-sm">Your quote is {sampleAnalysis.grade === "A" ? "excellent" : sampleAnalysis.grade === "B" ? "average" : "overpriced"} compared to market</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">Quote Total</p>
              <p className="font-bold text-slate-900">₹{(sampleAnalysis.totalBrand / 100000).toFixed(1)}L</p>
            </div>
            <div className="text-center bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">Market Avg</p>
              <p className="font-bold text-emerald-600">₹{(sampleAnalysis.marketAvg / 100000).toFixed(1)}L</p>
            </div>
            <div className="text-center bg-red-50 rounded-xl p-3">
              <p className="text-xs text-red-600 mb-1">You&apos;re paying</p>
              <p className="font-bold text-red-600">+₹{(sampleAnalysis.savings / 1000).toFixed(0)}K</p>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle size={16} className="text-amber-500" />
            Hidden Cost Alerts
          </h4>
          <div className="space-y-2">
            {sampleAnalysis.alerts.map((alert, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 bg-amber-50 rounded-xl">
                <AlertTriangle size={13} className="text-amber-500 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-800">{alert}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Line items */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-50">
            <h4 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileText size={16} className="text-slate-500" />
              Item-by-Item Breakdown
            </h4>
          </div>
          <div className="divide-y divide-slate-50">
            {sampleAnalysis.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5 gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-700 truncate">{item.name}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="text-sm font-semibold text-slate-800">₹{item.total.toLocaleString()}</p>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-lg ${statusStyle[item.status]}`}>
                    {statusLabel[item.status]}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 py-4 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingDown size={14} className="text-emerald-500" />
              <span className="text-sm font-medium text-slate-600">Potential savings if negotiated</span>
            </div>
            <span className="font-bold text-emerald-600">₹{(sampleAnalysis.savings / 1000).toFixed(0)}K</span>
          </div>
        </div>

        <button
          onClick={() => setStep("upload")}
          className="w-full py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Analyze Another Quote
        </button>
      </div>
    );
  }

  if (step === "analyzing") {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-10 text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-5" />
        <h3 className="font-bold text-slate-900 text-lg mb-2">Analyzing your quote...</h3>
        <p className="text-slate-500 text-sm">Comparing against 50,000+ interior quotes in our database</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <FileText size={20} className="text-blue-600" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-lg">Quote Analyzer</h2>
            <p className="text-slate-500 text-sm">Upload your interior quote and we&apos;ll benchmark it</p>
          </div>
        </div>

        {/* Upload zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(); }}
          onClick={handleUpload}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
            dragOver ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
          }`}
        >
          <Upload size={32} className="text-slate-300 mx-auto mb-3" />
          <p className="font-semibold text-slate-700 mb-1">Drop your quote here</p>
          <p className="text-sm text-slate-400 mb-4">Supports PDF and image files</p>
          <button className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors">
            Browse Files
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          {[
            { icon: <CheckCircle size={15} className="text-emerald-500" />, text: "Extract all line items" },
            { icon: <AlertTriangle size={15} className="text-amber-500" />, text: "Detect hidden charges" },
            { icon: <TrendingDown size={15} className="text-blue-500" />, text: "Find savings opportunities" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
              {icon}
              <span className="text-xs font-medium text-slate-600">{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-2 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <Info size={15} className="text-blue-500 mt-0.5 shrink-0" />
        <p className="text-xs text-blue-700">
          <strong>Demo mode:</strong> Click the upload area to see a sample quote analysis. In production, this connects to an AI extraction pipeline.
        </p>
      </div>
    </div>
  );
}
