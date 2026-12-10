"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { label: "About & Ethos", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Fractional Calculator", href: "#calculator" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory-50/95 backdrop-blur-md border-b border-navy-900/10 py-3 shadow-sm"
          : "bg-ivory-50/80 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <a href="#" aria-label="TATI Growth Consultants Home">
          <Logo variant="dark" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-900/80 hover:text-navy-900 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="group inline-flex items-center gap-2 bg-navy-900 text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] border border-navy-900 hover:bg-navy-800 transition-all"
          >
            <span>Book Briefing</span>
            <ArrowUpRight className="w-4 h-4 text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-navy-900 hover:bg-navy-900/5"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 text-white border-t border-gold-400/30 px-6 py-8 space-y-6">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.18em] text-ivory-100 hover:text-gold-300 py-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="w-full flex items-center justify-center gap-2 bg-gold-400 text-navy-900 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
          >
            <span>Schedule Executive Briefing</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
