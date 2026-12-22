"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ArrowLeft, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("School Outreach Request");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:contact@quantummindsafrica.org?subject=${encodeURIComponent(
      `[QMAI] ${subject} — ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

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
            <Mail className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact Quantum Minds Africa
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            Request an interactive science outreach visit for your school, sponsor STEM learning kits, or partner with our team.
          </p>
        </div>
      </section>

      <main className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-600">
                  Direct Founder Contact
                </p>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Debola Oyelami</h2>
                <p className="text-xs text-slate-500">Founder &amp; Lead Visionary, QMAI</p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href="tel:+2349027295832"
                  className="flex items-center space-x-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">Phone / WhatsApp</div>
                    <div className="font-extrabold text-slate-900">+234 902 729 5832</div>
                  </div>
                </a>

                <a
                  href="mailto:contact@quantummindsafrica.org"
                  className="flex items-center space-x-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase text-slate-400">Email</div>
                    <div className="font-extrabold text-slate-900 truncate">contact@quantummindsafrica.org</div>
                  </div>
                </a>

                <div className="flex items-center space-x-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="h-10 w-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">Outreach Coverage</div>
                    <div className="font-extrabold text-slate-900">Lagos &amp; Public Schools Across Nigeria</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 mb-1">Send a Message</h2>
              <p className="text-xs text-slate-500 mb-6">
                Fill out the form below to schedule a school outreach session or discuss sponsorship.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <p className="text-sm font-extrabold text-emerald-900">
                    Your email draft is ready to send!
                  </p>
                  <p className="text-xs text-emerald-700">
                    You can also reach us directly at +234 902 729 5832.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name or School name"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Inquiry Type</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:border-amber-500"
                    >
                      <option>School Outreach Request</option>
                      <option>Sponsor STEM Kits / Donation</option>
                      <option>Volunteer / Mentorship</option>
                      <option>Media &amp; Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Message</label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your school, location, or how you'd like to collaborate..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button type="submit" className="carenest-btn-primary text-xs">
                    <span>Send Message</span>
                    <span className="carenest-btn-icon">
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
