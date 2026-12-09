"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Radio, Shield } from "lucide-react";
import { SYSTEM_STEPS } from "@/data/rfkData";
import ScrollReveal from "@/components/ScrollReveal";

const SuppressionDiagram = dynamic(
  () => import("@/components/SuppressionDiagram"),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl bg-rfk-surface border border-rfk-border/80 p-5 sm:p-6 aspect-[580/320]" />
    ),
  }
);

export default function SystemSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SYSTEM_STEPS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [autoCycle]);

  return (
    <section id="sistem" className="py-24 bg-rfk-black relative border-b border-rfk-border/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="text-xs sm:text-sm font-heading font-bold text-rfk-red-light tracking-wider uppercase mb-3">
                03 / SISTEM PEMADAMAN
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase font-heading tracking-tight text-rfk-white leading-tight">
                DIRANCANG UNTUK <br />
                <span className="text-rfk-red-light">BERTINDAK</span> CEPAT.
              </h2>
            </div>
            <p className="text-base sm:text-lg text-rfk-silver-light max-w-lg font-sans leading-relaxed">
              Respons cepat sangat penting saat terjadi kebakaran. RFK menawarkan alat pemadam api portabel 1 kg dan 2 kg untuk penggunaan manual, serta RFK 4 kg Fire Suppression Kit dengan aktivasi mekanis dan distribusi media pemadam melalui beberapa nosel.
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
                  <span>Opsi 1: Alat Pemadam Api Portabel</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-rfk-white tracking-wide mb-3">
                  TABUNG PORTABEL 1 kg &amp; 2 kg
                </h3>
                <p className="text-sm sm:text-base text-rfk-silver-light font-sans leading-relaxed mb-6">
                  Tabung 1 kg atau 2 kg ditempatkan di dalam kabin menggunakan braket, pada lokasi yang mudah dijangkau. Tabung dapat dilepas dari dudukannya dan dioperasikan secara manual saat diperlukan.
                </p>
              </div>
              <div className="pt-4 border-t border-rfk-border/40 text-xs sm:text-sm text-rfk-silver-light font-mono flex flex-wrap items-center justify-between gap-2">
                <span>Penempatan: lantai kabin atau konsol</span>
                <span className="text-rfk-red-light font-bold">Pengoperasian manual</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Mode 2: Integrated Manual Release Suppression Kit */}
          <ScrollReveal delayMs={90}>
            <div className="h-full p-5 sm:p-8 rounded-xl bg-rfk-surface border border-rfk-red/45 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-rfk-red/20 text-rfk-red-light text-xs sm:text-sm font-heading font-semibold tracking-wider mb-4 border border-rfk-red/30">
                  <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>OPSI 2: RFK 4 kg FIRE SUPPRESSION KIT</span>
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-rfk-white tracking-wide mb-3">
                  SISTEM PEMADAM TERINTEGRASI 4 kg
                </h3>
                <p className="text-sm sm:text-base text-rfk-silver-light font-sans leading-relaxed mb-6">
                  Sistem diaktifkan secara manual melalui kabel penarik darurat. Media RFK Hartindo AF11E dari tabung 4 kg dialirkan melalui pipa tembaga menuju nosel di area yang dilindungi. Aktivasi tidak bergantung pada kelistrikan kendaraan.
                </p>
              </div>
              <div className="pt-4 border-t border-rfk-border/40 text-xs sm:text-sm text-rfk-silver-light font-mono flex flex-wrap items-center justify-between gap-2">
                <span>Cakupan: ruang mesin dan tangki bahan bakar</span>
                <span className="text-rfk-red-light font-bold">Aktivasi mekanis</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Interactive 3-Stage Mechanism + Engine Bay Suction Graphic (Breaks 3-card template, R-05) */}
        <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="mb-4">
              <span className="text-xs sm:text-sm font-heading font-bold text-rfk-silver-light tracking-wider uppercase block mb-1">
                Alur Mekanisme Kerja
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase font-heading text-rfk-white">
                Tiga Tahap Proteksi Tanpa Jeda
              </h3>
            </div>

            {SYSTEM_STEPS.map((step, idx) => {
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
                Butuh Konfigurasi Khusus untuk Mobil Anda?
              </h4>
              <p className="text-sm sm:text-base text-rfk-silver-light font-sans">
                Tim teknis RFK siap membantu menentukan konfigurasi instalasi RFK 4 kg Fire Suppression Kit, termasuk kebutuhan ruang mesin dan penempatan nosel.
              </p>
            </div>
            <a
              href="#kontak"
              className="rfk-cta-sheen w-full sm:w-auto inline-flex items-center justify-center bg-rfk-red hover:bg-rfk-red-dark text-rfk-white font-heading font-bold text-sm sm:text-base tracking-wider uppercase px-6 sm:px-7 py-4 rounded transition-[transform,background-color] duration-200 hover:-translate-y-0.5 shrink-0 focus-visible:ring-2 focus-visible:ring-rfk-white min-h-[48px]"
            >
              <span>DISKUSIKAN INSTALASI</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
