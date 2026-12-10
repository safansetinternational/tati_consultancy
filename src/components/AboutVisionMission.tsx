import React from "react";
import { COMPANY_INFO, CORE_VALUES } from "@/data/consultancyData";

export const AboutVisionMission: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-600 mb-3">
              02 &mdash; About TATI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900">
              How we help businesses
            </h2>
          </div>
          <p className="text-sm sm:text-base text-navy-900/75 max-w-xl leading-relaxed">
            {COMPANY_INFO.aboutLead}
          </p>
        </div>

        {/* Vision & Mission Dual Navy Cards (Signature Brochure Layout) */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-navy-900 text-white p-10 sm:p-12 lg:p-14 flex flex-col justify-between shadow-xl">
            <div>
              <div className="gold-rule-left mb-8" />
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6">
                Our Vision
              </h3>
              <p className="text-base sm:text-lg text-ivory-100/85 leading-relaxed font-light">
                {COMPANY_INFO.vision}
              </p>
            </div>
            <div className="mt-10 pt-6 border-t border-white/10 text-[11px] uppercase tracking-[0.22em] text-gold-300/80">
              Resilient Operations &bull; Sustainable Growth
            </div>
          </div>

          <div className="bg-navy-900 text-white p-10 sm:p-12 lg:p-14 flex flex-col justify-between shadow-xl">
            <div>
              <div className="gold-rule-left mb-8" />
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white mb-6">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg text-ivory-100/85 leading-relaxed font-light">
                {COMPANY_INFO.mission}
              </p>
            </div>
            <div className="mt-10 pt-6 border-t border-white/10 text-[11px] uppercase tracking-[0.22em] text-gold-300/80">
              Informed Decisions &bull; Practical Implementation
            </div>
          </div>
        </div>

        {/* Our Core Values */}
        <div className="bg-white border border-navy-900/10 p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-navy-900/10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-gold-600">
                Institutional Principles
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Our Core Values
              </h3>
            </div>
            <span className="text-xs text-navy-900/55 uppercase tracking-[0.18em]">
              Five Pillars of Client Stewardship
            </span>
          </div>

          <div className="divide-y divide-navy-900/10">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="py-5 first:pt-0 last:pb-0 grid md:grid-cols-12 gap-3 md:gap-8 items-baseline group"
              >
                <div className="md:col-span-4 flex items-center gap-4">
                  <span className="text-xs font-mono text-gold-600 font-bold">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors">
                    {value.title}
                  </h4>
                </div>
                <div className="md:col-span-8 md:border-l md:border-gold-400/50 md:pl-8">
                  <p className="text-sm sm:text-base text-navy-900/80 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
