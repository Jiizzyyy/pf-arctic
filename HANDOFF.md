# HANDOFF - Portfolio Naufal Kadhafi

File ini dibuat supaya kerjaan OpenCode dari Linux bisa dilanjutkan aman di Windows walaupun session/chat lama tidak ikut pindah.

## Project

- Nama project: `pf-arctic`
- Tipe: React + Vite single-page portfolio
- Lokasi Linux sebelumnya: `/home/kadhafi/pf-arctic`
- Repository GitHub sebelumnya: `https://github.com/Jiizzyyy/pf-arctic.git`
- Deploy: Vercel

## Cara lanjut di Windows

1. Install kebutuhan dasar:
   - Git
   - Node.js LTS
   - OpenCode

2. Clone project:

   ```bash
   git clone https://github.com/Jiizzyyy/pf-arctic.git
   cd pf-arctic
   ```

3. Install dependency:

   ```bash
   npm install
   ```

4. Jalankan lokal:

   ```bash
   npm run dev
   ```

5. Validasi sebelum lanjut kerja:

   ```bash
   npm run build
   npm run lint
   ```

6. Buka OpenCode dari folder project `pf-arctic`, lalu beri konteks:

   ```text
   Baca HANDOFF.md dulu. Kita lanjut dari konteks ini.
   ```

## Kondisi project terakhir

Portfolio sudah berisi:

- Hero section
- Introduction / Overview
- Journey timeline
- Projects section
- Project detail modal
- Awards & Certifications
- Contact section
- Dark/light mode
- Language toggle ID/EN
- SEO metadata
- OG preview image
- Download CV button

Konten utama:

- Nama: Naufal Kadhafi
- Role: Android Developer
- Email: `kadhafinaufal2@gmail.com`
- Lokasi: Indonesia
- Fokus skill: Kotlin, Jetpack Compose, Flutter, Dart, Java, XML, Python, PHP, MySQL, Figma, GitHub, C++
- Project: CaloryApp, Siakad Polbangtan Malang, Agro Modern - BRMP, AttendRight, IntravelEase, E-Clinic, Acompstore

## File penting

- `src/App.jsx`
  - Data profil
  - Data projects
  - Data capabilities
  - Data awards/certifications
  - Copy bilingual ID/EN
  - State dark/light theme
  - State language toggle
  - Project modal logic

- `src/App.css`
  - Semua styling utama
  - CSS variables untuk theme
  - Layout section
  - Dark/light palette
  - Transition theme/language
  - Responsive styles

- `index.html`
  - SEO metadata
  - Open Graph metadata
  - Twitter card metadata
  - Title dan favicon

- `public/og-image.svg`
  - Preview image untuk social sharing

- `public/cv-naufal-kadhafi.pdf`
  - Target file CV yang dipakai tombol Download CV

## Keputusan desain terakhir

- Default theme: light mode
- Default language: Indonesian (`id`)
- Typography: SF Pro-style system font stack
- Tidak pakai Google Fonts lagi
- Visual direction: clean, elegant, modern, minimalis, banyak whitespace
- Theme transition: tetap pakai fade/blur `.is-switching`, bukan radial/veil transition

Light mode terakhir sudah diperbaiki:

- Background dibuat lebih warm cream
- Surface/card tidak terlalu putih datar
- Purple accent dibuat lebih balanced
- Capability card sekarang lebih readable:
  - icon tidak lagi putih/invisible
  - title pakai dark text
  - description pakai secondary text
  - card punya warm gradient halus

CSS variable light palette terakhir di `src/App.css`:

```css
--bg: #f8f4ec;
--bg-elevated: #fffdf8;
--surface: #fffaf1;
--surface-soft: #eee3d1;
--text-primary: #201a2a;
--text-secondary: #5f536d;
--text-muted: #8b8097;
--border: rgba(82, 62, 108, 0.12);
--accent: #68419a;
--accent-soft: rgba(104, 65, 154, 0.12);
--accent-ink: #432365;
```

## Verifikasi terakhir

Perintah yang terakhir dipakai untuk validasi:

```bash
npm run build
npm run lint
```

Keduanya harus pass sebelum push/deploy.

Catatan environment Linux sebelumnya:

- LSP diagnostics OpenCode tidak bisa jalan karena `biome` dan `typescript-language-server` belum terinstall.
- Build dan lint tetap bisa dipakai sebagai validasi utama.

## Workflow update ke Vercel

Setelah edit di Windows:

```bash
npm run build
npm run lint
git status
git add .
git commit -m "Update portfolio"
git push
```

Vercel akan auto-deploy setelah push ke GitHub.

## Next improvements opsional

- Ganti/isi CV asli di `public/cv-naufal-kadhafi.pdf`.
- Tambahkan screenshot project ke `public/projects/` lalu isi field `image` di `src/App.jsx`.
- Isi link GitHub/GitLab/LinkedIn/project proof yang masih kosong.
- Localize social icons ke `public/social/` agar tidak bergantung pada CDN eksternal.
- Pakai absolute URL untuk `og:image` setelah domain final sudah pasti.
