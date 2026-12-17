"use client";

import React from "react";
import { MapPin, ArrowUpRight, Building2, Calendar } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY_INFO, MANAGING_PARTNERS } from "@/data/consultancyData";

interface ContactFooterProps {
  onOpenConsultation: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onOpenConsultation,
}) => {
  return (
    <footer id="contact" className="bg-navy-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Executive CTA Banner */}
        <div className="bg-navy-900 border border-gold-400/30 p-8 sm:p-12 lg:p-16 mb-20 relative overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-400">
                Partner With TATI Growth Consultants
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Ready to strengthen internal controls and execute your growth
                strategy?
              </h2>
              <p className="text-sm sm:text-base text-ivory-100/75 max-w-2xl">
                Schedule a confidential discovery consultation with our managing partners at
                our Belvedere office or virtually across Africa.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold-400 text-navy-900 px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-gold-300 transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5 space-y-6">
            <Logo variant="light" />
            <p className="text-sm text-ivory-100/70 leading-relaxed max-w-sm">
              {COMPANY_INFO.entityName} &mdash; {COMPANY_INFO.headline}.
            </p>
            {/* <div className="inline-flex items-center gap-2 text-xs text-gold-300 font-semibold tracking-wider uppercase">
              <Calendar className="w-4 h-4" />
              <span>Established in {COMPANY_INFO.established}</span>
            </div> */}
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">
              Office & Location
            </h3>
            <div className="flex items-start gap-3 text-sm text-ivory-100/85">
              <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Head Office</p>
                <p className="mt-1">{COMPANY_INFO.address}</p>
                <p className="text-white/60 text-xs mt-1">Harare, Zimbabwe</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">
              Managing Partners
            </h3>
            <ul className="space-y-3 text-sm">
              {MANAGING_PARTNERS.map((partner) => (
                <li key={partner.name} className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white whitespace-nowrap">{partner.name}</p>
                    <p className="text-xs text-gold-300/85">{partner.credentials}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.entityName}. All rights
            reserved.
          </p>
          <p className="tracking-[0.2em] uppercase text-[10px] text-gold-300/70">
            Strategy &bull; Innovation &bull; Impact
          </p>
        </div>
      </div>
    </footer>
  );
};
