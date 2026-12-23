"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, ArrowRight, Menu, X, Heart } from "lucide-react";

interface NavbarProps {
  onOpenDonation?: () => void;
}

export default function Navbar({ onOpenDonation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Founder", href: "/founder" },
    { name: "Programs", href: "/programs" },
    { name: "Outreach", href: "/outreach" },
    { name: "Gallery", href: "/gallery" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50 transition-all">
      {/* Top Contact Bar */}
      <div className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 py-2 px-4 sm:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <a href="tel:+2349027295832" className="hover:underline">+234 902 729 5832</a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <a href="mailto:contact@quantummindsafrica.org" className="hover:underline">contact@quantummindsafrica.org</a>
            </div>
          </div>
          <div className="flex items-center space-x-4 font-medium">
            <span>Non-Governmental Educational NGO • Nigeria</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/images/logo.png"
            alt="Quantum Minds Africa Logo"
            width={180}
            height={52}
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold transition-colors ${
                  active
                    ? "text-amber-600"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden lg:flex items-center space-x-4">
          {onOpenDonation ? (
            <Link href="/donate" className="carenest-btn-primary text-xs">
              <span>Donate Now (₦)</span>
              <span className="carenest-btn-icon">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ) : (
            <Link href="/donate" className="carenest-btn-primary text-xs">
              <span>Donate Now (₦)</span>
              <span className="carenest-btn-icon">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center space-x-2">
          <Link
            href="/donate"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3.5 py-2 rounded-full text-xs flex items-center space-x-1.5 shadow-sm active:scale-95 transition-transform"
          >
            <Heart className="w-3.5 h-3.5 fill-slate-950" />
            <span>Donate</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:text-slate-950 active:bg-slate-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[108px] bg-slate-950/40 backdrop-blur-xs z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-50 lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto shadow-2xl">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    active
                      ? "bg-amber-50 text-amber-700"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full carenest-btn-primary justify-center text-sm py-3.5 shadow-md flex items-center"
              >
                <span>Donate Now (₦)</span>
                <span className="carenest-btn-icon">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <div className="pt-2 flex flex-col space-y-2 text-xs text-slate-600 px-2">
                <a href="tel:+2349027295832" className="flex items-center space-x-2 py-1 hover:text-amber-600">
                  <Phone className="w-3.5 h-3.5 text-amber-500" />
                  <span>+234 902 729 5832</span>
                </a>
                <a href="mailto:contact@quantummindsafrica.org" className="flex items-center space-x-2 py-1 hover:text-amber-600">
                  <Mail className="w-3.5 h-3.5 text-amber-500" />
                  <span>contact@quantummindsafrica.org</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
