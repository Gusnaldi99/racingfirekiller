export interface ShowcaseGalleryPhoto {
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export interface ShowcaseSpecItem {
  label: string;
  value: string;
}

export interface ShowcaseFeatureItem {
  number: string;
  title: string;
  description: string;
}

export interface ShowcaseItem {
  slug: string;
  title: string;
  subtitle: string;
  heroHeadline: string;
  badge: string;
  tagline: string;
  coverImage: string;
  overview: string;
  cardSummary: string;
  categoryTag: string;
  carSpecs: ShowcaseSpecItem[];
  rfkSystemSpecs: ShowcaseSpecItem[];
  features: ShowcaseFeatureItem[];
  whyRfk: {
    heading: string;
    paragraphs: string[];
    callout: string;
  };
  installationHighlights: {
    title: string;
    points: {
      location: string;
      description: string;
    }[];
  };
  gallery: ShowcaseGalleryPhoto[];
  testimonialOrQuote: {
    quote: string;
    author: string;
    role: string;
  };
  whatsappMessage: string;
}

export const SHOWCASES: ShowcaseItem[] = [
  {
    slug: "bmw-passato",
    title: "BMW Passato",
    subtitle: "Mobil Modifikasi Motorsport Pameran SEMA Show",
    heroHeadline: "STANDAR PROTEKSI INTERNASIONAL UNTUK MOBIL PAMERAN SEMA SHOW.",
    badge: "SEMA SHOW BUILD",
    tagline: "Proteksi Bersih untuk Mobil Balap dan Modifikasi Berkelas",
    coverImage: "/assets/passato/bmw-sema-1.jpg",
    overview:
      "BMW Passato merupakan proyek modifikasi yang tampil di SEMA Show Las Vegas. Kendaraan ini dilengkapi RFK 4 kg Fire Suppression Kit dengan aktivasi manual, media RFK Hartindo AF11E, pipa distribusi tembaga, dan braket pemasangan.",
    cardSummary:
      "BMW Passato tampil di SEMA Show Las Vegas dengan RFK 4 kg Fire Suppression Kit, dilengkapi aktivasi manual dan distribusi media pemadam melalui beberapa nosel.",
    categoryTag: "MODIFIKASI MOTORSPORT",
    carSpecs: [
      { label: "Platform Mobil", value: "Sasis BMW M Performance" },
      { label: "Panggung Internasional", value: "Pameran SEMA Show" },
      { label: "Peruntukan", value: "Lintasan Balap & Pameran Internasional" },
      { label: "Struktur Kokpit", value: "Roll Cage Penuh Standar FIA" },
      { label: "Sistem Bahan Bakar", value: "Sistem Bahan Bakar Balap Tekanan Tinggi" },
      { label: "Manajemen Mesin", value: "ECU Balap Mandiri & Kabel Mil-Spec" },
    ],
    rfkSystemSpecs: [
      { label: "Sistem Pemadam", value: "RFK 4 kg Fire Suppression Kit (aktivasi manual)" },
      { label: "Media Pemadam", value: "RFK Hartindo AF11E (clean agent)" },
      { label: "Kapasitas Tabung", value: "4 kg" },
      { label: "Aktivasi Sistem", value: "Aktivasi mekanis melalui kabel penarik darurat (tanpa kelistrikan)" },
      { label: "Tekanan Kerja", value: "14 bar (Uji Tekanan Hidrolik 27 bar)" },
      { label: "Distribusi & Braket", value: "Pipa tembaga, nosel kuningan, dan braket heavy-duty" },
      { label: "Zona Proteksi", value: "Ruang Mesin (Turbo & Manifold), Tangki BBM & Kokpit" },
      { label: "Waktu Padam", value: "Kurang lebih 3 Detik Pelepasan Efektif" },
      { label: "Karakteristik Residu", value: "Tanpa residu; nonkonduktif" },
    ],
    features: [
      {
        number: "01",
        title: "CLEAN AGENT TANPA RESIDU",
        description:
          "Clean agent RFK Hartindo AF11E tidak meninggalkan residu pada komponen mesin, termasuk titanium, aluminium, dan sensor.",
      },
      {
        number: "02",
        title: "AKTIVASI MANUAL MEKANIS",
        description:
          "Sistem diaktifkan melalui kabel penarik darurat di kokpit atau sisi luar kendaraan, tanpa bergantung pada daya aki maupun kelistrikan mobil.",
      },
      {
        number: "03",
        title: "NONKONDUKTIF",
        description:
          "Media RFK Hartindo AF11E tidak menghantarkan arus listrik dan sesuai untuk penggunaan di sekitar PDM, instrumen digital, dan wiring harness.",
      },
      {
        number: "04",
        title: "DISTRIBUSI MELALUI NOSEL",
        description:
          "Nosel kuningan yang terhubung melalui pipa tembaga menyalurkan media pemadam ke area yang telah ditentukan.",
      },
    ],
    whyRfk: {
      heading: "Perlindungan Kebakaran pada BMW Passato",
      paragraphs: [
        "Proyek modifikasi seperti BMW Passato menuntut perhatian terhadap setiap detail, mulai dari mesin kustom, sistem kelistrikan, hingga komponen aerodinamika. Perlindungan kebakaran menjadi bagian penting dalam menjaga kendaraan dan komponennya.",
        "Media pemadam berbasis serbuk kimia dapat meninggalkan endapan di ruang mesin dan pada konektor listrik. Pada kendaraan dengan komponen bernilai tinggi, residu tersebut dapat menambah kebutuhan pembersihan dan pemeriksaan setelah penggunaan.",
        "RFK 4 kg Fire Suppression Kit menggunakan clean agent RFK Hartindo AF11E. Media pemadam bekerja dengan menghambat reaksi berantai pembakaran tanpa meninggalkan residu. Sifatnya yang nonkonduktif mendukung penggunaan di sekitar perangkat elektronik kendaraan.",
      ],
      callout:
        "Perlindungan kebakaran merupakan bagian penting dari persiapan mobil berperforma tinggi, baik untuk pameran maupun penggunaan di lintasan.",
    },
    installationHighlights: {
      title: "Detail Konfigurasi Pemasangan RFK 4 kg pada BMW Passato",
      points: [
        {
          location: "Tabung 4 kg & Kabel Tarik Kokpit",
          description:
            "Tabung RFK 4 kg Fire Suppression Kit dipasang pada sasis kabin, dengan kabel penarik darurat yang mudah dijangkau pengemudi.",
        },
        {
          location: "Braket Kokoh Motorsport",
          description:
            "Braket heavy-duty digunakan untuk menjaga posisi tabung saat kendaraan bergerak.",
        },
        {
          location: "Pipa Tembaga & Titik Nosel",
          description:
            "Pipa tembaga menghubungkan tabung dengan nosel di area turbocharger, manifold, tangki bahan bakar, dan kokpit.",
        },
        {
          location: "Panel Indikator Tekanan",
          description:
            "Indikator tekanan ditempatkan agar mudah diperiksa oleh pengemudi dan mekanik sebelum kendaraan digunakan.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/passato/bmw-sema-1.jpg",
        title: "Tampilan BMW Passato",
        caption:
          "BMW Passato dengan paket aerodinamika lebar dan RFK 4 kg Fire Suppression Kit.",
        tag: "01 / EKSTERIOR & AERO",
      },
      {
        src: "/assets/passato/bmw-sema-2.jpg",
        title: "Tabung 4 kg & Kabel Aktivasi",
        caption:
          "Penempatan tabung RFK 4 kg Fire Suppression Kit dan kabel aktivasi manual di area kokpit.",
        tag: "02 / INTEGRASI KOKPIT",
      },
      {
        src: "/assets/passato/bmw-sema-3.jpg",
        title: "Detail Braket & Katup Mekanis",
        caption:
          "Braket pemasangan tabung dan katup mekanis dengan indikator tekanan.",
        tag: "03 / DUDUKAN TABUNG 4 kg",
      },
      {
        src: "/assets/passato/bmw-sema-4.jpg",
        title: "Perlindungan Ruang Mesin & Turbo",
        caption:
          "Penempatan sistem pemadam pada area ruang mesin dan turbocharger.",
        tag: "04 / PROTEKSI RUANG MESIN",
      },
      {
        src: "/assets/passato/bmw-sema-5.jpg",
        title: "Konfigurasi Kendaraan",
        caption:
          "Integrasi sistem pemadam RFK pada proyek BMW Passato.",
        tag: "05 / SIAP LINTASAN",
      },
    ],
    testimonialOrQuote: {
      quote:
        "Pada level modifikasi motorsport tertinggi, estetika dan keselamatan harus berada di level yang sama. RFK memberikan perlindungan pemadaman terbersih tanpa merusak ruang mesin bernilai tinggi.",
      author: "Passato Motorsport Engineering",
      role: "Builder Otomotif Internasional",
    },
    whatsappMessage:
      "Halo Tim Racing Fire Killer, saya tertarik dengan RFK 4 kg Fire Suppression Kit seperti yang terpasang pada BMW Passato. Saya ingin berkonsultasi mengenai pemasangan pada mobil saya.",
  },
  {
    slug: "driftbull-garasi-drift",
    title: "Driftbull - Garasi Drift",
    subtitle: "Mobil Kompetisi Drift Profesional",
    heroHeadline: "PERLINDUNGAN PEMADAM AKTIF DI ARENA DRIFTING PALING EKSTREM.",
    badge: "GARASI DRIFT / MOBIL PRO DRIFT",
    tagline: "Dipercaya Tim Garasi Drift untuk Menghadapi Panas Ekstrem Lintasan Drift",
    coverImage: "/assets/driftbull/driftbull-1.jpg",
    overview:
      "Driftbull merupakan mobil kompetisi drifting milik Garasi Drift (Ziko Harnadi & Dipo Dwiki). Penggunaan kendaraan pada putaran mesin tinggi menuntut perhatian terhadap risiko kebakaran. Driftbull dilengkapi RFK 4 kg Fire Suppression Kit dengan aktivasi manual.",
    cardSummary:
      "Driftbull milik Garasi Drift menggunakan RFK 4 kg Fire Suppression Kit dengan aktivasi manual untuk mendukung perlindungan kebakaran pada kendaraan drift kompetisi.",
    categoryTag: "MOBIL DRIFT KOMPETISI",
    carSpecs: [
      { label: "Nama Mobil", value: "Driftbull oleh Garasi Drift" },
      { label: "Tim Balap", value: "Tim Motorsport Garasi Drift" },
      { label: "Disiplin Motorsport", value: "Professional Drifting / Tandem Battle" },
      { label: "Konfigurasi Mesin", value: "Mesin Kompetisi Turbocharger Tekanan Tinggi" },
      { label: "Sistem Kemudi & Sudut", value: "Pro Drift Angle Kit & Rem Tangan Hidrolik" },
      { label: "Kabin & Keselamatan", value: "Roll Cage Penuh Standar FIA & Sekat Firewall" },
    ],
    rfkSystemSpecs: [
      { label: "Sistem Pemadam", value: "RFK 4 kg Fire Suppression Kit (aktivasi manual)" },
      { label: "Media Pemadam", value: "RFK Hartindo AF11E (clean agent)" },
      { label: "Kapasitas Tabung", value: "4 kg" },
      { label: "Aktivasi Sistem", value: "Aktivasi mekanis melalui kabel penarik darurat (tanpa kelistrikan)" },
      { label: "Tekanan Kerja", value: "14 bar" },
      { label: "Distribusi & Braket", value: "Pipa tembaga, nosel kuningan, dan braket heavy-duty" },
      { label: "Cakupan Zona", value: "Ruang Mesin, Jalur Turbocharger, Tangki Bahan Bakar & Kokpit" },
      { label: "Waktu Respons", value: "Waktu pemadaman kurang lebih 3 detik" },
      { label: "Dampak Kelistrikan", value: "Nonkonduktif; untuk penggunaan di sekitar ECU dan PDM" },
    ],
    features: [
      {
        number: "01",
        title: "BRAKET HEAVY-DUTY",
        description:
          "Braket digunakan untuk menjaga posisi tabung 4 kg dan jalur distribusi saat kendaraan mengalami perubahan arah dan getaran di lintasan.",
      },
      {
        number: "02",
        title: "PEMADAMAN DI AREA RUANG MESIN",
        description:
          "RFK Hartindo AF11E disalurkan melalui nosel ke area turbocharger, manifold knalpot, dan tangki bahan bakar untuk membantu pemadaman saat terjadi kebakaran.",
      },
      {
        number: "03",
        title: "TANPA RESIDU",
        description:
          "Media pemadam tidak meninggalkan residu serbuk, sehingga memudahkan kru melakukan pemeriksaan komponen setelah penggunaan.",
      },
      {
        number: "04",
        title: "AKTIVASI MANUAL DARI KOKPIT",
        description:
          "Kabel penarik darurat ditempatkan dalam jangkauan pengemudi. Sistem diaktifkan secara mekanis tanpa bergantung pada kelistrikan kendaraan.",
      },
    ],
    whyRfk: {
      heading: "Perlindungan Kebakaran pada Driftbull",
      paragraphs: [
        "Dalam kompetisi drifting, mesin dan komponen kendaraan bekerja di bawah beban tinggi. Putaran mesin yang tinggi dan perubahan arah kendaraan menjadi bagian dari karakter penggunaan mobil drift.",
        "Temperatur tinggi di area manifold dan turbocharger, serta sistem bahan bakar bertekanan, merupakan faktor yang perlu diperhatikan dalam perlindungan kebakaran kendaraan.",
        "Media pemadam serbuk kimia dapat meninggalkan residu pada komponen mesin dan konektor ECU, sehingga memerlukan pembersihan dan pemeriksaan lebih lanjut setelah penggunaan.",
        "RFK 4 kg Fire Suppression Kit pada Driftbull menggunakan RFK Hartindo AF11E, clean agent nonkonduktif yang bekerja untuk memadamkan api tanpa meninggalkan residu.",
      ],
      callout:
        "Perlindungan kebakaran merupakan bagian dari persiapan kendaraan untuk kompetisi drifting.",
    },
    installationHighlights: {
      title: "Konfigurasi Pemasangan Proteksi RFK 4 kg pada Driftbull",
      points: [
        {
          location: "Tabung 4 kg pada Kabin / Roll Cage",
          description:
            "Tabung RFK 4 kg Fire Suppression Kit dipasang di dalam kabin Driftbull, dilengkapi katup mekanis dan indikator tekanan.",
        },
        {
          location: "Braket Heavy Duty",
          description:
            "Braket heavy-duty digunakan untuk menjaga posisi tabung saat kendaraan mengalami getaran dan perubahan arah.",
        },
        {
          location: "Jalur Pipa Tembaga & Nosel",
          description:
            "Nosel kuningan menyalurkan media pemadam ke area ruang mesin, turbocharger, exhaust manifold, dan kompartemen tangki bahan bakar.",
        },
        {
          location: "Kabel Penarik Darurat Manual (Pull-Cable)",
          description:
            "Kabel penarik darurat dipasang di kokpit dan sisi luar kendaraan agar dapat dijangkau oleh pengemudi maupun marshal.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/driftbull/driftbull-1.jpg",
        title: "Instalasi RFK 4 kg Fire Suppression Kit",
        caption:
          "Penempatan tabung RFK 4 kg Fire Suppression Kit dengan aktivasi manual pada Driftbull.",
        tag: "01 / TABUNG 4 kg KIT",
      },
      {
        src: "/assets/driftbull/driftbull-2.jpg",
        title: "Detail Braket Heavy-Duty",
        caption:
          "Braket pemasangan tabung 4 kg pada kendaraan drift.",
        tag: "02 / BRAKET HEAVY DUTY",
      },
      {
        src: "/assets/driftbull/driftbull-3.jpg",
        title: "Kokpit & Kabel Aktivasi Manual",
        caption:
          "Penempatan sistem RFK dan kabel penarik darurat di area kokpit Driftbull.",
        tag: "03 / KOKPIT BALAP",
      },
      {
        src: "/assets/driftbull/driftbull-4.jpg",
        title: "Tampilan Driftbull Garasi Drift",
        caption:
          "Tampilan kendaraan drift kompetisi milik Garasi Drift.",
        tag: "04 / TAMPILAN PENUH",
      },
      {
        src: "/assets/driftbull/driftbull-5.jpg",
        title: "Driftbull di Lintasan",
        caption:
          "RFK 4 kg Fire Suppression Kit sebagai bagian dari konfigurasi perlindungan kebakaran Driftbull.",
        tag: "05 / SIAP KOMPETISI",
      },
    ],
    testimonialOrQuote: {
      quote:
        "Di arena drift profesional, temperatur mesin dan turbo bekerja di titik didih ekstrem. Racing Fire Killer memberi kami ketenangan penuh untuk memacu mobil secara maksimal di setiap clipping point tanpa rasa takut.",
      author: "Garasi Drift Motorsport",
      role: "Tim Drift Profesional & Kreator Otomotif",
    },
    whatsappMessage:
      "Halo Tim Racing Fire Killer, saya melihat instalasi RFK 4 kg Fire Suppression Kit pada Driftbull Garasi Drift. Saya ingin mendapatkan informasi mengenai pemasangan pada mobil saya.",
  },
];

export const SHOWCASES_EN: ShowcaseItem[] = [
  {
    slug: "bmw-passato",
    title: "BMW Passato",
    subtitle: "SEMA Show Motorsport Custom Build",
    heroHeadline: "INTERNATIONAL-GRADE FIRE PROTECTION FOR A SEMA SHOW FEATURE BUILD.",
    badge: "SEMA SHOW BUILD",
    tagline: "Clean-Agent Protection for High-Caliber Race and Custom Builds",
    coverImage: "/assets/passato/bmw-sema-1.jpg",
    overview:
      "BMW Passato is a custom motorsport project exhibited at the SEMA Show in Las Vegas. The vehicle is equipped with an RFK 4 kg Fire Suppression Kit featuring manual mechanical activation, RFK Hartindo AF11E clean agent, copper distribution tubing, and heavy-duty mounting brackets.",
    cardSummary:
      "Exhibited at the SEMA Show Las Vegas, BMW Passato runs an RFK 4 kg Fire Suppression Kit with manual cable activation and multi-nozzle clean-agent distribution.",
    categoryTag: "MOTORSPORT BUILD",
    carSpecs: [
      { label: "Vehicle Platform", value: "BMW M Performance Chassis" },
      { label: "International Stage", value: "SEMA Show Las Vegas" },
      { label: "Application", value: "Track Performance & International Show" },
      { label: "Cockpit Structure", value: "FIA-Spec Full Roll Cage" },
      { label: "Fuel System", value: "High-Pressure Motorsport Fuel System" },
      { label: "Engine Management", value: "Standalone Motorsport ECU & Mil-Spec Wiring" },
    ],
    rfkSystemSpecs: [
      { label: "Suppression System", value: "RFK 4 kg Fire Suppression Kit (manual activation)" },
      { label: "Extinguishing Agent", value: "RFK Hartindo AF11E (clean agent)" },
      { label: "Cylinder Capacity", value: "4 kg" },
      { label: "System Activation", value: "Mechanical emergency pull cable (zero electrical dependency)" },
      { label: "Working Pressure", value: "14 bar (27 bar Hydraulic Test)" },
      { label: "Distribution & Mount", value: "Copper tubing, brass nozzles, and heavy-duty bracket" },
      { label: "Protected Zones", value: "Engine Bay (Turbo & Manifold), Fuel Tank & Cockpit" },
      { label: "Knockdown Time", value: "Approx. 3 Seconds Effective Discharge" },
      { label: "Residue Profile", value: "Zero residue; non-conductive" },
    ],
    features: [
      {
        number: "01",
        title: "ZERO-RESIDUE CLEAN AGENT",
        description:
          "RFK Hartindo AF11E clean agent leaves no residue on custom engine hardware, including titanium, billet aluminum, and precision sensors.",
      },
      {
        number: "02",
        title: "MECHANICAL MANUAL ACTIVATION",
        description:
          "Triggered via emergency pull cables in the cockpit or exterior without relying on battery voltage or vehicle wiring.",
      },
      {
        number: "03",
        title: "NON-CONDUCTIVE",
        description:
          "RFK Hartindo AF11E does not conduct electricity, making it safe around PDMs, digital dashes, and custom wiring harnesses.",
      },
      {
        number: "04",
        title: "NOZZLE DISTRIBUTION",
        description:
          "Brass nozzles linked by copper distribution tubing discharge clean agent directly across designated high-risk zones.",
      },
    ],
    whyRfk: {
      heading: "Fire Protection on BMW Passato",
      paragraphs: [
        "A showcase build like BMW Passato demands attention to every engineering detail—from bespoke engine work and electronics to full aerodynamics. Fire protection plays a vital role in safeguarding both the car and its custom components.",
        "Conventional dry chemical powder can coat engine bays and electrical connectors in stubborn deposits. On high-value custom builds, powder residue adds extensive teardown, cleaning, and inspection work after discharge.",
        "The RFK 4 kg Fire Suppression Kit uses RFK Hartindo AF11E clean agent to interrupt the combustion chain reaction without leaving residue behind, while its non-conductive nature protects onboard electronics.",
      ],
      callout:
        "Dedicated fire protection is an essential part of preparing any high-performance vehicle—both on the international show floor and on track.",
    },
    installationHighlights: {
      title: "RFK 4 kg Installation Highlights on BMW Passato",
      points: [
        {
          location: "4 kg Cylinder & Cockpit Pull Cable",
          description:
            "The RFK 4 kg Fire Suppression Kit cylinder mounts directly to the cabin chassis with an emergency pull cable positioned within the driver's reach.",
        },
        {
          location: "Heavy-Duty Motorsport Bracket",
          description:
            "Heavy-duty mounting brackets keep the cylinder locked firmly in place under cornering and braking loads.",
        },
        {
          location: "Copper Tubing & Nozzle Points",
          description:
            "Copper tubing links the main cylinder to nozzles aimed at the turbocharger, exhaust manifold, fuel tank, and cockpit.",
        },
        {
          location: "Pressure Gauge Visibility",
          description:
            "The integrated pressure gauge is oriented for quick pre-run checks by the driver and crew.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/passato/bmw-sema-1.jpg",
        title: "BMW Passato Exterior",
        caption:
          "BMW Passato featuring widebody aerodynamics and an integrated RFK 4 kg Fire Suppression Kit.",
        tag: "01 / EXTERIOR & AERO",
      },
      {
        src: "/assets/passato/bmw-sema-2.jpg",
        title: "4 kg Cylinder & Activation Cable",
        caption:
          "Cockpit placement of the RFK 4 kg Fire Suppression Kit cylinder and manual pull-cable release.",
        tag: "02 / COCKPIT INTEGRATION",
      },
      {
        src: "/assets/passato/bmw-sema-3.jpg",
        title: "Bracket & Mechanical Valve Detail",
        caption:
          "Cylinder mounting bracket and mechanical release valve with integrated pressure gauge.",
        tag: "03 / 4 kg CYLINDER MOUNT",
      },
      {
        src: "/assets/passato/bmw-sema-4.jpg",
        title: "Engine Bay & Turbo Protection",
        caption:
          "Fire suppression routing protecting the engine bay and turbocharger assembly.",
        tag: "04 / ENGINE BAY PROTECTION",
      },
      {
        src: "/assets/passato/bmw-sema-5.jpg",
        title: "Full Vehicle Configuration",
        caption:
          "Complete RFK fire suppression integration aboard the BMW Passato project.",
        tag: "05 / TRACK READY",
      },
    ],
    testimonialOrQuote: {
      quote:
        "At the highest level of motorsport customization, aesthetics and safety must stand on equal ground. RFK delivers the cleanest suppression protection without harming a high-value engine bay.",
      author: "Passato Motorsport Engineering",
      role: "International Automotive Builder",
    },
    whatsappMessage:
      "Hello Racing Fire Killer Team, I am interested in the RFK 4 kg Fire Suppression Kit installed on BMW Passato and would like to consult on fitting it to my vehicle.",
  },
  {
    slug: "driftbull-garasi-drift",
    title: "Driftbull - Garasi Drift",
    subtitle: "Pro Competition Drift Car",
    heroHeadline: "ACTIVE FIRE SUPPRESSION IN THE MOST EXTREME PRO DRIFT ARENAS.",
    badge: "GARASI DRIFT / PRO DRIFT CAR",
    tagline: "Trusted by Garasi Drift to Tackle Extreme Competition Drift Temperatures",
    coverImage: "/assets/driftbull/driftbull-1.jpg",
    overview:
      "Driftbull is Garasi Drift's professional competition drift car (Ziko Harnadi & Dipo Dwiki). Sustained high-RPM operation and restricted airflow during sideways runs demand serious fire safety—equipped with an RFK 4 kg Fire Suppression Kit with manual activation.",
    cardSummary:
      "Garasi Drift's Driftbull relies on an RFK 4 kg Fire Suppression Kit with manual mechanical activation for pro-level competition drift fire protection.",
    categoryTag: "COMPETITION DRIFT CAR",
    carSpecs: [
      { label: "Vehicle Name", value: "Driftbull by Garasi Drift" },
      { label: "Race Team", value: "Garasi Drift Motorsport Team" },
      { label: "Motorsport Discipline", value: "Professional Drifting / Tandem Battle" },
      { label: "Engine Setup", value: "High-Boost Turbocharged Competition Engine" },
      { label: "Steering & Angle", value: "Pro Drift Angle Kit & Hydraulic Handbrake" },
      { label: "Cabin & Safety", value: "FIA-Spec Full Roll Cage & Firewall Bulkhead" },
    ],
    rfkSystemSpecs: [
      { label: "Suppression System", value: "RFK 4 kg Fire Suppression Kit (manual activation)" },
      { label: "Extinguishing Agent", value: "RFK Hartindo AF11E (clean agent)" },
      { label: "Cylinder Capacity", value: "4 kg" },
      { label: "System Activation", value: "Mechanical emergency pull cable (zero electrical dependency)" },
      { label: "Working Pressure", value: "14 bar" },
      { label: "Distribution & Mount", value: "Copper tubing, brass nozzles, and heavy-duty bracket" },
      { label: "Zone Coverage", value: "Engine Bay, Turbocharger Line, Fuel Cell & Cockpit" },
      { label: "Response Time", value: "Approx. 3 seconds knockdown time" },
      { label: "Electrical Impact", value: "Non-conductive; safe around standalone ECUs and PDMs" },
    ],
    features: [
      {
        number: "01",
        title: "HEAVY-DUTY BRACKET",
        description:
          "Keeps the 4 kg cylinder and distribution plumbing secure under rapid transitions and chassis vibration on track.",
      },
      {
        number: "02",
        title: "ENGINE BAY SUPPRESSION",
        description:
          "RFK Hartindo AF11E discharges through nozzles aimed at the turbocharger, exhaust manifold, and fuel cell for rapid knockdown.",
      },
      {
        number: "03",
        title: "ZERO RESIDUE",
        description:
          "Leaves no powder crust behind, enabling the pit crew to inspect components immediately after discharge.",
      },
      {
        number: "04",
        title: "MANUAL COCKPIT ACTIVATION",
        description:
          "Emergency pull cables sit within immediate reach of the driver and operate mechanically without vehicle electrical power.",
      },
    ],
    whyRfk: {
      heading: "Fire Protection on Driftbull",
      paragraphs: [
        "In competitive drifting, engines and drivetrains run under relentless load—combining sustained high RPM with rapid chassis transitions.",
        "Extreme heat around the exhaust manifold and turbocharger alongside pressurized fuel lines makes fire suppression a critical safety priority.",
        "Dry chemical powder leaves residue across engine hardware and ECU connectors, forcing lengthy teardown and cleanup before a car can return to competition.",
        "Driftbull's RFK 4 kg Fire Suppression Kit deploys RFK Hartindo AF11E—a non-conductive clean agent that suppresses flames rapidly with zero residue.",
      ],
      callout:
        "Reliable fire protection is an integral part of preparing any vehicle for professional drift competition.",
    },
    installationHighlights: {
      title: "RFK 4 kg Protection Layout on Driftbull",
      points: [
        {
          location: "4 kg Cylinder in Cabin / Roll Cage",
          description:
            "The RFK 4 kg Fire Suppression Kit cylinder mounts inside Driftbull's cabin, complete with its mechanical valve and pressure gauge.",
        },
        {
          location: "Heavy-Duty Mounting Bracket",
          description:
            "Heavy-duty brackets secure the cylinder against high-G transitions and track vibration.",
        },
        {
          location: "Copper Tubing & Nozzle Network",
          description:
            "Brass nozzles deliver clean agent across the engine bay, turbocharger, exhaust manifold, and fuel tank compartment.",
        },
        {
          location: "Manual Emergency Pull-Cable",
          description:
            "Emergency pull cables are positioned inside the cockpit and on the exterior for instant access by driver or track marshal.",
        },
      ],
    },
    gallery: [
      {
        src: "/assets/driftbull/driftbull-1.jpg",
        title: "RFK 4 kg Fire Suppression Kit Installation",
        caption:
          "Placement of the manual-activation RFK 4 kg Fire Suppression Kit cylinder inside Driftbull.",
        tag: "01 / 4 kg KIT CYLINDER",
      },
      {
        src: "/assets/driftbull/driftbull-2.jpg",
        title: "Heavy-Duty Bracket Detail",
        caption:
          "Heavy-duty mounting bracket securing the 4 kg cylinder inside the drift chassis.",
        tag: "02 / HEAVY-DUTY BRACKET",
      },
      {
        src: "/assets/driftbull/driftbull-3.jpg",
        title: "Cockpit & Manual Release Cable",
        caption:
          "RFK system placement and emergency pull-cable routing inside Driftbull's cockpit.",
        tag: "03 / RACE COCKPIT",
      },
      {
        src: "/assets/driftbull/driftbull-4.jpg",
        title: "Garasi Drift Driftbull Stance",
        caption:
          "Garasi Drift's pro competition drift machine.",
        tag: "04 / FULL VIEW",
      },
      {
        src: "/assets/driftbull/driftbull-5.jpg",
        title: "Driftbull on Track",
        caption:
          "The RFK 4 kg Fire Suppression Kit integrated into Driftbull's competition safety package.",
        tag: "05 / COMPETITION READY",
      },
    ],
    testimonialOrQuote: {
      quote:
        "In pro drifting, engine and turbo temperatures operate at extreme boiling points. Racing Fire Killer gives us total peace of mind to push hard through every clipping point without hesitation.",
      author: "Garasi Drift Motorsport",
      role: "Pro Drift Team & Automotive Creators",
    },
    whatsappMessage:
      "Hello Racing Fire Killer Team, I saw the RFK 4 kg Fire Suppression Kit installed on Garasi Drift's Driftbull and would like details on installing it in my car.",
  },
];

export function getShowcases(locale: "id" | "en" = "id"): ShowcaseItem[] {
  return locale === "en" ? SHOWCASES_EN : SHOWCASES;
}

export function getShowcaseBySlug(
  slug: string,
  locale: "id" | "en" = "id"
): ShowcaseItem | undefined {
  const list = locale === "en" ? SHOWCASES_EN : SHOWCASES;
  return list.find((item) => item.slug === slug);
}

