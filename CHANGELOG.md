# Changelog

Seluruh perubahan penting pada situs **Racing Fire Killer (RFK)** dicatat dalam berkas ini.

## [2026-11-29] — Revisi Editorial Final Copywriting & Segmentasi Produk (`b85d6b8`)

### Diubah
- **Penyelarasan Copywriting Menyeluruh (`RFK Website Editorial Final.docx`)**:
  - **Metadata & SEO (`src/app/layout.tsx`, `src/app/showcase/[slug]/page.tsx`)**: Memperbarui title, meta description, OpenGraph, Twitter Card, Schema JSON-LD, dan deskripsi showcase agar lebih jelas membedakan APAR portabel 1 kg & 2 kg dengan RFK 4 kg Fire Suppression Kit serta penggunaan istilah *clean agent* RFK Hartindo AF11E.
  - **Hero & Telemetry Ticker (`src/components/Hero.tsx`, `src/components/TelemetryTicker.tsx`, `src/data/rfkData.ts`)**: Memperbarui eyebrow (`PERLINDUNGAN KEBAKARAN OTOMOTIF • RFK 2026`), deskripsi utama dengan *Heat Seeking Technology*, CTA `LIHAT PILIHAN PRODUK`, badge `RFK Hartindo AF11E (clean agent)`, metrik, dan item ticker (termasuk standardisasi satuan `bar` dan `GARANSI TEKANAN 5 TAHUN`).
  - **Keunggulan & Grafik Perbandingan (`src/components/WhySection.tsx`, `src/components/WhyComparisonGraphic.tsx`, `src/data/rfkData.ts`)**: Memperbarui narasi perbandingan **APAR Serbuk Kimia Konvensional** vs **Clean Agent RFK Hartindo AF11E** (menyoroti residu serbuk dan potensi korosi/karat serta pemadaman tanpa residu) dan 4 pilar keunggulan (menghapus klaim penurunan suhu hingga batas aman sesuai catatan editorial).
  - **Segmentasi Produk (`src/components/ProductSection.tsx`, `src/data/rfkData.ts`)**: Menyelaraskan lini produk menjadi **Manual Series** (`APAR PORTABEL 1 kg` & `2 kg`) dan **Suppression Series** (`RFK 4 kg FIRE SUPPRESSION KIT`), memperbarui tagline, deskripsi, rekomendasi kendaraan, spesifikasi, dan penulisan satuan SI (`1 kg`, `2 kg`, `4 kg`, `14 bar`, `27 bar`).
  - **Sistem, Diagram, FAQ, Kontak & Footer (`src/components/SystemSection.tsx`, `src/components/SuppressionDiagram.tsx`, `src/components/FaqSection.tsx`, `src/components/ContactSection.tsx`, `src/components/Footer.tsx`)**: Memperbarui penjelasan opsi portabel vs suppression kit 4 kg, label tahapan diagram 8 nosel, 5 item tanya jawab FAQ, garansi tekanan 5 tahun, opsi dropdown produk dan template WhatsApp pada formulir konsultasi, serta teks footer.
  - **Halaman Showcase & Spesifikasi (`src/components/ShowcaseSection.tsx`, `src/components/ShowcaseDetailView.tsx`, `src/components/SpecsSection.tsx`, `src/data/showcaseData.ts`)**: Memperbarui ringkasan kartu, narasi cerita, 4 keunggulan, konfigurasi instalasi, caption galeri 5 foto, tabel spesifikasi, dan pesan WhatsApp untuk **BMW Passato** dan **Driftbull - Garasi Drift**, serta teks `SpecsSection` (tetap nonaktif di beranda).

### Diverifikasi
- `npx tsc --noEmit` dan `npm run build` berjalan sukses (6 halaman statis berhasil di-generate tanpa error).

---

## [2026-11-29] — Konsistensi Branding & Pembaruan Copy Hero (`ef4948a`)

### Diubah
- **Standardisasi Branding `RFK` / `Racing Fire Killer` di depan `Hartindo AF11E`**:
  - Memperbarui nama produk pada `CANISTER_PRODUCTS` menjadi `RFK HARTINDO AF11E 1 KG` dan `RFK HARTINDO AF11E 2 KG`, serta memperbarui `specs.agent`, `TECH_SPECS`, `FEATURE_PILLARS`, `SYSTEM_STEPS`, dan `FAQS` di `src/data/rfkData.ts`.
  - Memperbarui seluruh narasi dan spesifikasi media pemadam pada data showcase (`BMW Passato` & `Driftbull - Garasi Drift`) di `src/data/showcaseData.ts`.
  - Memperbarui seluruh label, badge, legenda diagram, dan copy komponen UI agar selalu menyertakan `RFK` atau `Racing Fire Killer` di depan `Hartindo AF11E` pada:
    - `src/components/Hero.tsx` (kartu badge `RFK Hartindo AF11E Clean Agent`)
    - `src/components/TelemetryTicker.tsx` (`RFK HARTINDO AF11E CLEAN AGENT`)
    - `src/components/WhySection.tsx` & `src/components/WhyComparisonGraphic.tsx`
    - `src/components/ProductSection.tsx` (header sub-label, deskripsi, dan footnote garansi)
    - `src/components/SystemSection.tsx` & `src/components/SuppressionDiagram.tsx`
    - `src/components/ShowcaseSection.tsx` & `src/components/SpecsSection.tsx`
    - `src/components/FaqSection.tsx`, `src/components/ContactSection.tsx`, dan `src/components/Footer.tsx`
  - Memperbarui `description`, `keywords`, `openGraph.description`, `twitter.description`, dan schema JSON-LD pada `src/app/layout.tsx`.
