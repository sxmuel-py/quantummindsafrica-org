"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import DonationModal from "@/components/DonationModal";
import type { OutreachPhoto, OutreachStory } from "@/data/outreach";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

interface Props {
  story: OutreachStory;
  otherStories: OutreachStory[];
}

export default function OutreachReportClient({ story, otherStories }: Props) {
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState<OutreachPhoto | null>(null);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar onOpenDonation={() => setIsDonationOpen(true)} />
      <DonationModal isOpen={isDonationOpen} onClose={() => setIsDonationOpen(false)} />

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center border border-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-slate-950">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-5 bg-slate-900 text-slate-200 border-t border-white/10">
              <p className="text-sm leading-relaxed">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Hero Header */}
      <section className="bg-slate-900 text-white py-14 sm:py-18 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto space-y-5">
          <Link
            href="/outreach"
            className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Outreach Reports</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider">
            <span className="px-3 py-1 rounded-full bg-amber-400/15 text-amber-400 border border-amber-400/30">
              {story.topicBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              {story.location}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {story.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {story.excerpt}
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Impact Metrics Snapshot (Students Reached • Instructional Hours • Learning Outcomes) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 -mt-16 sm:-mt-20 relative z-10">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-600">
              <Users className="w-4 h-4" />
              <span>Students Reached</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{story.metrics.studentsReached}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{story.metrics.studentsReachedDetail}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600">
              <Clock className="w-4 h-4" />
              <span>Instructional Hours Delivered</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{story.metrics.instructionalHours}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{story.metrics.instructionalHoursDetail}</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>Learning Outcomes &amp; Assessments</span>
            </div>
            <p className="text-xl font-extrabold text-slate-900 leading-snug">
              {story.metrics.learningOutcomes}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">{story.metrics.learningOutcomesDetail}</p>
          </div>
        </section>

        {/* Full Editorial Write-Up */}
        <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-600">
            <BookOpen className="w-4 h-4" />
            <span>Session Overview — {story.schoolName}</span>
          </div>

          <div className="space-y-4 text-slate-700 text-base leading-relaxed">
            {story.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {story.topicsCovered && story.topicsCovered.length > 0 && (
            <div className="pt-2 space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                Key Concepts Analysed
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {story.topicsCovered.map((topic) => (
                  <div
                    key={topic.title}
                    className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5"
                  >
                    <h3 className="text-sm font-extrabold text-slate-900 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{topic.title}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                      {topic.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4 text-slate-700 text-base leading-relaxed pt-2 border-t border-slate-100">
            {story.closingParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </article>

        {/* Captioned Photo Sets */}
        <section className="space-y-10">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
            <Camera className="w-4 h-4 text-amber-500" />
            <span>Documented Field Photography</span>
          </div>

          {story.photoSets.map((set, setIdx) => (
            <div
              key={set.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 sm:p-8 border-b border-slate-100 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                    Photo Set 0{setIdx + 1}
                  </span>
                  {set.metricsTag && (
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                      {set.metricsTag}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{set.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{set.caption}</p>
              </div>

              <div
                className={`p-5 sm:p-6 grid grid-cols-1 ${
                  set.photos.length === 2
                    ? "sm:grid-cols-2"
                    : set.photos.length === 4
                      ? "sm:grid-cols-2"
                      : "sm:grid-cols-2 lg:grid-cols-3"
                } gap-5`}
              >
                {set.photos.map((photo) => (
                  <figure
                    key={photo.src}
                    onClick={() => setActivePhoto(photo)}
                    className="group cursor-pointer rounded-xl overflow-hidden border border-slate-200/80 bg-slate-50 hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <figcaption className="p-3.5 text-xs text-slate-600 leading-relaxed flex-1 flex items-start justify-between gap-2">
                      <span>{photo.caption}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5 opacity-70 group-hover:opacity-100" />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Next Outreach & Donate CTA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {otherStories.map((other) => (
            <Link
              key={other.slug}
              href={`/outreach/${other.slug}`}
              className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-600">
                  Read Another Field Report
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                  {other.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{other.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-amber-600">
                <span>Read Report &amp; View Photos</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}

          <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                Support Future Outreaches
              </span>
              <h3 className="text-lg font-extrabold">
                Help QMAI Reach More Nigerian Public Schools
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Every contribution funds simplified science learning materials, classroom demonstrations, and student mentorship across underserved communities.
              </p>
            </div>
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors w-fit"
            >
              <span>Support QMAI Outreach</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
