import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShowcaseDetailView from "@/components/ShowcaseDetailView";
import { SHOWCASES, getShowcaseBySlug } from "@/data/showcaseData";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return SHOWCASES.map((item) => ({
    slug: item.slug,
  }));
}

const COVER_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "bmw-passato": { width: 1440, height: 810 },
  "driftbull-garasi-drift": { width: 1080, height: 608 },
};

export function generateMetadata({ params }: PageProps): Metadata {
  const item = getShowcaseBySlug(params.slug);

  if (!item) {
    return {
      title: "Showcase Tidak Ditemukan | Racing Fire Killer",
      description: "Dokumentasi instalasi produk Racing Fire Killer pada kendaraan.",
      robots: { index: false, follow: false },
    };
  }

  const pagePath = `/showcase/${item.slug}/`;
  const pageUrl = `https://racingfirekiller.com${pagePath}`;
  const dims = COVER_DIMENSIONS[item.slug] || { width: 1200, height: 630 };

  return {
    title: `${item.title} - Showcase Instalasi RFK | Racing Fire Killer`,
    description: item.overview,
    alternates: {
      canonical: pagePath,
    },
    openGraph: {
      type: "article",
      locale: "id_ID",
      url: pageUrl,
      siteName: "Racing Fire Killer",
      title: `${item.title} - Fire Suppression System Instalasi RFK`,
      description: item.cardSummary,
      images: [
        {
          url: item.coverImage,
          width: dims.width,
          height: dims.height,
          alt: item.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} - Showcase Instalasi RFK | Racing Fire Killer`,
      description: item.cardSummary,
      images: [item.coverImage],
    },
  };
}

export default function ShowcaseDetailPage({ params }: PageProps) {
  const item = getShowcaseBySlug(params.slug);

  if (!item) {
    notFound();
  }

  // Find the other showcase to recommend
  const otherShowcase = SHOWCASES.find((s) => s.slug !== item.slug) || SHOWCASES[0];
  const pageUrl = `https://racingfirekiller.com/showcase/${item.slug}/`;

  const showcaseJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "https://racingfirekiller.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Showcase",
            item: "https://racingfirekiller.com/#showcase",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: `${item.title} — ${item.subtitle}`,
        description: item.overview,
        url: pageUrl,
        inLanguage: "id-ID",
        image: item.gallery.map((g) => `https://racingfirekiller.com${g.src}`),
        author: {
          "@id": "https://racingfirekiller.com/#organization",
        },
        publisher: {
          "@id": "https://racingfirekiller.com/#organization",
        },
        about: {
          "@id": "https://racingfirekiller.com/#product-rfk-4kg",
        },
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-rfk-black text-rfk-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(showcaseJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <ShowcaseDetailView item={item} otherShowcase={otherShowcase} />
      </main>
      <Footer />
    </div>
  );
}