- **Pembaruan Copy Hero (`src/components/Hero.tsx`)**:
  - Memperbarui paragraf deskripsi utama Hero agar mencakup cakupan kendaraan dari mobil operasional harian, mobil modifikasi, hingga mobil balap, serta menekankan hembusan gas **Racing Fire Killer** yang mengejar sumber panas dan memadamkan api di sela tersulit tanpa residu mesin maupun korsleting komponen elektrikal.

### Diverifikasi
- `npm run build` berjalan sukses (`next build` selesai tanpa error lint/type, 6 halaman statis berhasil di-generate).

---

## [2026-11-27] — Optimasi Aset, SEO & Animasi Interaktif (`931ace1`, `732389b`)

### Ditambahkan
- **SEO & Crawling (`931ace1`)**: Menambahkan `public/robots.txt` dan `public/sitemap.xml` untuk halaman utama serta rute `/showcase/bmw-passato/` dan `/showcase/driftbull-garasi-drift/`.
- **Komponen Animasi & Visualisasi (`732389b`)**:
  - `src/components/AnimatedCounter.tsx` untuk animasi angka metrik performa.
  - `src/components/SuppressionDiagram.tsx` untuk diagram skema kerja 8 nosel mekanis interaktif 3 tahap.
  - `src/components/TelemetryTicker.tsx` untuk marquee standar performa RFK.
  - `src/components/WhyComparisonGraphic.tsx` untuk perbandingan visual APAR serbuk kimia vs gas bersih RFK Hartindo AF11E.

### Diubah
- Kompresi dan optimasi ukuran gambar aset pada `public/assets/` (foto showcase BMW Passato, Driftbull, logo RFK, dan render tabung 1 KG, 2 KG, 4 KG).
- Penyempurnaan animasi CSS di `src/app/globals.css`, kanvas simulasi di `src/components/HeroSuppressionCanvas.tsx`, serta tata letak dan interaksi di seluruh section utama.

---

## [2026-11-25] — Simulasi Kanvas Hero & Scroll Reveal (`fb824a6`)

### Ditambahkan
- `src/components/HeroSuppressionCanvas.tsx`: Simulasi HTML5 Canvas untuk visualisasi hembusan gas bersih dan pemadaman api secara real-time di bagian Hero.
- `src/components/ScrollReveal.tsx`: Komponen reveal animasi saat elemen masuk ke viewport.

### Diubah
- Penyesuaian copywriting berbahasa Indonesia dan peningkatan kontras serta keterbacaan di seluruh section (`Hero.tsx`, `WhySection.tsx`, `ProductSection.tsx`, `SystemSection.tsx`, `ShowcaseSection.tsx`, `SpecsSection.tsx`, `FaqSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, dan `src/data/`).

---

## [2026-11-20] — Revisi Konten & Alur Sistem (`112d999`)

### Diubah
- Menyederhanakan halaman utama (`src/app/page.tsx`) dengan melepas section `SpecsSection` dari alur beranda.
- Memperbarui narasi sistem proteksi di `src/components/SystemSection.tsx` dan `src/data/rfkData.ts` dari aktivasi otomatis menjadi **tabung mandiri kabin (1 KG / 2 KG)** dan **Manual Release Suppression System (4 KG, kabel penarik darurat mekanis 8 nosel)**.
- Memperbarui detail spesifikasi dan ringkasan showcase di `src/components/ShowcaseSection.tsx` dan `src/data/showcaseData.ts`.

---

## [2026-11-06] — Inisialisasi & Peluncuran Landing Page RFK (`cfeef59` – `c1a98ac`)

### Ditambahkan
- Scaffold proyek Next.js 14 dengan Tailwind CSS, token warna/tipografi RFK (`Barlow Condensed` & `Montserrat`), aset resmi produk/logo/showcase, serta layer data bertipe (`src/data/rfkData.ts`, `src/data/showcaseData.ts`).
- Implementasi lengkap landing page modular (`Navbar`, `Hero`, `WhySection`, `ProductSection`, `SystemSection`, `ShowcaseSection`, `ShowcaseDetailView`, `FaqSection`, `ContactSection` dengan integrasi WhatsApp, dan `Footer`).
- Penambahan `favicon.ico`, `apple-touch-icon.png`, navigasi tab keyboard-accessible, target tap ramah mobile, dan scroll lock pada drawer mobile.
