import React from "react";
import Image from "next/image";
import { Award, Compass, Shield } from "lucide-react";
import {
  CREDENTIALS_LIST,
  MANAGING_PARTNERS,
  STRATEGY_PILLARS,
} from "@/data/consultancyData";

export const PeopleLeadership: React.FC = () => {
  return (
    <section id="leadership" className="py-24 lg:py-32 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Header */}
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 pb-12 border-b border-navy-900/10">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-600 mb-3">
              04 &mdash; People
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900">
              Our team
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-center gap-6 bg-navy-900 text-white p-6 sm:p-8 border-l-4 border-gold-400">
            <div className="font-serif text-4xl sm:text-5xl font-bold text-gold-400 shrink-0">
              100+
            </div>
            <p className="text-xs sm:text-sm text-ivory-100/85 leading-relaxed">
              Years of combined experience across Africa and other international
              markets.
            </p>
          </div>
        </div>

        {/* Managing Partners Showcase */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="gold-rule-left" />
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-navy-900">
              Managing Partners
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {MANAGING_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="bg-white border border-navy-900/10 p-8 sm:p-10 relative group hover:border-gold-500 transition-colors shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-6">
                  <div className="relative w-28 h-28 shrink-0 overflow-hidden rounded-full border-4 border-gold-400 bg-navy-900 shadow-md">
                    {partner.image ? (
                      <Image
                        src={partner.image}
                        alt={partner.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center font-serif text-2xl font-bold text-gold-300">
                        {partner.name
                          .replace(/^Dr\s+/i, "")
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-gold-600 mb-2">
                      {partner.role}
                    </span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-navy-900 whitespace-nowrap">
                      {partner.name}
                    </h4>
                    <span className="inline-block mt-4 bg-navy-900 text-gold-300 px-3.5 py-1.5 text-xs font-bold tracking-[0.16em]">
                      {partner.credentials}
                    </span>
                  </div>
                </div>

                <div className="gold-hairline my-6" />

                <p className="text-sm sm:text-base text-navy-900/75 leading-relaxed">
                  {partner.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Expertise & Strategy Matrix */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Multidisciplinary Qualifications */}
          <div className="lg:col-span-7 bg-white border border-navy-900/10 p-8 sm:p-10">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-600 mb-3">
              <Award className="w-4 h-4" />
              <span>Professional Expertise</span>
            </div>
            <p className="text-sm sm:text-base text-navy-900/80 leading-relaxed mb-8">
              Our team includes chartered and other professionally qualified
              accountants (CA(Z), ACCA and CIMA), certified internal auditors
              (CIA), information systems audit and security specialists (CISA,
              CISM and CGAIT), financial analysts, tax practitioners and other
              support specialists.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CREDENTIALS_LIST.map((cred) => (
                <div
                  key={cred.code}
                  className="bg-ivory-50 border border-navy-900/10 p-3.5"
                >
                  <div className="font-serif text-lg font-bold text-navy-900">
                    {cred.code}
                  </div>
                  <div className="text-[11px] text-navy-900/65 mt-1 leading-snug">
                    {cred.label}
                  </div>
                </div>
              ))}
              <div className="bg-navy-900 text-white p-3.5 flex flex-col justify-center">
                <div className="font-serif text-sm font-bold text-gold-300">
                  Tax & FP&A
                </div>
                <div className="text-[11px] text-white/75 mt-1 leading-snug">
                  Financial Analysts & Tax Practitioners
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Advisory Pillars */}
          <div className="lg:col-span-5 bg-navy-900 text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-400 mb-3">
                <Compass className="w-4 h-4" />
                <span>Strategic Advisory</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white mb-4">
                Four-Dimensional Strategy Architecture
              </h3>
              <p className="text-sm text-ivory-100/75 leading-relaxed mb-6">
                Our specialists advise on business strategy, finance strategy,
                go-to-market strategy and operational strategy.
              </p>

              <div className="space-y-3">
                {STRATEGY_PILLARS.map((pillar, i) => (
                  <div
                    key={pillar}
                    className="flex items-center justify-between bg-navy-950/60 border border-white/10 px-4 py-3.5"
                  >
                    <span className="font-serif text-base text-white">
                      {pillar}
                    </span>
                    <span className="font-mono text-xs text-gold-400">
                      0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-2.5 text-xs text-gold-300">
              <Shield className="w-4 h-4 shrink-0" />
              <span>End-to-end implementation & progress governance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
