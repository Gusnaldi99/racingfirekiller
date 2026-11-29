import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Montserrat } from "next/font/google";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020202",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Racing Fire Killer | Pemadam Kebakaran untuk Mobil Balap & Modifikasi",
  description:
    "Racing Fire Killer menghadirkan alat pemadam api portabel RFK Hartindo AF11E 1 kg dan 2 kg serta RFK 4 kg Fire Suppression Kit untuk mobil balap dan modifikasi. Nonkonduktif, tanpa residu, dengan garansi tekanan 5 tahun.",
  keywords: [
    "racing fire killer",
    "APAR mobil balap",
    "pemadam api motorsport",
    "RFK Hartindo AF11E",
    "Racing Fire Killer Hartindo AF11E",
    "sistem pemadam mobil balap",
    "APAR gas bersih",
    "APAR tanpa residu",
    "keselamatan kebakaran mobil modifikasi",
  ],
  authors: [{ name: "Racing Fire Killer" }],
  creator: "PT Solusi Keselamatan Berkendara",
  publisher: "Racing Fire Killer",
  metadataBase: new URL("https://www.racingfirekiller.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://www.racingfirekiller.com/",
    title: "Racing Fire Killer | Pemadam Kebakaran untuk Mobil Balap & Modifikasi",
    description:
      "Alat pemadam api portabel dan RFK 4 kg Fire Suppression Kit untuk mobil balap dan modifikasi. Menggunakan clean agent RFK Hartindo AF11E yang nonkonduktif dan tidak meninggalkan residu.",
    siteName: "Racing Fire Killer",
    images: [
      {
        url: "/assets/logo/rfk-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Racing Fire Killer Keselamatan Kebakaran Otomotif",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Racing Fire Killer | Pemadam Kebakaran untuk Mobil Balap & Modifikasi",
    description:
      "Perlindungan kebakaran untuk mobil balap dengan clean agent RFK Hartindo AF11E yang nonkonduktif dan tidak meninggalkan residu.",
    images: ["/assets/logo/rfk-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.racingfirekiller.com/#organization",
        name: "Racing Fire Killer",
        url: "https://www.racingfirekiller.com",
        logo: "https://www.racingfirekiller.com/assets/logo/rfk-logo-white.png",
        description:
          "Alat pemadam api dan sistem pemadam kebakaran untuk kendaraan otomotif dan motorsport dengan media RFK Hartindo AF11E.",
        parentOrganization: {
          "@type": "Organization",
          name: "PT Solusi Keselamatan Berkendara",
        },
      },
      {
        "@type": "Product",
        "@id": "https://www.racingfirekiller.com/#product-af11e",
        name: "Racing Fire Killer Hartindo AF11E",
        description:
          "Alat pemadam api dengan clean agent RFK Hartindo AF11E untuk kendaraan balap, dengan sertifikasi EN3 dan CE.",
        brand: {
          "@type": "Brand",
          name: "Racing Fire Killer",
        },
      },
    ],
  };

  return (
    <html lang="id" className={`${barlowCondensed.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-rfk-black text-rfk-white min-h-screen antialiased selection:bg-rfk-red selection:text-rfk-white">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
