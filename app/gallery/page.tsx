"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import DonationModal from "@/components/DonationModal";
import GalleryModal from "@/components/GalleryModal";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import { ArrowLeft, Camera, Sparkles } from "lucide-react";

export default function DedicatedGalleryPage() {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(GALLERY_ITEMS.map((i) => i.category)))],
    []
  );

  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.category === activeCategory),
    [activeCategory]
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar onOpenDonation={() => setIsDonationOpen(true)} />
      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
      <GalleryModal item={selectedGalleryItem} onClose={() => setSelectedGalleryItem(null)} />

      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center space-x-3 text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Camera className="w-4 h-4" />
            <span>Documented Outreach Gallery</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Quantum Minds Africa In Action
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore authentic documented photography from Quantum Minds Africa Initiative (QMAI) school outreach sessions, hands-on physics experiments, and learning material distributions across Nigerian public schools.
          </p>
        </div>
      </section>

      {/* Category Filters + Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Link to Full Editorial Outreach Reports */}
        <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-amber-400">
              New Field Reports Published
            </p>
            <h2 className="text-base sm:text-lg font-extrabold">
              Read the full Okun Ajah (Gravity) &amp; Olomu Secondary School (Thermal Physics) reports
            </h2>
            <p className="text-xs text-slate-300">
              Includes full session write-ups, students reached, instructional hours delivered, learning outcomes, and captioned photo sets.
            </p>
          </div>
          <Link
            href="/outreach"
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors"
          >
            View Outreach Reports →
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? "bg-slate-900 text-amber-400 shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedGalleryItem(item)}
              className="carenest-card cursor-pointer overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 font-bold text-[10px] uppercase px-3 py-1 rounded-full border border-white/20">
                  {item.category}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-2 flex items-center space-x-1 text-xs font-bold text-amber-600 group-hover:underline">
                  <span>Inspect High-Res Photo</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
