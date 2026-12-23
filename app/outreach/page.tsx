"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import DonationModal from "@/components/DonationModal";
import { OUTREACH_STORIES } from "@/data/outreach";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";

export default function OutreachIndexPage() {
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar onOpenDonation={() => setIsDonationOpen(true)} />
      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />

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
            <BookOpen className="w-4 h-4" />
            <span>Field Reports &amp; Impact Stories</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            School Outreach Reports
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Read documented write-ups, learning outcomes, and captioned photo stories from Quantum Minds Africa Initiative (QMAI) physics and STEM sessions across Nigerian schools.
          </p>
        </div>
      </section>

      {/* Outreach Stories Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {OUTREACH_STORIES.map((story) => {
            const totalPhotos = story.photoSets.reduce((acc, s) => acc + s.photos.length, 0);
            return (
              <Link
                key={story.slug}
                href={`/outreach/${story.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={story.coverImage}
                    alt={story.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md text-amber-400 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                    {story.topicBadge}
                  </span>
                  <span className="absolute bottom-4 right-4 bg-white/95 text-slate-900 font-bold text-[11px] px-3 py-1 rounded-full shadow-sm">
                    {totalPhotos} Captioned Photos
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      <span>{story.schoolName} • {story.location}</span>
                    </div>

                    <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {story.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>

                  {/* Impact Metrics Pills */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[10px] font-bold uppercase text-amber-600 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Reached
                      </p>
                      <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                        {story.metrics.studentsReached}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[10px] font-bold uppercase text-blue-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Delivered
                      </p>
                      <p className="text-xs font-extrabold text-slate-900 mt-0.5">
                        {story.metrics.instructionalHours}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[10px] font-bold uppercase text-emerald-600 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Outcomes
                      </p>
                      <p className="text-xs font-extrabold text-slate-900 mt-0.5 truncate">
                        {story.metrics.learningOutcomes}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-600 group-hover:translate-x-1 transition-transform">
                    <span>Read Full Field Report &amp; Photo Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
