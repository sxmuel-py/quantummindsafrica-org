"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function SiteFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail && newsletterEmail.includes("@")) {
      setNewsletterSubmitted(true);
    }
  };

  return (
    <footer className="bg-[#0f172a] text-slate-300 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4 md:col-span-1">
          <Link href="/" className="inline-flex items-center bg-white px-3.5 py-1.5 rounded-xl shadow-sm">
            <Image
              src="/images/logo.png"
              alt="Quantum Minds Africa Logo"
              width={150}
              height={40}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed">
            Quantum Minds Africa Initiative (QMAI) is an educational NGO dedicated to making physics, STEM, and quantum science simple and accessible for students in underserved public schools across Nigeria.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Explore</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/founder" className="hover:text-white transition-colors">Meet Our Founder</Link></li>
            <li><Link href="/programs" className="hover:text-white transition-colors">Programs &amp; Process</Link></li>
            <li><Link href="/gallery" className="hover:text-white transition-colors">Photo Gallery</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link href="/donate" className="hover:text-amber-400 text-amber-400/90 font-semibold transition-colors">Donate Now (₦)</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Founder</h4>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="font-bold text-white">Debola Oyelami</div>
            <div>
              Email:{" "}
              <a href="mailto:contact@quantummindsafrica.org" className="text-amber-400 hover:underline">
                contact@quantummindsafrica.org
              </a>
            </div>
            <div>
              Phone:{" "}
              <a href="tel:+2349027295832" className="text-amber-400 hover:underline">
                +234 902 729 5832
              </a>
            </div>
            <div>Location: Lagos &amp; Regions Across Nigeria</div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h4>
          <p className="text-xs text-slate-400">Subscribe for school outreach &amp; impact updates.</p>

          {newsletterSubmitted ? (
            <div className="text-xs text-amber-400 font-bold">Subscribed successfully!</div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Your email..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 w-full"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shrink-0"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>&copy; {new Date().getFullYear()} Quantum Minds Africa Initiative (QMAI). All rights reserved.</div>
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>100% Transparent NGO Educational Outreach</span>
        </div>
      </div>
    </footer>
  );
}
