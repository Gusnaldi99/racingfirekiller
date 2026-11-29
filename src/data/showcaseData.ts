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
      { label: "Distribusi & Braket", value: "Pipa tembaga, 8 nosel kuningan, dan braket heavy-duty" },
      { label: "Zona Proteksi", value: "Ruang Mesin (Turbo & Manifold), Tangki BBM & Kokpit" },
      { label: "Waktu Padam Rata-rata", value: "Kurang dari 10 Detik Pelepasan Efektif" },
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
        title: "DISTRIBUSI MELALUI 8 NOSEL",
        description:
          "Delapan nosel kuningan yang terhubung melalui pipa tembaga menyalurkan media pemadam ke area yang telah ditentukan.",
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
          location: "Pipa Tembaga & 8 Titik Nosel",
          description:
            "Pipa tembaga menghubungkan tabung dengan delapan nosel di area turbocharger, manifold, tangki bahan bakar, dan kokpit.",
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
      { label: "Distribusi & Braket", value: "Pipa tembaga, 8 nosel kuningan, dan braket heavy-duty" },
      { label: "Cakupan Zona", value: "Ruang Mesin, Jalur Turbocharger, Tangki Bahan Bakar & Kokpit" },
      { label: "Waktu Respons", value: "Waktu pemadaman rata-rata 10 detik" },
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
          location: "Jalur Pipa Tembaga & 8 Nosel",
          description:
            "Delapan nosel kuningan menyalurkan media pemadam ke area ruang mesin, turbocharger, exhaust manifold, dan kompartemen tangki bahan bakar.",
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

export function getShowcaseBySlug(slug: string): ShowcaseItem | undefined {
  return SHOWCASES.find((item) => item.slug === slug);
}

