import { notFound } from "next/navigation";
import { materialComparisons } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import { Metadata } from "next";
import { Check, X } from "lucide-react";

interface Props {
  params: Promise<{ comparison: string }>;
}

const materialDetails: Record<string, {
  m1: { pros: string[]; cons: string[]; bestFor: string; cost: string };
  m2: { pros: string[]; cons: string[]; bestFor: string; cost: string };
  verdict: string;
}> = {
  "bwp-plywood-vs-mdf": {
    m1: {
      pros: ["Extremely water resistant — survives flooding", "Holds screws tightly for heavy loads", "Stronger structural integrity", "Long-lasting — 15+ years with proper care"],
      cons: ["Costs 40–60% more than MDF", "Heavier and harder to cut precisely", "Can warp if not sealed properly"],
      bestFor: "Kitchen cabinets, bathroom vanities, any moisture-prone areas",
      cost: "₹120–180/sq ft",
    },
    m2: {
      pros: ["Smooth surface — ideal for high-gloss finishes", "Cheaper than BWP plywood", "Uniform density throughout", "Better for intricate profiles and routed designs"],
      cons: ["Swells permanently when wet", "Doesn't hold screws as well as plywood", "Heavier than plywood", "Not suitable for bathrooms or wet areas"],
      bestFor: "Bedroom wardrobes, TV units, interior furniture away from moisture",
      cost: "₹70–110/sq ft",
    },
    verdict: "For kitchens and bathrooms, always choose BWP plywood. For bedroom furniture and living spaces away from moisture, MDF offers a cost-effective alternative with a superior surface finish.",
  },
  "laminate-vs-acrylic": {
    m1: {
      pros: ["Highly durable — scratch and heat resistant", "Wide range of textures and patterns", "Easy to maintain and clean", "Cost-effective option"],
      cons: ["Less glossy than acrylic", "Can peel at edges over time if poorly applied", "Limited depth in solid colors"],
      bestFor: "Budget to mid-range kitchens, wardrobes, functional areas",
      cost: "₹150–400/sq ft",
    },
    m2: {
      pros: ["High-gloss mirror finish", "Extremely premium visual appeal", "Available in deep, rich colors", "Adds significant resale value"],
      cons: ["Scratches easily — shows fingerprints", "2–3x more expensive than laminate", "Difficult to repair if scratched", "Not suitable for high-use areas"],
      bestFor: "Premium kitchen shutters, luxury living room furniture, display pieces",
      cost: "₹400–900/sq ft",
    },
    verdict: "For most Indian kitchens, high-quality laminate (Greenlam, Merino, Century) is the practical choice. Acrylic makes sense for premium showcase areas where aesthetics matter most, but budget for higher maintenance.",
  },
  "pvc-vs-plywood": {
    m1: {
      pros: ["100% waterproof — no swelling", "Termite-proof", "Low maintenance", "Lightweight", "Cheaper alternative for wet areas"],
      cons: ["Cannot hold heavy loads as well as plywood", "Limited design options", "Can fade in direct sunlight", "Difficult to repair once damaged"],
      bestFor: "Bathroom cabinets, utility areas, budget kitchen profiles",
      cost: "₹80–150/sq ft",
    },
    m2: {
      pros: ["Superior strength and load-bearing capacity", "Better screw holding", "More design flexibility", "Long-lasting with proper care", "Higher resale appeal"],
      cons: ["Not waterproof — needs proper sealing", "More expensive than PVC", "Susceptible to termites if untreated"],
      bestFor: "Most interior furniture — kitchens, wardrobes, living spaces",
      cost: "₹120–200/sq ft",
    },
    verdict: "PVC is excellent for extreme wet areas like bathrooms. For everything else — kitchens, wardrobes, living — BWP plywood remains the gold standard for longevity and structural integrity.",
  },
};

export async function generateStaticParams() {
  return materialComparisons.map((m) => ({ comparison: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { comparison: slug } = await params;
  const mc = materialComparisons.find((m) => m.slug === slug);
  if (!mc) return {};
  return {
    title: `${mc.title} — Which is Better for Indian Homes? 2024`,
    description: mc.description,
    alternates: { canonical: `/materials/${slug}` },
  };
}

export default async function MaterialComparisonPage({ params }: Props) {
  const { comparison: slug } = await params;
  const mc = materialComparisons.find((m) => m.slug === slug);
  if (!mc) notFound();

  const detail = materialDetails[slug];
  if (!detail) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${mc.title} — Complete Guide`,
    description: mc.description,
    datePublished: "2024-01-01",
    author: { "@type": "Organization", name: "InteriorCompare" },
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-400 text-sm mb-2">Material Guide</p>
          <h1 className="text-4xl font-black mb-3">{mc.title}</h1>
          <p className="text-slate-400">{mc.description}</p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Side-by-side comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: mc.material1, data: detail.m1, color: "blue" },
            { name: mc.material2, data: detail.m2, color: "violet" },
          ].map(({ name, data, color }) => (
            <div key={name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <div className={`inline-block px-3 py-1 rounded-xl text-sm font-bold mb-4 ${
                color === "blue" ? "bg-blue-50 text-blue-700" : "bg-violet-50 text-violet-700"
              }`}>
                {name}
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Pros</p>
                <div className="space-y-1.5">
                  {data.pros.map((p) => (
                    <div key={p} className="flex items-start gap-2">
                      <Check size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-600">{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Cons</p>
                <div className="space-y-1.5">
                  {data.cons.map((c) => (
                    <div key={c} className="flex items-start gap-2">
                      <X size={13} className="text-red-400 mt-0.5 shrink-0" />
                      <span className="text-sm text-slate-600">{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-50 space-y-2">
                <div>
                  <p className="text-xs text-slate-400">Best for</p>
                  <p className="text-sm font-medium text-slate-700">{data.bestFor}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Approx cost</p>
                  <p className="text-sm font-bold text-slate-900">{data.cost}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Our Verdict</h2>
          <p className="text-slate-700 leading-relaxed">{detail.verdict}</p>
        </div>

        {/* Other comparisons */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-semibold text-slate-800 mb-3">Other Material Guides</h3>
          <div className="flex flex-wrap gap-2">
            {materialComparisons.filter((m) => m.slug !== slug).map((m) => (
              <a
                key={m.slug}
                href={`/materials/${m.slug}`}
                className="px-3 py-1.5 bg-slate-50 text-slate-600 text-sm rounded-xl hover:bg-blue-50 hover:text-blue-600 border border-slate-100 transition-colors"
              >
                {m.title}
              </a>
            ))}
          </div>
        </div>

        {/* Lead form */}
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-slate-900 mb-4 text-center">Not sure which material to choose?</h2>
          <LeadForm />
        </div>
      </main>

      <Footer />
    </>
  );
}
