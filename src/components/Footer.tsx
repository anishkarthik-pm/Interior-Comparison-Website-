import Link from "next/link";
import { BarChart3, Mail, Phone, MapPin } from "lucide-react";

const comparisons = [
  { href: "/compare/livspace-vs-homelane", label: "Livspace vs Homelane" },
  { href: "/compare/homelane-vs-designcafe", label: "Homelane vs DesignCafe" },
  { href: "/compare/livspace-vs-designcafe", label: "Livspace vs DesignCafe" },
  { href: "/compare/livspace-vs-spacejoy", label: "Livspace vs Spacejoy" },
];

const cityLinks = [
  { href: "/city/bangalore", label: "Interior Designers Bangalore" },
  { href: "/city/mumbai", label: "Interior Designers Mumbai" },
  { href: "/city/delhi", label: "Interior Designers Delhi" },
  { href: "/city/hyderabad", label: "Interior Designers Hyderabad" },
  { href: "/city/chennai", label: "Interior Designers Chennai" },
  { href: "/city/pune", label: "Interior Designers Pune" },
];

const costLinks = [
  { href: "/cost", label: "Interior Cost Calculator" },
  { href: "/cost/2bhk", label: "2BHK Interior Cost India" },
  { href: "/cost/per-sqft", label: "Interior Cost Per Sq Ft" },
  { href: "/cost/modular-kitchen", label: "Modular Kitchen Cost" },
];

const materialLinks = [
  { href: "/materials/bwp-plywood-vs-mdf", label: "BWP Plywood vs MDF" },
  { href: "/materials/laminate-vs-acrylic", label: "Laminate vs Acrylic" },
  { href: "/materials/pvc-vs-plywood", label: "PVC vs Plywood" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BarChart3 size={16} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg">
              Interior<span className="text-blue-400">Compare</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-xs">
            India&apos;s most comprehensive platform to compare interior design brands. Make an informed decision before hiring — compare pricing, materials, warranty and more.
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-400">
              <Mail size={14} />
              <span>hello@interiorcompare.in</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Phone size={14} />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <MapPin size={14} />
              <span>Bangalore, India</span>
            </div>
          </div>
        </div>

        {/* Brand Comparisons */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Brand Comparisons</h3>
          <ul className="space-y-2">
            {comparisons.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Cities */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">By City</h3>
          <ul className="space-y-2">
            {cityLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Cost Guides</h3>
          <ul className="space-y-2">
            {costLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-white font-semibold text-sm mb-3 mt-5">Materials</h3>
          <ul className="space-y-2">
            {materialLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2024 InteriorCompare India. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
