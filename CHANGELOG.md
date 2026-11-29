# Changelog

Seluruh perubahan penting pada situs **Racing Fire Killer (RFK)** dicatat dalam berkas ini.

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
