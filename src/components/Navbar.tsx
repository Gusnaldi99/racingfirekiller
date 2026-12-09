"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getUiCopy } from "@/i18n/translations";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { locale, setLocale } = useLanguage();
  const copy = getUiCopy(locale).nav;

  useEffect(() => {
    let rafId = 0;
    let cachedDocHeight = 0;

    const measureDocHeight = () => {
      cachedDocHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    };

    const updateScroll = () => {
      rafId = 0;
      if (!cachedDocHeight) {
        measureDocHeight();
      }
      const y = window.scrollY;
      setScrolled(y > 20);
      setScrollProgress(
        cachedDocHeight > 0 ? Math.min(1, Math.max(0, y / cachedDocHeight)) : 0
      );
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    const handleResize = () => {
      cachedDocHeight = 0;
      handleScroll();
    };

    if (window.scrollY > 0) {
      rafId = requestAnimationFrame(updateScroll);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = copy.links;

  const renderLangToggle = (className = "") => (
    <div
      role="group"
      aria-label={copy.langGroupAria}
      className={`inline-flex items-center rounded-md bg-rfk-charcoal/85 border border-rfk-border p-0.5 font-heading font-bold text-xs tracking-wider ${className}`}
    >
      <button
        type="button"
        onClick={() => setLocale("id")}
        aria-pressed={locale === "id"}
        className={`min-w-[32px] min-h-[30px] px-2 py-1 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rfk-red ${
          locale === "id"
            ? "bg-rfk-red text-rfk-white shadow-sm"
            : "text-rfk-silver hover:text-rfk-white"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`min-w-[32px] min-h-[30px] px-2 py-1 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rfk-red ${
          locale === "en"
            ? "bg-rfk-red text-rfk-white shadow-sm"
            : "text-rfk-silver hover:text-rfk-white"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-300 ${
          isOpen
            ? "bg-rfk-black/95 backdrop-blur-md border-b border-rfk-border/80 py-3 sm:py-4 shadow-lg"
            : scrolled
              ? "bg-rfk-black/90 backdrop-blur-md border-b border-rfk-border/80 py-3 shadow-lg"
              : "bg-gradient-to-b from-rfk-black/95 to-transparent py-4 sm:py-5"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-rfk-red rounded p-1 shrink-0"
            aria-label={copy.brandAria}
          >
            <div className="relative w-32 h-8 min-[380px]:w-36 min-[380px]:h-9 sm:w-44 sm:h-10 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/assets/logo/RFK [Red White No Tagline].png"
                alt="RFK Racing Fire Killer"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 640px) 150px, 180px"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-semibold tracking-wider uppercase font-heading"
            aria-label={copy.desktopNavAria}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-rfk-silver hover:text-rfk-white transition-colors duration-200 py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-rfk-red-light after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:ring-2 focus-visible:ring-rfk-red rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Language Switcher + CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            {renderLangToggle()}
            <Link
              href="/#kontak"
              className="inline-flex items-center justify-center bg-rfk-red hover:bg-rfk-red-dark text-rfk-white font-heading tracking-wider uppercase font-bold text-sm px-5 py-2.5 rounded transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-rfk-white"
            >
              <span>{copy.ctaDesktop}</span>
            </Link>
          </div>

          {/* Mobile Language Switcher + Menu Button (min 44px tap target) */}
          <div className="md:hidden flex items-center gap-1.5">
            {renderLangToggle()}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-rfk-silver hover:text-rfk-white focus:outline-none focus-visible:ring-2 focus-visible:ring-rfk-red rounded"
              aria-label={isOpen ? copy.closeMenuAria : copy.openMenuAria}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="w-6 h-6 text-rfk-red-light" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Telemetry Progress Bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-rfk-border/20 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-rfk-red via-rfk-red-light to-sky-300 origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Drawer anchored directly below header */}
      {isOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label={copy.mobileDialogAria}
          className="md:hidden absolute inset-x-0 top-full bg-rfk-black/95 backdrop-blur-xl border-b border-rfk-border px-4 sm:px-6 py-4 sm:py-6 shadow-2xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto z-50"
        >
          <div className="flex flex-col gap-1.5 font-heading tracking-wider uppercase font-semibold text-base">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded text-rfk-silver-light hover:text-rfk-white hover:bg-rfk-charcoal/40 transition-colors border-b border-rfk-charcoal/30 text-base"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#kontak"
              onClick={() => setIsOpen(false)}
              className="mt-3 min-h-[46px] inline-flex items-center justify-center bg-rfk-red hover:bg-rfk-red-dark text-rfk-white font-bold py-3 px-4 rounded text-center tracking-wider text-sm sm:text-base"
            >
              <span>{copy.ctaMobile}</span>
            </Link>
          </div>
        </div>
      )}
    </header>

      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-rfk-black/65 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
