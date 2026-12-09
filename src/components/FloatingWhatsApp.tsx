"use client";

import React from "react";
import { RFK_WHATSAPP_DISPLAY, buildLocalizedWhatsAppUrl } from "@/data/rfkData";
import { useLanguage } from "@/i18n/LanguageContext";
import { getUiCopy } from "@/i18n/translations";

/**
 * Floating WhatsApp action button fixed at bottom-right across all pages,
 * redirecting directly to the official RFK WhatsApp number.
 */
export default function FloatingWhatsApp() {
  const { locale } = useLanguage();
  const copy = getUiCopy(locale).floatingWa;
  const waUrl = buildLocalizedWhatsAppUrl(locale);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${copy.ariaPrefix} ${RFK_WHATSAPP_DISPLAY}`}
      title={`${copy.label} (${RFK_WHATSAPP_DISPLAY})`}
      className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-30 group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.5)] px-3.5 py-3.5 sm:px-5 sm:py-3.5 min-w-[48px] min-h-[48px] sm:min-w-[52px] sm:min-h-[52px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-rfk-black"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
      </svg>
      <span className="hidden sm:inline font-heading font-bold text-sm uppercase tracking-wider whitespace-nowrap">
        {copy.label}
      </span>
    </a>
  );
}
