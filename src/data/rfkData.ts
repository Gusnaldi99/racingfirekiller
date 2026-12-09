export const RFK_WHATSAPP_NUMBER = "6281290003278";
export const RFK_WHATSAPP_DISPLAY = "081290003278";
export const RFK_WHATSAPP_DEFAULT_MESSAGE =
  "Halo Tim Racing Fire Killer, saya ingin berkonsultasi mengenai produk dan perlindungan kebakaran kendaraan RFK.";
export const RFK_WHATSAPP_DEFAULT_MESSAGE_EN =
  "Hello Racing Fire Killer Team, I would like to consult regarding RFK products and vehicle fire protection.";

/**
 * Builds a direct wa.me redirect URL with an optional pre-filled message.
 */
export function buildWhatsAppUrl(
  message: string = RFK_WHATSAPP_DEFAULT_MESSAGE
): string {
  return `https://wa.me/${RFK_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildLocalizedWhatsAppUrl(locale: "id" | "en"): string {
  return buildWhatsAppUrl(
    locale === "en"
      ? RFK_WHATSAPP_DEFAULT_MESSAGE_EN
      : RFK_WHATSAPP_DEFAULT_MESSAGE
  );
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
    value: "± 3",
    unit: "DETIK",
    label: "Waktu Pemadaman",
    detail: "Dirancang untuk memadamkan api dalam waktu kurang lebih 3 detik sebelum kebakaran meluas.",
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
    summary: "Waktu pemadaman kurang lebih 3 detik.",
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
    image: "/assets/tabung/RFK FIRE SUPP KIT.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "21A 113B C (Multi-Nosel)",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C hingga +60°C",
      material: "Tabung baja seamless 4 kg, pipa tembaga, dan nosel kuningan",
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
    title: "DISTRIBUSI MELALUI NOSEL",
    tagline: "Media pemadam disalurkan ke area yang dilindungi",
    description:
      "Nosel kuningan menyalurkan RFK Hartindo AF11E ke area yang telah ditentukan. Clean agent menjangkau titik api dan bekerja tanpa meninggalkan residu.",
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
      "Sistem diaktifkan dengan menarik kabel darurat dari kokpit atau sisi luar kendaraan. Katup mekanis membuka dan menyalurkan media RFK Hartindo AF11E melalui pipa tembaga ke nosel di area yang dilindungi. Sistem tidak bergantung pada kelistrikan kendaraan.",
  },
  {
    id: "faq-5",
    question: "Bagaimana garansi dan perawatan tabung RFK?",
    answer:
      "Tabung RFK dilengkapi indikator tekanan untuk membantu pemeriksaan kondisi tekanan. Racing Fire Killer memberikan garansi tekanan selama 5 tahun serta layanan inspeksi tekanan purnajual.",
  },
];


export const METRICS_EN: MetricItem[] = [
  {
    value: "± 3",
    unit: "SECONDS",
    label: "Knockdown Time",
    detail: "Engineered to suppress fire in roughly 3 seconds before flames spread.",
  },
  {
    value: "5",
    unit: "YEARS",
    label: "Pressure Warranty",
    detail: "5-year cylinder pressure warranty.",
  },
  {
    value: "A B C",
    unit: "FIRE CLASSES",
    label: "Triple Fire Class",
    detail: "Effective on solid materials, flammable liquids, and gases.",
  },
  {
    value: "14",
    unit: "bar",
    label: "Working Pressure",
    detail: "14 bar working pressure verified with a 27 bar hydraulic test.",
  },
];

export const FEATURE_PILLARS_EN: FeaturePillar[] = [
  {
    number: "01",
    title: "NON-CONDUCTIVE",
    summary: "Does not conduct electrical current.",
    detail:
      "RFK Hartindo AF11E clean agent is electrically non-conductive, making it safe to deploy around ECUs, wiring harnesses, alternators, and digital instrument clusters.",
    iconName: "Zap",
  },
  {
    number: "02",
    title: "ZERO RESIDUE",
    summary: "Leaves no extinguishing agent deposits behind.",
    detail:
      "Unlike dry chemical powder extinguishers, RFK Hartindo AF11E clean agent evaporates without leaving residue—simplifying post-incident inspection and component recovery.",
    iconName: "ShieldCheck",
  },
  {
    number: "03",
    title: "RAPID SUPPRESSION",
    summary: "Extinguishes fire in roughly 3 seconds.",
    detail:
      "Powered by Heat Seeking Technology, RFK Hartindo AF11E clean agent reaches the seat of the flame and interrupts the combustion chain reaction.",
    iconName: "Timer",
  },
  {
    number: "04",
    title: "CLASS A, B & C PROTECTION",
    summary: "Covers Class A, B, and C fire hazards.",
    detail:
      "Effective against solid combustibles (Class A), flammable liquids including gasoline, diesel, avgas, and methanol (Class B), as well as flammable gases (Class C).",
    iconName: "Flame",
  },
];

export const CANISTER_PRODUCTS_EN: CanisterProduct[] = [
  {
    id: "rfk-1kg",
    name: "RFK HARTINDO AF11E 1 kg",
    capacity: "1 kg",
    weightNumber: 1,
    badge: "MANUAL SERIES",
    subHeader: "1 kg PORTABLE EXTINGUISHER",
    ctaLabel: "CONSULT 1 kg CYLINDER",
    tagline: "Compact fire protection for automotive enthusiasts.",
    description:
      "RFK Hartindo AF11E 1 kg is a portable fire extinguisher designed for vehicle owners who value everyday practicality. Its compact footprint fits neatly inside the cabin without taking up space while remaining within immediate reach.",
    idealFor:
      "Daily drivers, classic cars, premium vehicles, collector cars, automotive club builds, as well as big bikes and touring motorcycles.",
    image: "/assets/tabung/RFK-1-KG.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "8A 34B C",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C to +60°C",
      material: "High-strength seamless steel cylinder",
    },
  },
  {
    id: "rfk-2kg",
    name: "RFK HARTINDO AF11E 2 kg",
    capacity: "2 kg",
    weightNumber: 2,
    badge: "MANUAL SERIES",
    subHeader: "2 kg PORTABLE EXTINGUISHER",
    ctaLabel: "CONSULT 2 kg CYLINDER",
    tagline: "More capacity. More confidence.",
    description:
      "RFK Hartindo AF11E 2 kg delivers double the extinguishing agent capacity of the 1 kg unit while retaining portable extinguisher convenience—ideal for drivers wanting extra reserve without installing a plumbed-in system.",
    idealFor:
      "Daily drivers, classic cars, premium vehicles, collector cars, modified builds, high-performance street cars, track-day cars, and off-road rigs.",
    image: "/assets/tabung/RFK-2-KG.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "13A 70B C",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C to +60°C",
      material: "High-strength seamless steel cylinder",
    },
  },
  {
    id: "rfk-4kg",
    name: "RFK 4 kg FIRE SUPPRESSION KIT",
    capacity: "4 kg",
    weightNumber: 4,
    badge: "SUPPRESSION SERIES",
    subHeader: "4 kg INTEGRATED FIRE SUPPRESSION SYSTEM",
    ctaLabel: "CONSULT 4 kg FIRE SUPPRESSION KIT",
    tagline: "Motorsport-grade fire suppression system for racing vehicles.",
    description:
      "The RFK 4 kg Fire Suppression Kit is a plumbed-in suppression system engineered for competition vehicles. RFK Hartindo AF11E clean agent is routed through copper tubing and nozzles directly to high-risk zones including the engine bay, cockpit, and fuel system. Its manual mechanical pull-cable activation operates independently of vehicle electrical power.",
    idealFor:
      "Touring car racing, rally, drifting, time attack, off-road competition, track-day builds, and dedicated race cars.",
    image: "/assets/tabung/RFK FIRE SUPP KIT.webp",
    specs: {
      agent: "RFK Hartindo AF11E (clean agent)",
      fireRating: "21A 113B C (Multi-Nozzle)",
      workingPressure: "14 bar",
      testPressure: "27 bar",
      operatingTemp: "-30°C to +60°C",
      material: "4 kg seamless steel cylinder, copper tubing, and brass nozzles",
    },
  },
];

export const SYSTEM_STEPS_EN: SystemStep[] = [
  {
    step: "01",
    title: "MANUAL ACTIVATION",
    tagline: "Emergency pull cables inside cockpit and exterior",
    description:
      "The driver or track marshal activates the RFK 4 kg Fire Suppression Kit by pulling the emergency release cable mounted inside the cockpit or on the vehicle exterior.",
  },
  {
    step: "02",
    title: "MECHANICAL VALVE RELEASE",
    tagline: "14 bar mechanical valve opens instantaneously",
    description:
      "Pulling the cable mechanically opens the 4 kg cylinder valve, sending RFK Hartindo AF11E clean agent through the copper distribution manifold with zero reliance on vehicle battery power.",
  },
  {
    step: "03",
    title: "NOZZLE DISTRIBUTION",
    tagline: "Clean agent discharged across protected zones",
    description:
      "Brass nozzles discharge RFK Hartindo AF11E across targeted fire zones. The clean agent seeks out flames and suppresses fire with zero residue.",
  },
];

export const TECH_SPECS_EN: TechSpecRow[] = [
  { parameter: "Extinguishing Agent", value: "RFK Hartindo AF11E (clean agent)", standard: "CFC & Halon free" },
  { parameter: "Available Capacities", value: "1 kg & 2 kg portable cylinders; RFK 4 kg Fire Suppression Kit", standard: "RFK product lineup" },
  { parameter: "Fire Classification", value: "Class A (Solids), Class B (Liquids), Class C (Gases)", standard: "EN3 / ISO 7165" },
  { parameter: "Working Pressure", value: "14 bar at 20°C", standard: "Built-in pressure gauge" },
  { parameter: "Test Pressure", value: "27 bar", standard: "Hydraulic pressure test" },
  { parameter: "Operating Temperature", value: "-30°C to +60°C", standard: "Full climate operating range" },
  { parameter: "Cylinder Material", value: "High-strength seamless steel", standard: "Corrosion-resistant black finish" },
  { parameter: "Valve & Lever", value: "Brass and red anodized aluminum", standard: "Safety pin (portable units)" },
  { parameter: "Certifications", value: "CE Marking, EN3 Certified, ISO 9001, Bureau Veritas", standard: "Internationally lab tested" },
  { parameter: "Warranty & Durability", value: "5-year pressure warranty", standard: "Official after-sales support" },
];

export const FAQS_EN: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does RFK Hartindo AF11E differ from dry chemical powder extinguishers?",
    answer:
      "Dry chemical powder leaves residue across engine components and electrical connectors, requiring extensive cleanup after discharge. When exposed to moisture, powder residue can also promote corrosion and rust on iron and steel parts. RFK Hartindo AF11E is an electrically non-conductive clean agent that leaves zero residue behind.",
  },
  {
    id: "faq-2",
    question: "Is RFK Hartindo AF11E safe around vehicle electronics and ECUs?",
    answer:
      "Yes. RFK Hartindo AF11E is non-conductive—it does not conduct electrical current, making it suitable for use around standalone ECUs, Power Distribution Modules (PDMs), and vehicle wiring harnesses.",
  },
  {
    id: "faq-3",
    question: "How are the RFK 1 kg and 2 kg cylinders mounted inside a vehicle?",
    answer:
      "Both the 1 kg and 2 kg portable cylinders include a mounting bracket for cabin installation. Choose a secure mounting location that keeps the extinguisher firmly held yet within quick reach during an emergency.",
  },
  {
    id: "faq-4",
    question: "How does the RFK 4 kg Fire Suppression Kit work?",
    answer:
      "The system is triggered by pulling the emergency cable from either the cockpit or vehicle exterior. A mechanical valve opens and routes RFK Hartindo AF11E clean agent through copper tubing to nozzles across protected zones—completely independent of vehicle electrical power.",
  },
  {
    id: "faq-5",
    question: "What warranty and maintenance apply to RFK cylinders?",
    answer:
      "Every RFK cylinder features an integrated pressure gauge for quick pressure verification. Racing Fire Killer provides a 5-year pressure warranty along with after-sales pressure inspection support.",
  },
];

export function getRfkData(locale: "id" | "en") {
  if (locale === "en") {
    return {
      metrics: METRICS_EN,
      featurePillars: FEATURE_PILLARS_EN,
      canisterProducts: CANISTER_PRODUCTS_EN,
      systemSteps: SYSTEM_STEPS_EN,
      techSpecs: TECH_SPECS_EN,
      faqs: FAQS_EN,
    };
  }
  return {
    metrics: METRICS,
    featurePillars: FEATURE_PILLARS,
    canisterProducts: CANISTER_PRODUCTS,
    systemSteps: SYSTEM_STEPS,
    techSpecs: TECH_SPECS,
    faqs: FAQS,
  };
}
