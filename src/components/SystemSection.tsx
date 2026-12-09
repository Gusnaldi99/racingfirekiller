"use client";

import React, { useEffect, useState } from "react";
import { Radio, Shield } from "lucide-react";
import { getRfkData } from "@/data/rfkData";
import { useLanguage } from "@/i18n/LanguageContext";
import { getUiCopy } from "@/i18n/translations";
import ScrollReveal from "@/components/ScrollReveal";
import SuppressionDiagram from "@/components/SuppressionDiagram";

export default function SystemSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const { locale } = useLanguage();
  const copy = getUiCopy(locale).system;
  const systemSteps = getRfkData(locale).systemSteps;

  useEffect(() => {
    if (!autoCycle) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % systemSteps.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [autoCycle, systemSteps.length]);

  return (
    <section id="sistem" className="py-24 bg-rfk-black relative border-b border-rfk-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="text-xs sm:text-sm font-heading font-bold text-rfk-red-light tracking-wider uppercase mb-3">
                {copy.eyebrow}
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-heading tracking-tight text-rfk-white leading-tight">
                {copy.titleLine1} <br />
                <span className="text-rfk-red-light">{copy.titleHighlight}</span> {copy.titleAfter}
              </h2>
            </div>
            <p className="text-base sm:text-lg text-rfk-silver-light max-w-lg font-sans leading-relaxed">
              {copy.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Dual Mode Card Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Mode 1: Manual Portable Canister */}
          <ScrollReveal>
            <div className="h-full p-5 sm:p-8 rounded-xl bg-rfk-surface/70 border border-rfk-border/80 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-rfk-charcoal text-rfk-silver-light text-xs sm:text-sm font-heading font-semibold uppercase tracking-wider mb-4 border border-rfk-border">
                  <Shield className="w-3.5 h-3.5 text-rfk-red-light" aria-hidden="true" />
                  <span>{copy.opt1Badge}</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-rfk-white tracking-wide mb-3">
                  {copy.opt1Title}
                </h3>
                <p className="text-sm sm:text-base text-rfk-silver-light font-sans leading-relaxed mb-6">
                  {copy.opt1Desc}
                </p>
              </div>
              <div className="pt-4 border-t border-rfk-border/40 text-xs sm:text-sm text-rfk-silver-light font-mono flex flex-wrap items-center justify-between gap-2">
                <span>{copy.opt1FooterLeft}</span>
                <span className="text-rfk-red-light font-bold">{copy.opt1FooterRight}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Mode 2: Integrated Manual Release Suppression Kit */}
          <ScrollReveal delayMs={90}>
            <div className="h-full p-5 sm:p-8 rounded-xl bg-rfk-surface border border-rfk-red/45 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-rfk-red/20 text-rfk-red-light text-xs sm:text-sm font-heading font-semibold tracking-wider mb-4 border border-rfk-red/30">
                  <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.opt2Badge}</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-rfk-white tracking-wide mb-3">
                  {copy.opt2Title}
                </h3>
                <p className="text-sm sm:text-base text-rfk-silver-light font-sans leading-relaxed mb-6">
                  {copy.opt2Desc}
                </p>
              </div>
              <div className="pt-4 border-t border-rfk-border/40 text-xs sm:text-sm text-rfk-silver-light font-mono flex flex-wrap items-center justify-between gap-2">
                <span>{copy.opt2FooterLeft}</span>
                <span className="text-rfk-red-light font-bold">{copy.opt2FooterRight}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Interactive 3-Stage Mechanism + Engine Bay Suction Graphic (Breaks 3-card template, R-05) */}
        <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="mb-4">
              <span className="text-xs sm:text-sm font-heading font-bold text-rfk-silver-light tracking-wider uppercase block mb-1">
                {copy.flowEyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase font-heading text-rfk-white">
                {copy.flowTitle}
              </h3>
            </div>

            {systemSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => {
                    setAutoCycle(false);
                    setActiveStep(idx);
                  }}
                  aria-pressed={isActive}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-rfk-red ${
                    isActive
                      ? "bg-rfk-surface border-rfk-red/70"
                      : "bg-rfk-surface/40 border-rfk-border/50 hover:border-rfk-border"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span
                      className={`font-mono text-xl font-black ${
                        isActive ? "text-rfk-red-light" : "text-rfk-silver"
                      }`}
                    >
                      {step.step}
                    </span>
                    <h4 className="font-heading font-bold text-base sm:text-lg uppercase text-rfk-white">
                      {step.title}
                    </h4>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-rfk-silver-light font-heading tracking-wide mb-1">
                    {step.tagline}
                  </div>
                  <p className="text-xs sm:text-sm text-rfk-silver font-sans leading-relaxed">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <SuppressionDiagram activeStep={activeStep} />
          </div>
        </div>

        {/* Technical Consultation CTA Banner */}
        <ScrollReveal>
          <div className="p-5 sm:p-8 rounded-xl bg-gradient-to-r from-rfk-charcoal/90 via-rfk-surface to-rfk-charcoal/90 border border-rfk-border flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <h4 className="font-heading font-extrabold text-xl sm:text-2xl uppercase text-rfk-white tracking-wider mb-1">
                {copy.bannerTitle}
              </h4>
              <p className="text-sm sm:text-base text-rfk-silver-light font-sans">
                {copy.bannerDesc}
              </p>
            </div>
            <a
              href="#kontak"
              className="rfk-cta-sheen w-full sm:w-auto inline-flex items-center justify-center bg-rfk-red hover:bg-rfk-red-dark text-rfk-white font-heading font-bold text-sm sm:text-base tracking-wider uppercase px-6 sm:px-7 py-4 rounded transition-[transform,background-color] duration-200 hover:-translate-y-0.5 shrink-0 focus-visible:ring-2 focus-visible:ring-rfk-white min-h-[48px]"
            >
              <span>{copy.bannerCta}</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
