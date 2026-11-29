export const RFK_WHATSAPP_NUMBER = "6281290003278";
export const RFK_WHATSAPP_DISPLAY = "081290003278";
export const RFK_WHATSAPP_DEFAULT_MESSAGE =
  "Halo Tim Racing Fire Killer, saya ingin berkonsultasi mengenai produk dan perlindungan kebakaran kendaraan RFK.";

/**
 * Builds a direct wa.me redirect URL with an optional pre-filled message.
 */
export function buildWhatsAppUrl(message: string = RFK_WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${RFK_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface CanisterProduct {
  id: string;
  name: string;
  capacity: string;
  weightNumber: number | string;
  badge: string;
  subHeader: string;
  ctaLabel: string;
  tagline: string;
  description: string;
  idealFor: string;
  image: string;
  specs: {
    agent: string;
    fireRating: string;
    workingPressure: string;
    testPressure: string;
    operatingTemp: string;
    material: string;
  };
}

export interface FeaturePillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
  iconName: "Zap" | "ShieldCheck" | "Timer" | "Flame";
}

export interface SystemStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
}

export interface TechSpecRow {
  parameter: string;
  value: string;
  standard: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface MetricItem {
  value: string;
  unit: string;
  label: string;
  detail: string;
}

export const METRICS: MetricItem[] = [
  {
    value: "10",
    unit: "DETIK",
    label: "Waktu Pemadaman Rata-rata",
    detail: "Dirancang untuk memadamkan api dengan cepat sebelum kebakaran meluas.",
  },
  {
    value: "5",
    unit: "TAHUN",
    label: "Garansi Tekanan",
    detail: "Garansi tekanan tabung selama 5 tahun.",
  },
  {
    value: "A B C",
    unit: "KELAS API",
    label: "Tiga Kelas Api",
    detail: "Untuk kebakaran material padat, cairan mudah terbakar, dan gas.",
  },
  {
    value: "14",
    unit: "bar",
    label: "Tekanan Kerja",
    detail: "Tekanan kerja 14 bar dengan tekanan uji hidrolik 27 bar.",
  },
];

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    number: "01",
    title: "NONKONDUKTIF",
    summary: "Tidak menghantarkan arus listrik.",
    detail:
      "Clean agent RFK Hartindo AF11E bersifat nonkonduktif, sehingga sesuai untuk penggunaan di sekitar ECU, wiring harness, alternator, dan panel instrumen digital.",
    iconName: "Zap",
  },
  {
    number: "02",
    title: "TANPA RESIDU",
    summary: "Tidak meninggalkan endapan media pemadam.",
    detail:
      "Berbeda dengan media pemadam serbuk kimia, clean agent RFK Hartindo AF11E tidak meninggalkan residu setelah digunakan. Hal ini memudahkan pemeriksaan dan pembersihan komponen setelah penggunaan.",
    iconName: "ShieldCheck",
  },
  {
    number: "03",
    title: "PEMADAMAN CEPAT",
    summary: "Waktu pemadaman rata-rata 10 detik.",
    detail:
      "Dengan Heat Seeking Technology, clean agent RFK Hartindo AF11E menjangkau titik api dan menghambat reaksi berantai pembakaran.",
    iconName: "Timer",
  },
  {
    number: "04",
    title: "PERLINDUNGAN TIGA KELAS API",
    summary: "Untuk kebakaran kelas A, B, dan C.",
    detail:
      "Efektif untuk kebakaran material padat (kelas A), cairan mudah terbakar seperti bensin, solar, avgas, dan metanol (kelas B), serta gas (kelas C).",
    iconName: "Flame",
  },
];

