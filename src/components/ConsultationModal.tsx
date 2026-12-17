"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { CAPABILITIES, COMPANY_INFO } from "@/data/consultancyData";

interface ConsultationModalProps {
  isOpen: boolean;
  initialInterest?: string;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  initialInterest = "",
  onClose,
}) => {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(
    initialInterest || CAPABILITIES[0].title
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) {
      setService(initialInterest);
    }
  }, [initialInterest]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-ivory-50 text-navy-900 w-full max-w-xl border-t-4 border-gold-400 shadow-2xl overflow-hidden">
        <div className="bg-navy-900 text-white px-6 sm:px-8 py-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-300">
              Confidential Inquiry
            </span>
            <h3 className="font-serif text-xl font-bold">
              Executive Briefing Request
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-white/70 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="w-12 h-12 bg-navy-900 text-gold-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-navy-900">
              Briefing Request Logged
            </h4>
            <p className="text-sm text-navy-900/75 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-semibold">{name}</span>. A
              managing partner from {COMPANY_INFO.entityName} will review your requirements
              regarding <span className="font-semibold">{service}</span> and
              respond shortly.
            </p>
            <div className="pt-2">
              <button
                onClick={resetAndClose}
                className="bg-navy-900 text-white px-8 py-3 text-xs font-bold uppercase tracking-[0.18em]"
              >
                Return to Website
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/70 mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tendai Moyo"
                  className="w-full px-3.5 py-2.5 bg-white border border-navy-900/20 text-sm focus:outline-none focus:border-navy-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/70 mb-1.5">
                  Organization *
                </label>
                <input
                  required
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Enterprise"
                  className="w-full px-3.5 py-2.5 bg-white border border-navy-900/20 text-sm focus:outline-none focus:border-navy-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/70 mb-1.5">
                Corporate Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 bg-white border border-navy-900/20 text-sm focus:outline-none focus:border-navy-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/70 mb-1.5">
                Area of Advisory Focus
              </label>
              <input
                type="text"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-navy-900/20 text-sm font-medium focus:outline-none focus:border-navy-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-navy-900/70 mb-1.5">
                Objectives & Context
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe your finance, internal controls, taxation, or strategy priorities..."
                className="w-full px-3.5 py-2.5 bg-white border border-navy-900/20 text-sm focus:outline-none focus:border-navy-900"
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-navy-900/60 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                Protected by strict client confidentiality
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-gold-600" />
                1 Lancester Avenue, Belvedere
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-navy-900 text-white py-3.5 text-xs font-bold uppercase tracking-[0.18em] hover:bg-navy-800 transition-colors"
            >
              Submit Executive Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
