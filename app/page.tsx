"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import DonationModal from "@/components/DonationModal";
import GalleryModal from "@/components/GalleryModal";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Camera,
  Sparkles,
  Star,
} from "lucide-react";

export default function Home() {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  const featuredGalleryItems = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 selection:bg-amber-400 selection:text-slate-950 font-sans">
      <Navbar onOpenDonation={() => setIsDonationOpen(true)} />
      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />
      <GalleryModal item={selectedGalleryItem} onClose={() => setSelectedGalleryItem(null)} />

      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-2xl min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/gallery/qm_1.jpg"
              alt="Quantum Minds Africa Interactive Science Outreach"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-2xl text-white space-y-5">
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Atom className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">Making Physics &amp; Science Simple</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Making Science Simple <br />
              <span className="text-amber-400">For Nigerian Students</span>
            </h1>

            <p className="text-xs sm:text-base text-slate-200 leading-relaxed max-w-xl">
              Quantum Minds Africa Initiative (QMAI) bridges the STEM education gap through interactive school outreach, hands-on physics experiments, and simplified study materials for public school students across Nigeria.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
              <Link
                href="/donate"
                className="carenest-btn-primary text-xs sm:text-sm shadow-xl hover:scale-[1.02] justify-center py-3.5 active:scale-95 transition-transform flex items-center"
              >
                <span>Donate Now (₦)</span>
                <span className="carenest-btn-icon">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/founder"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-full text-xs transition-all border border-white/20 text-center active:bg-white/30"
              >
                Meet Our Founder
              </Link>
            </div>

            <div className="pt-4 flex items-center space-x-3 text-xs text-slate-200">
              <div className="flex -space-x-2.5 overflow-hidden">
                <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-slate-900 bg-amber-500 items-center justify-center font-bold text-slate-950 text-[10px]">
                  DO
                </div>
                <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-slate-900 bg-teal-500 items-center justify-center font-bold text-white text-[10px]">
                  QMA
                </div>
                <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-slate-900 bg-blue-600 items-center justify-center font-bold text-white text-[10px]">
                  NG
                </div>
                <div className="inline-flex h-8 w-8 rounded-full ring-2 ring-slate-900 bg-slate-700 items-center justify-center font-bold text-amber-400 text-[10px]">
                  +12k
                </div>
              </div>
              <div className="font-medium text-slate-200">
                Over <span className="font-bold text-white">12,000+ students</span> reached in Nigeria
              </div>
            </div>
          </div>

          {/* Floating Quote Overlay */}
          <div className="hidden lg:block absolute bottom-8 right-8 z-10 max-w-sm bg-slate-950/85 backdrop-blur-md border border-white/15 p-5 rounded-2xl text-white shadow-2xl space-y-3">
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-200 leading-relaxed italic">
              &ldquo;Through hands-on experiments and simplified learning materials, we spark interest in physics and nurture the next generation of African innovators.&rdquo;
            </p>
            <div className="flex items-center space-x-3 pt-1">
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xs">
                DO
              </div>
              <div>
                <div className="text-xs font-bold text-white">Debola Oyelami</div>
                <div className="text-[10px] text-amber-400">Founder &amp; Lead Visionary, QMAI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE QMAI — CLEAN DIRECTORY CARDS */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/about"
            className="carenest-card p-7 space-y-4 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="h-11 w-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                Our Mission &amp; Process
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                100% direct school funding — discover how we identify schools in need, simplify physics, and deliver hands-on STEM outreach.
              </p>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-amber-600">
              <span>About Us</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/programs"
            className="carenest-card p-7 space-y-4 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="h-11 w-11 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                Programs &amp; STEM Kits
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Public school demonstrations, practical physics experiment kits, and free visual study guides for Nigerian learners.
              </p>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-amber-600">
              <span>Explore Programs</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/founder"
            className="carenest-card p-7 space-y-4 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="h-11 w-11 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                Meet Debola Oyelami
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                #1 in Africa (2025 IGCSE Physics &amp; Chemistry), Harvard Pre-College Quantum Physics student, and Founder of QMAI.
              </p>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-amber-600">
              <span>Read Founder Story</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* 3. FEATURED GALLERY STRIP */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-xs uppercase font-extrabold tracking-widest text-slate-500 font-mono">
              <Camera className="w-3.5 h-3.5 text-amber-500" />
              <span>/ Documented Photo Gallery /</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Real Outreach Across Nigerian Public Schools
            </h2>
          </div>

          <Link href="/gallery" className="carenest-btn-primary text-xs shrink-0 self-start md:self-auto">
            <span>View Full Gallery ({GALLERY_ITEMS.length} Photos)</span>
            <span className="carenest-btn-icon">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredGalleryItems.map((item) => (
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
                <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 font-bold text-[10px] uppercase px-3 py-1 rounded-full border border-white/20">
                  {item.category}
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TICKER BANNER */}
      <div className="bg-amber-500 text-slate-950 py-3.5 font-extrabold text-xs sm:text-sm uppercase tracking-wider overflow-hidden w-full border-y border-amber-600 shadow-inner">
        <div className="animate-marquee">
          <span className="mx-4">★ Quantum Minds Africa Initiative (QMAI)</span>
          <span className="mx-4">★ Making Physics Simple &amp; Fun</span>
          <span className="mx-4">★ Public School Science Outreach</span>
          <span className="mx-4">★ Sparking Curiosity In African Youth</span>
          <span className="mx-4">★ Empowering Future Innovators</span>
          <span className="mx-4">★ Quantum Minds Africa Initiative (QMAI)</span>
          <span className="mx-4">★ Making Physics Simple &amp; Fun</span>
          <span className="mx-4">★ Public School Science Outreach</span>
          <span className="mx-4">★ Sparking Curiosity In African Youth</span>
          <span className="mx-4">★ Empowering Future Innovators</span>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