export const CANISTER_PRODUCTS: CanisterProduct[] = [
  {
    id: "rfk-1kg",
    name: "RFK HARTINDO AF11E 1 kg",
    capacity: "1 kg",
    weightNumber: 1,
    badge: "MANUAL SERIES",
    subHeader: "APAR PORTABEL 1 kg",
    ctaLabel: "KONSULTASI TABUNG 1 kg",
    tagline: "Compact fire protection for automotive enthusiasts.",
    description:
      "RFK Hartindo AF11E 1 kg merupakan alat pemadam api portabel yang dirancang untuk pemilik kendaraan yang mengutamakan kepraktisan. Ukurannya yang ringkas memudahkan penempatan di dalam kendaraan tanpa memakan banyak ruang, dengan lokasi yang mudah dijangkau saat dibutuhkan.",
    idealFor:
      "Mobil harian, mobil klasik, mobil premium, mobil koleksi, kendaraan komunitas otomotif, serta motor besar dan touring.",
    image: "/assets/tabung/RFK-1-KG.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "8A 34B C",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C hingga +60°C",
      material: "Tabung baja seamless berkekuatan tinggi",
    },
  },
  {
    id: "rfk-2kg",
    name: "RFK HARTINDO AF11E 2 kg",
    capacity: "2 kg",
    weightNumber: 2,
    badge: "MANUAL SERIES",
    subHeader: "APAR PORTABEL 2 kg",
    ctaLabel: "KONSULTASI TABUNG 2 kg",
    tagline: "More capacity. More confidence.",
    description:
      "RFK Hartindo AF11E 2 kg menawarkan kapasitas media pemadam yang lebih besar dibandingkan varian 1 kg, dengan tetap mempertahankan kepraktisan APAR portabel. Pilihan untuk pemilik kendaraan yang membutuhkan kapasitas tambahan tanpa harus memasang sistem pemadam terintegrasi.",
    idealFor:
      "Mobil harian, mobil klasik, mobil premium, mobil koleksi, mobil modifikasi, kendaraan berperforma tinggi, track day, serta kendaraan off-road.",
    image: "/assets/tabung/RFK-2-KG.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "13A 70B C",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C hingga +60°C",
      material: "Tabung baja seamless berkekuatan tinggi",
    },
  },
  {
    id: "rfk-4kg",
    name: "RFK 4 kg FIRE SUPPRESSION KIT",
    capacity: "4 kg",
    weightNumber: 4,
    badge: "SUPPRESSION SERIES",
    subHeader: "SISTEM PEMADAM KEBAKARAN TERINTEGRASI 4 kg",
    ctaLabel: "KONSULTASI FIRE SUPPRESSION KIT 4 kg",
    tagline: "Motorsport-grade fire suppression system for racing vehicles.",
    description:
      "RFK 4 kg Fire Suppression Kit dirancang sebagai sistem pemadam kebakaran yang terpasang pada kendaraan balap. Clean agent RFK Hartindo AF11E disalurkan melalui jaringan pipa dan nosel ke area berisiko kebakaran, seperti ruang mesin, kokpit, dan area sistem bahan bakar. Varian aktivasi manual menggunakan kabel penarik mekanis tanpa bergantung pada sistem kelistrikan kendaraan.",
    idealFor:
      "Touring race, rally, drifting, time attack, kompetisi off-road, track day, dan kendaraan balap lainnya.",
    image: "/assets/tabung/Perlengkapan-pemadam-kebakaran-otomotif.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "21A 113B C (Multi-Nosel)",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C hingga +60°C",
      material: "Tabung baja seamless 4 kg, pipa tembaga, dan 8 nosel kuningan",
    },
  },
];

export const SYSTEM_STEPS: SystemStep[] = [
  {
    step: "01",
    title: "AKTIVASI MANUAL",
    tagline: "Kabel penarik darurat di kokpit dan sisi luar kendaraan",
    description:
      "Pengemudi atau marshal dapat mengaktifkan RFK 4 kg Fire Suppression Kit dengan menarik kabel darurat yang terpasang di kokpit atau sisi luar kendaraan.",
  },
  {
    step: "02",
    title: "PEMBUKAAN KATUP",
    tagline: "Katup mekanis dengan tekanan kerja 14 bar",
    description:
      "Tarikan kabel membuka katup tabung 4 kg secara mekanis. Media RFK Hartindo AF11E mengalir melalui pipa distribusi tembaga tanpa memerlukan daya dari sistem kelistrikan kendaraan.",
  },
  {
    step: "03",
    title: "DISTRIBUSI MELALUI 8 NOSEL",
    tagline: "Media pemadam disalurkan ke area yang dilindungi",
    description:
      "Delapan nosel kuningan menyalurkan RFK Hartindo AF11E ke area yang telah ditentukan. Clean agent menjangkau titik api dan bekerja tanpa meninggalkan residu.",
  },
];

