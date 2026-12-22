import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Quantum Minds Africa Initiative (QMAI)",
  description:
    "Learn how Quantum Minds Africa Initiative bridges the STEM education gap in underserved Nigerian public schools through hands-on physics and science outreach.",
};

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Identify Schools in Need",
    desc: "We collaborate with public school administrators and teachers across Nigeria to identify classrooms lacking science equipment.",
  },
  {
    num: "02",
    title: "Simplify Physics & STEM",
    desc: "We break down complex physics and chemistry concepts into engaging, interactive modules and visual study guides.",
  },
  {
    num: "03",
    title: "Deliver Outreach & Experiments",
    desc: "Our team conducts live classroom science demonstrations and equips pupils with hands-on experiment materials.",
  },
  {
    num: "04",
    title: "Inspire Long-Term STEM Interest",
    desc: "We mentor students and provide ongoing support to build critical thinking and nurture future African scientists.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar />

      {/* Page Header */}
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
            <Sparkles className="w-4 h-4" />
            <span>About Quantum Minds Africa</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Making Physics &amp; STEM Simple, Engaging, and Accessible
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Quantum Minds Africa Initiative (QMAI) was established to ignite curiosity and bridge the gap in science education across Nigeria.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl aspect-[4/3]">
            <Image
              src="/images/gallery/qm_2.jpg"
              alt="Hands-on Physics Experiment Session"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-2xl flex items-center space-x-4">
              <div className="bg-amber-500 text-slate-950 font-extrabold text-base sm:text-lg px-4 py-3 rounded-2xl shrink-0 shadow-sm">
                100%
              </div>
              <div className="space-y-0.5">
                <div className="text-base font-extrabold text-slate-900 leading-tight">
                  Direct School Funding
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  Every donation goes straight into local Nigerian classroom physics &amp; science tools.
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500 font-mono">
              / Our Mission /
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Every Student Deserves to Experience the Wonder of Science
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We believe every student deserves to experience the wonder of physics and science through simple explanations and interactive learning — regardless of whether their school has a full laboratory.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Interactive Public School Science Outreach Programs",
                "Hands-on Physics & Chemistry Experiment Kits",
                "Simplified Study Materials & Visual Science Guides",
                "Nurturing Critical Thinking & Future Innovators",
              ].map((point) => (
                <div key={point} className="flex items-center space-x-3 text-sm text-slate-900 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link href="/donate" className="carenest-btn-primary text-xs">
                <span>Support Our Mission</span>
                <span className="carenest-btn-icon">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                href="/founder"
                className="px-6 py-3 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold transition-colors"
              >
                Meet Our Founder
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process 01-04 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500 font-mono">
            / Work Process /
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How We Bridge the STEM Gap in Schools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 shadow-sm">
              <div className="text-5xl font-extrabold text-amber-500 tracking-tight">{step.num}</div>
              <h3 className="text-lg font-extrabold text-slate-900">{step.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
