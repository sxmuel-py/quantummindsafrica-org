"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ArrowLeft, ArrowRight, HelpCircle, Minus, Plus } from "lucide-react";

const FAQS = [
  {
    question: "What is the core mission of Quantum Minds Africa Initiative (QMAI)?",
    answer:
      "Founded by Debola Oyelami (top IGCSE Physics & Chemistry scholar in Africa), QMAI is dedicated to making physics, STEM, and quantum science simple, engaging, and accessible for students in underserved public schools across Nigeria.",
  },
  {
    question: "How do your interactive school outreach sessions work?",
    answer:
      "We visit public schools with hands-on experiment kits, simplified study materials, and interactive demonstrations that demystify physics and ignite scientific curiosity among young learners.",
  },
  {
    question: "How can I support or sponsor a school outreach program?",
    answer:
      "You can contribute directly through our 'Donate Now' portal. Gifts fund experiment kits ($15), student learning packages ($35), and classroom science stations ($75) delivered directly to Nigerian schools.",
  },
  {
    question: "Are public donations 100% transparent and direct?",
    answer:
      "Yes, 100% of donor funds directly purchase science learning materials, experiment supplies, and outreach equipment for underserved schools in Nigeria.",
  },
  {
    question: "Can schools or organizations request a QMAI outreach visit?",
    answer:
      "Yes! Public schools and educational partners can contact our team directly at +234 902 729 5832 or via contact@quantummindsafrica.org to schedule an outreach session.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-700 font-sans selection:bg-amber-400 selection:text-slate-950">
      <Navbar />

      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Questions About QMAI Outreach
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Everything you need to know about our mission, transparency, donations, and school outreach sessions.
          </p>
        </div>
      </section>

      <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-4">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="carenest-card overflow-hidden transition-all duration-200">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
              >
                <span className="text-base font-extrabold text-slate-900">{faq.question}</span>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-900 font-bold">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4 text-amber-600" />}
                </div>
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}

        <div className="pt-8 text-center space-y-3">
          <p className="text-sm text-slate-600">Still have a question or want to partner with us?</p>
          <Link href="/contact" className="carenest-btn-primary text-xs inline-flex">
            <span>Contact Our Team</span>
            <span className="carenest-btn-icon">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