export const TECH_SPECS: TechSpecRow[] = [
  { parameter: "Media Pemadam", value: "RFK Hartindo AF11E (clean agent)", standard: "Bebas CFC & halon" },
  { parameter: "Kapasitas Tersedia", value: "Tabung portabel 1 kg dan 2 kg; RFK 4 kg Fire Suppression Kit", standard: "Pilihan produk RFK" },
  { parameter: "Klasifikasi Api", value: "Kelas A (Padat), Kelas B (Cairan), Kelas C (Gas)", standard: "EN3 / ISO 7165" },
  { parameter: "Tekanan Kerja", value: "14 bar pada 20°C", standard: "Indikator tekanan" },
  { parameter: "Tekanan Pengujian", value: "27 bar", standard: "Uji tekanan hidrolik" },
  { parameter: "Rentang Suhu Operasional", value: "-30°C hingga +60°C", standard: "Rentang suhu operasional" },
  { parameter: "Material Tabung", value: "Baja seamless berkekuatan tinggi", standard: "Lapisan hitam tahan korosi" },
  { parameter: "Katup & Tuas", value: "Kuningan dan aluminium anodized merah", standard: "Pin pengaman (tabung portabel)" },
  { parameter: "Sertifikasi Standar", value: "CE Marking, EN3 Certified, ISO 9001, Bureau Veritas", standard: "Lulus Uji Lab Internasional" },
  { parameter: "Masa Garansi & Ketahanan", value: "Garansi tekanan 5 tahun", standard: "Dukungan purnajual resmi" },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Apa perbedaan RFK Hartindo AF11E dengan APAR serbuk kimia?",
    answer:
      "APAR serbuk kimia meninggalkan residu yang dapat menempel pada komponen mesin dan konektor listrik, sehingga memerlukan pembersihan setelah penggunaan. Residu yang terpapar kelembapan juga berpotensi menyebabkan korosi, termasuk karat pada komponen besi dan baja. RFK Hartindo AF11E merupakan clean agent yang bersifat nonkonduktif dan tidak meninggalkan residu setelah digunakan.",
  },
  {
    id: "faq-2",
    question: "Apakah RFK Hartindo AF11E dapat digunakan di sekitar sistem kelistrikan dan ECU?",
    answer:
      "RFK Hartindo AF11E bersifat nonkonduktif. Media pemadam ini tidak menghantarkan arus listrik, sehingga sesuai untuk penggunaan di sekitar komponen seperti ECU, Power Distribution Module (PDM), dan rangkaian kabel kendaraan.",
  },
  {
    id: "faq-3",
    question: "Bagaimana pemasangan tabung RFK 1 kg dan 2 kg di kendaraan?",
    answer:
      "Tabung portabel 1 kg dan 2 kg dilengkapi braket untuk penempatan di dalam kabin. Pilih lokasi pemasangan yang memungkinkan tabung terpasang dengan kokoh dan mudah dijangkau saat dibutuhkan.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara kerja RFK 4 kg Fire Suppression Kit?",
    answer:
      "Sistem diaktifkan dengan menarik kabel darurat dari kokpit atau sisi luar kendaraan. Katup mekanis membuka dan menyalurkan media RFK Hartindo AF11E melalui pipa tembaga ke delapan nosel di area yang dilindungi. Sistem tidak bergantung pada kelistrikan kendaraan.",
  },
  {
    id: "faq-5",
    question: "Bagaimana garansi dan perawatan tabung RFK?",
    answer:
      "Tabung RFK dilengkapi indikator tekanan untuk membantu pemeriksaan kondisi tekanan. Racing Fire Killer memberikan garansi tekanan selama 5 tahun serta layanan inspeksi tekanan purnajual.",
  },
];

