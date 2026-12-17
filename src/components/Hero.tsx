"use client";

import React from "react";
import { ArrowRight, MapPin, ShieldCheck, TrendingUp } from "lucide-react";
import { COMPANY_INFO } from "@/data/consultancyData";

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden border-b border-navy-900/10">
      {/* Subtle architectural grid background */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-navy-900/10">
          {/* <div className="inline-flex items-center gap-3">
            <span className="w-2 h-2 bg-gold-400" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-navy-900/70">
              Established in {COMPANY_INFO.established} &bull; Pan-African Advisory
            </span>
          </div> */}
          <div className="inline-flex items-center gap-2 text-xs font-medium text-navy-900/70">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-600">
                {COMPANY_INFO.entityName}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-navy-900 leading-[1.12] tracking-tight">
                Fractional finance, internal controls and{" "}
                <span className="italic font-normal text-navy-700">
                  strategy implementation.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-navy-900/75 leading-relaxed max-w-2xl">
              {COMPANY_INFO.aboutLead}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-3 bg-navy-900 text-white px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/10"
              >
                <span>Engage Fractional Leadership</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </button>
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-navy-900 border border-navy-900/25 hover:border-navy-900 transition-colors"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>
          </div>

          {/* Right Executive Dossier Card */}
          <div className="lg:col-span-5">
            <div className="bg-navy-900 text-white p-8 sm:p-10 relative shadow-2xl border-t-4 border-gold-400">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
                  Executive Mandate
                </span>
                <span className="font-serif text-sm text-white/60">01 / 04</span>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="font-serif text-5xl sm:text-6xl font-bold text-white tracking-tight">
                    100<span className="text-gold-400">+</span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-ivory-100/75 font-semibold">
                    Years of combined experience across Africa and international markets
                  </p>
                </div>

                <div className="gold-hairline" />

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="bg-navy-950/60 p-4 border border-white/10">
                    <ShieldCheck className="w-5 h-5 text-gold-400 mb-2" />
                    <p className="text-xs font-semibold text-white">
                      Governance & Controls
                    </p>
                    <p className="text-[11px] text-white/65 mt-1">
                      CA(Z), ACCA, CIMA, CIA & CISA accredited rigor
                    </p>
                  </div>
                  <div className="bg-navy-950/60 p-4 border border-white/10">
                    <TrendingUp className="w-5 h-5 text-gold-400 mb-2" />
                    <p className="text-xs font-semibold text-white">
                      Hands-On Execution
                    </p>
                    <p className="text-[11px] text-white/65 mt-1">
                      Turning strategic plans into measurable financial impact
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-gold-300/90 tracking-[0.18em] uppercase font-semibold">
                  <span>Strategy</span>
                  <span>&bull;</span>
                  <span>Innovation</span>
                  <span>&bull;</span>
                  <span>Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
