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
import { CANISTER_PRODUCTS, FAQS, SYSTEM_STEPS, TECH_SPECS } from "@/data/rfkData";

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
        "@type": "ItemList",
        "@id": "https://racingfirekiller.com/#products",
        name: "Lini Produk Racing Fire Killer Hartindo AF11E",
        itemListElement: CANISTER_PRODUCTS.map((prod, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            "@id": `https://racingfirekiller.com/#product-${prod.id}`,
            name: prod.name,
            sku: `RFK-AF11E-${prod.id.toUpperCase()}`,
            gtin12: "850026738542",
            category: prod.subHeader,
            description: prod.description,
            image: `https://racingfirekiller.com${encodeURI(prod.image)}`,
            brand: {
              "@type": "Brand",
              name: "Racing Fire Killer",
            },
            manufacturer: {
              "@id": "https://racingfirekiller.com/#organization",
            },
            additionalProperty: [
              { "@type": "PropertyValue", name: "Kapasitas", value: prod.capacity },
              { "@type": "PropertyValue", name: "Media Pemadam", value: prod.specs.agent },
              { "@type": "PropertyValue", name: "Kelas Pemadaman", value: prod.specs.fireRating },
              { "@type": "PropertyValue", name: "Tekanan Kerja", value: prod.specs.workingPressure },
              { "@type": "PropertyValue", name: "Tekanan Uji", value: prod.specs.testPressure },
              { "@type": "PropertyValue", name: "Suhu Operasional", value: prod.specs.operatingTemp },
              { "@type": "PropertyValue", name: "Material", value: prod.specs.material },
              { "@type": "PropertyValue", name: "Kendaraan Ideal", value: prod.idealFor },
              ...TECH_SPECS.filter((r) =>
                ["Sertifikasi Standar", "Masa Garansi & Ketahanan"].includes(r.parameter)
              ).map((r) => ({
                "@type": "PropertyValue",
                name: r.parameter,
                value: r.value,
              })),
            ],
          },
        })),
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

