import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TelemetryTicker from "@/components/TelemetryTicker";
import WhySection from "@/components/WhySection";
import ProductSection from "@/components/ProductSection";
import SystemSection from "@/components/SystemSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { FAQS, SYSTEM_STEPS } from "@/data/rfkData";

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://racingfirekiller.com/#webpage",
        url: "https://racingfirekiller.com/",
        name: "Racing Fire Killer | Pemadam Kebakaran untuk Mobil Balap & Modifikasi",
        isPartOf: { "@id": "https://racingfirekiller.com/#website" },
        about: { "@id": "https://racingfirekiller.com/#organization" },
        inLanguage: "id-ID",
      },
      {
        "@type": "HowTo",
        "@id": "https://racingfirekiller.com/#howto-suppression-kit",
        name: "Cara Kerja RFK 4 kg Fire Suppression Kit",
        description:
          "Alur mekanisme tiga tahap aktivasi manual mekanis dan distribusi nosel pada RFK 4 kg Fire Suppression Kit.",
        step: SYSTEM_STEPS.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.title,
          text: s.description,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": "https://racingfirekiller.com/#faq-schema",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-rfk-black text-rfk-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TelemetryTicker />
        <WhySection />
        <ProductSection />
        <SystemSection />
        <ShowcaseSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

