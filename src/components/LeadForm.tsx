"use client";

import { useState } from "react";
import { User, MapPin, Phone, IndianRupee, Home, CheckCircle } from "lucide-react";

const cities = ["Bangalore", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune", "Ahmedabad", "Kolkata", "Gurgaon", "Noida", "Other"];
const budgets = ["Under ₹3L", "₹3–5L", "₹5–8L", "₹8–12L", "₹12–20L", "₹20L+"];
const houseSizes = ["Under 500 sq ft", "500–800 sq ft", "800–1200 sq ft", "1200–1800 sq ft", "1800+ sq ft"];

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", city: "", phone: "", budget: "", houseSize: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.phone || form.phone.length < 10) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">You&apos;re all set!</h3>
        <p className="text-slate-500 text-sm mb-4">
          Our interior design expert will call you within 2 hours to understand your requirements and give you a personalised recommendation.
        </p>
        <div className="bg-blue-50 rounded-xl px-4 py-3 text-sm text-blue-600 font-medium">
          We have matched you with 3 brands in {form.city} within your budget.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden" id="lead-form">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 px-6 py-5">
        <h2 className="text-lg font-bold text-white mb-1">Get Free Expert Guidance</h2>
        <p className="text-slate-400 text-sm">We&apos;ll match you with the right brand and connect you in 2 hours.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <User size={12} className="text-slate-400" />
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Rahul Sharma"
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* City */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <MapPin size={12} className="text-slate-400" />
            City *
          </label>
          <select
            required
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select your city</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <Phone size={12} className="text-slate-400" />
            Phone Number *
          </label>
          <div className="flex">
            <span className="px-3 py-2.5 bg-slate-100 border border-r-0 border-slate-200 rounded-l-xl text-sm text-slate-500">
              +91
            </span>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
              placeholder="98765 43210"
              maxLength={10}
              className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-r-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <IndianRupee size={12} className="text-slate-400" />
            Budget Range
          </label>
          <div className="flex flex-wrap gap-2">
            {budgets.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setForm({ ...form, budget: b })}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                  form.budget === b
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* House Size */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <Home size={12} className="text-slate-400" />
            House Size
          </label>
          <select
            value={form.houseSize}
            onChange={(e) => setForm({ ...form, houseSize: e.target.value })}
            className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select size</option>
            {houseSizes.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Get Free Estimate →"}
        </button>

        <p className="text-center text-xs text-slate-400">
          No spam. Your details are used only to connect you with verified interior brands.
        </p>
      </form>
    </div>
  );
}
