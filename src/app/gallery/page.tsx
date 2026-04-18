import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DesignGallery from "@/components/DesignGallery";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Interior Design Gallery — Kitchen, Wardrobe, Bedroom Ideas 2024",
  description:
    "Browse 100+ interior design ideas for modular kitchens, wardrobes, bedrooms and living rooms. Estimated costs and brand recommendations for Indian homes.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black mb-3">Interior Design Gallery</h1>
          <p className="text-slate-400">
            Browse designs by category. Prices, materials and brand references included.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <DesignGallery />
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-slate-900 mb-4 text-center">Like a design? Get a quote</h2>
          <LeadForm />
        </div>
      </main>

      <Footer />
    </>
  );
}
