"use client";

import React, { useState } from "react";
import { Calculator, ArrowRight, Check } from "lucide-react";

interface FractionalCalculatorProps {
  onRequestProposal: (summary: string) => void;
}

const ROLES = [
  {
    id: "fd",
    label: "Fractional Finance Director",
    fullTimeAnnual: 96000,
    fractionalRate: 0.35,
    description: "Board-level strategy, capital allocation, and executive financial leadership.",
  },
  {
    id: "fc",
    label: "Fractional Financial Controller",
    fullTimeAnnual: 66000,
    fractionalRate: 0.38,
    description: "Internal controls, statutory reporting, audit readiness, and accounting oversight.",
  },
  {
    id: "fm",
    label: "Finance Manager & Tax Practitioner",
    fullTimeAnnual: 48000,
    fractionalRate: 0.4,
    description: "FP&A budgeting, tax health checks, compliance, and day-to-day finance operations.",
  },
];

export const FractionalCalculator: React.FC<FractionalCalculatorProps> = ({
  onRequestProposal,
}) => {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(2);
  const [includeControlsAudit, setIncludeControlsAudit] = useState<boolean>(true);

  const scaleFactor = daysPerWeek / 5;
  const fullTimeMonthly = Math.round(selectedRole.fullTimeAnnual / 12);
  const baseFractionalMonthly = Math.round(
    fullTimeMonthly * scaleFactor * 1.15
  );
  const controlsAddon = includeControlsAudit ? 450 : 0;
  const estimatedMonthly = baseFractionalMonthly + controlsAddon;
  const monthlySavings = Math.max(0, fullTimeMonthly - estimatedMonthly);
  const annualSavings = monthlySavings * 12;

  const handleRequest = () => {
    const summary = `${selectedRole.label} (${daysPerWeek} day${
      daysPerWeek > 1 ? "s" : ""
    }/week)${
      includeControlsAudit ? " + Internal Controls & Revenue Assurance" : ""
    }`;
    onRequestProposal(summary);
  };

  return (
    <section
      id="calculator"
      className="py-24 lg:py-32 bg-ivory-100/70 border-y border-navy-900/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-600 mb-3">
            <Calculator className="w-4 h-4" />
            <span>Interactive Engagement Modeler</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
            Calibrate your fractional finance footprint
          </h2>
          <p className="mt-3 text-base text-navy-900/75 leading-relaxed">
            Access chartered finance directors, controllers, and internal audit
            specialists scaled precisely to your operational cadence.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-navy-900/10 space-y-8">
            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.2em] text-navy-900/70 mb-3">
                1. Select Primary Leadership Tier
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {ROLES.map((role) => {
                  const active = role.id === selectedRole.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`p-4 text-left border transition-all ${
                        active
                          ? "bg-navy-900 text-white border-navy-900 shadow-md"
                          : "bg-ivory-50 text-navy-900 border-navy-900/15 hover:border-navy-900/40"
                      }`}
                    >
                      <p className="font-serif text-base font-bold leading-snug">
                        {role.label}
                      </p>
                      <p
                        className={`mt-2 text-[11px] leading-relaxed ${
                          active ? "text-ivory-100/75" : "text-navy-900/65"
                        }`}
                      >
                        {role.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="cadence-slider"
                  className="text-xs font-bold uppercase tracking-[0.2em] text-navy-900/70"
                >
                  2. Weekly Dedicated Cadence
                </label>
                <span className="font-serif text-lg font-bold text-navy-900">
                  {daysPerWeek} {daysPerWeek === 1 ? "Day" : "Days"} / Week
                </span>
              </div>
              <input
                id="cadence-slider"
                type="range"
                min={1}
                max={4}
                step={1}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="w-full accent-navy-900 cursor-pointer h-2 bg-ivory-200"
              />
              <div className="flex justify-between text-[11px] text-navy-900/55 mt-2 font-medium">
                <span>1 Day (Advisory)</span>
                <span>2 Days (Growth)</span>
                <span>3 Days (Scale-up)</span>
                <span>4 Days (Intensive)</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIncludeControlsAudit(!includeControlsAudit)}
                className={`w-full p-4 border flex items-center justify-between text-left transition-colors ${
                  includeControlsAudit
                    ? "border-gold-500 bg-gold-400/10"
                    : "border-navy-900/15 bg-ivory-50"
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-navy-900">
                    Include Internal Controls & Revenue Assurance Oversight
                  </p>
                  <p className="text-xs text-navy-900/70 mt-0.5">
                    Continuous SOP review, IT controls advisory, and revenue leakage checks
                  </p>
                </div>
                <div
                  className={`w-6 h-6 flex items-center justify-center border ${
                    includeControlsAudit
                      ? "bg-navy-900 border-navy-900 text-gold-400"
                      : "border-navy-900/30 bg-white"
                  }`}
                >
                  {includeControlsAudit && <Check className="w-4 h-4" />}
                </div>
              </button>
            </div>
          </div>

          {/* Output Summary Card */}
          <div className="lg:col-span-5 bg-navy-900 text-white p-8 sm:p-10 flex flex-col justify-between border-t-4 border-gold-400 shadow-xl">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
                Illustrative Value Comparison
              </span>
              <h3 className="font-serif text-2xl font-bold mt-2">
                {selectedRole.label}
              </h3>

              <div className="mt-8 space-y-5">
                <div className="flex items-baseline justify-between pb-4 border-b border-white/10">
                  <span className="text-xs uppercase tracking-wider text-white/65">
                    Full-Time Executive Equivalent
                  </span>
                  <span className="font-mono text-lg text-white/60 line-through">
                    ${fullTimeMonthly.toLocaleString()}/mo
                  </span>
                </div>

                <div className="flex items-baseline justify-between pb-4 border-b border-white/10">
                  <span className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                    Estimated Fractional Retainer
                  </span>
                  <span className="font-serif text-3xl font-bold text-white">
                    ${estimatedMonthly.toLocaleString()}
                    <span className="text-xs font-sans font-normal text-white/70">
                      /mo
                    </span>
                  </span>
                </div>

                <div className="bg-navy-950/70 p-5 border border-gold-400/30">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-gold-300 font-bold">
                    Projected Annual Capital Retained
                  </span>
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-400 mt-1">
                    ${annualSavings.toLocaleString()}
                  </div>
                  <p className="text-xs text-white/70 mt-1.5">
                    Reinvested directly into growth, systems, and working capital.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequest}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-gold-400 text-navy-900 py-4 px-6 text-xs font-bold uppercase tracking-[0.18em] hover:bg-gold-300 transition-colors"
            >
              <span>Request Tailored Scope</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
