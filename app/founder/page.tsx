import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ArrowLeft, Atom, Award, BookMarked, GraduationCap, Phone, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Meet Our Founder — Debola Oyelami | Quantum Minds Africa",
  description:
    "Meet Debola Oyelami, Founder of Quantum Minds Africa Initiative (QMAI) and #1 in Africa in 2025 IGCSE Physics & Chemistry.",
};

export default function FounderPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar />

      {/* Header */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Award className="w-4 h-4" />
            <span>Meet Our Founder</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Debola Oyelami
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Founder &amp; Lead Visionary of Quantum Minds Africa Initiative (QMAI) — dedicated to making physics and quantum science accessible across Nigeria.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Founder Photo & Academic Medals */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl aspect-[3/4]">
              <Image
                src="/images/founder.jpg"
                alt="Debola Oyelami - Founder of Quantum Minds Africa"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 bg-slate-950/90 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white shadow-2xl space-y-0.5">
                <h2 className="text-xl font-extrabold text-white tracking-tight">Debola Oyelami</h2>
                <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Founder &amp; Lead Visionary, QMAI
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-600 font-extrabold">
                  <Award className="w-4 h-4" />
                  <span>#1 in Africa</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Highest Mark in Africa (2025 IGCSE Physics &amp; Chemistry)
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-600 font-extrabold">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>#2 in Nigeria</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  2nd Highest Mark in Nigeria (2025 IGCSE Mathematics)
                </p>
              </div>
            </div>
          </div>

          {/* Founder Bio & Letter */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              &ldquo;Igniting Curiosity &amp; Empowering Africa&apos;s Next Generation of Scientists.&rdquo;
            </h2>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="bg-amber-100 text-amber-900 border border-amber-300 px-3 py-1 rounded-full flex items-center space-x-1">
                <Atom className="w-3.5 h-3.5 text-amber-700" />
                <span>Harvard Pre-College Quantum Physics</span>
              </span>
              <span className="bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1 rounded-full flex items-center space-x-1">
                <GraduationCap className="w-3.5 h-3.5 text-slate-700" />
                <span>Rugby School Nigeria (A-Levels)</span>
              </span>
              <span className="bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1 rounded-full flex items-center space-x-1">
                <BookMarked className="w-3.5 h-3.5 text-slate-700" />
                <span>Children&apos;s International School Alum</span>
              </span>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <p>
                My name is <strong>Debola Oyelami</strong> and I am the founder of{" "}
                <strong>Quantum Minds Africa Initiative (QMAI)</strong>, an initiative dedicated to making physics and quantum science simple, engaging, and accessible for students—particularly in underserved public schools across Nigeria.
              </p>
              <p>
                I finished from Children&apos;s International School and achieved the highest mark in Africa in the 2025 IGCSE examinations in both Physics and Chemistry, and second highest mark in Nigeria in Mathematics. I am currently enrolled in pre-college courses in quantum physics at Harvard University while also rounding off my A-level studies at Rugby School Nigeria.
              </p>
              <p>
                This academic journey, combined with my passion for physics, inspired me to establish Quantum Minds Africa to bridge the gap in STEM education and ignite curiosity among young learners.
              </p>
              <p>
                Through interactive school outreach programs, hands-on experiments, and simplified learning materials, we are working to spark interest in science, build critical thinking skills, and nurture the next generation of African innovators.
              </p>
              <p className="font-medium text-slate-900 italic pt-2">
                &ldquo;With your support, we aim to deliver impactful science sessions that not only improve understanding but also inspire long-term interest in STEM across many underserved schools in Nigeria.&rdquo;
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 text-white p-5 rounded-2xl">
              <div>
                <div className="text-sm font-extrabold">Debola Oyelami</div>
                <div className="text-xs text-amber-400">Founder &amp; Visionary, Quantum Minds Africa Initiative</div>
              </div>
              <a
                href="tel:+2349027295832"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 shrink-0 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+234 902 729 5832</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
