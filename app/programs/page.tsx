import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ArrowLeft, ArrowRight, Atom } from "lucide-react";

export const metadata: Metadata = {
  title: "Programs & Outreach | Quantum Minds Africa Initiative (QMAI)",
  description:
    "Explore QMAI's public school science outreach, hands-on physics experiment kits, and simplified study guides delivered across Nigeria.",
};

const PROGRAMS = [
  {
    badge: "Interactive Outreach",
    badgeClass: "bg-amber-500 text-slate-950",
    image: "/images/gallery/qm_1.jpg",
    title: "Public School Science Outreach",
    description:
      "Live interactive demonstrations making physics, chemistry, and STEM simple and fun for students across Nigeria.",
    audience: "Primary & Secondary Schools",
  },
  {
    badge: "Hands-on Experiments",
    badgeClass: "bg-slate-900 text-white",
    image: "/images/gallery/qm_2.jpg",
    title: "Physics & Science Experiment Kits",
    description:
      "Providing accessible physics and chemistry lab experiment kits to classrooms lacking laboratory facilities.",
    audience: "Practical STEM Kits",
  },
  {
    badge: "Simplified Study Guides",
    badgeClass: "bg-teal-600 text-white",
    image: "/images/gallery/qm_3.jpg",
    title: "Simplified Physics Study Guides",
    description:
      "Distributing visual science guides that break complex topics into intuitive, easy-to-digest concepts for learners.",
    audience: "Free Study Books",
  },
];

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar />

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
            <Atom className="w-4 h-4" />
            <span>Our Programs</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Key Educational Initiatives
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            High-impact science outreach, hands-on experiment kits, and simplified study materials delivered directly to Nigerian public schools.
          </p>
        </div>
      </section>

      <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((p) => (
            <div key={p.title} className="carenest-card overflow-hidden group flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className={`absolute top-4 left-4 font-bold text-[10px] uppercase px-3 py-1 rounded-full ${p.badgeClass}`}>
                  {p.badge}
                </span>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {p.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.description}</p>
                </div>
                <div className="pt-3 flex items-center justify-between text-xs font-bold text-slate-900 border-t border-slate-100">
                  <span>{p.audience}</span>
                  <Link href="/donate" className="flex items-center space-x-1 text-amber-600 hover:underline">
                    <span>Sponsor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Request an Outreach CTA */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Want QMAI to Visit Your School?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Public schools, teachers, and educational partners across Nigeria can request an interactive physics &amp; STEM outreach session.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact" className="carenest-btn-primary text-xs">
              <span>Request a Visit</span>
              <span className="carenest-btn-icon">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
            <Link
              href="/gallery"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
            >
              See Past Outreaches
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
