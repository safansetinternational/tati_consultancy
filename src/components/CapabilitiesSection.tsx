"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowUpRight, Layers } from "lucide-react";
import { CAPABILITIES, CapabilityItem } from "@/data/consultancyData";

interface CapabilitiesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectService,
}) => {
  const [activeCap, setActiveCap] = useState<CapabilityItem>(CAPABILITIES[0]);

  return (
    <section
      id="capabilities"
      className="py-24 lg:py-32 bg-navy-900 text-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-400 mb-3">
              03 &mdash; Capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Our services
            </h2>
          </div>
          <p className="text-base sm:text-lg text-ivory-100/75 max-w-xl">
            Flexible finance expertise and practical support for your business.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-5 space-y-2.5">
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeCap.id;
              return (
                <button
                  key={cap.id}
                  onClick={() => setActiveCap(cap)}
                  className={`w-full text-left p-5 transition-all border flex items-start gap-4 ${
                    isSelected
                      ? "bg-white text-navy-900 border-gold-400 shadow-lg"
                      : "bg-navy-950/50 text-white border-white/10 hover:border-gold-400/50 hover:bg-navy-800/60"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold mt-1 ${
                      isSelected ? "text-gold-600" : "text-gold-400"
                    }`}
                  >
                    {cap.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-bold leading-snug">
                      {cap.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Spotlight Panel */}
          <div className="lg:col-span-7 bg-ivory-50 text-navy-900 p-8 sm:p-12 border-t-4 border-gold-400 shadow-2xl">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-navy-900/10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-gold-600">
                <Layers className="w-4 h-4" />
                <span>Capability {activeCap.number} of {String(CAPABILITIES.length).padStart(2, "0")}</span>
              </div>
              <span className="text-xs font-semibold text-navy-900/50 uppercase tracking-widest">
                TATI Practice Area
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-4 leading-tight">
              {activeCap.title}
            </h3>

            <p className="text-base text-navy-900/80 leading-relaxed mb-8">
              {activeCap.summary}
            </p>

            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-navy-900/60 mb-4">
                Key Scope & Deliverables
              </h4>
              <ul className="grid sm:grid-cols-2 gap-3.5">
                {activeCap.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 bg-white p-3.5 border border-navy-900/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-navy-900/85 font-medium leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-navy-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-gold-300 font-bold">
                  Strategic Outcome
                </span>
                <p className="text-sm text-ivory-100 mt-0.5">
                  {activeCap.impactMetric}
                </p>
              </div>
              <button
                onClick={() => onSelectService(activeCap.title)}
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-gold-400 text-navy-900 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] hover:bg-gold-300 transition-colors"
              >
                <span>Inquire</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
