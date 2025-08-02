# Adhi Septian - Portfolio Website

Website portofolio modern dan profesional untuk menampilkan keahlian, proyek, dan pengalaman sebagai Software Engineer.

## 🚀 Fitur

- **Desain Modern**: Interface yang bersih, minimalis, dan profesional
- **Responsif**: Optimal di semua perangkat (desktop, tablet, mobile)
- **Performa Tinggi**: Dibangun dengan Next.js dan optimasi SEO
- **Interaktif**: Animasi smooth dan transisi yang menarik

## 📋 Struktur Website

### 1. Header/Navigasi
- Logo/nama di pojok kiri atas
- Menu navigasi: Home, About, Projects, Contact
- Tombol Resume untuk mengunduh CV
- Menu mobile yang responsif

### 2. Hero Section
- Headline yang menarik: "Software Engineer & Web Developer"
- Sub-headline yang menjelaskan spesialisasi
- Tombol CTA "Lihat Proyek Saya"
- Link ke media sosial profesional (LinkedIn, GitHub, Email)

### 3. About Section
- Perkenalan diri dan minat di bidang teknologi
- Keahlian yang dikategorikan:
  - **Languages**: JavaScript, TypeScript, Python, Java, PHP, Go
  - **Frameworks**: React, Next.js, Node.js, Express.js, Spring Boot, Laravel, Vue.js
  - **Databases**: MySQL, PostgreSQL, MongoDB, Redis, SQLite
  - **Tools**: Git, Docker, AWS, Vercel, Netlify, VS Code, Postman, Figma

### 4. Projects Section
- Galeri proyek unggulan dan proyek lainnya
- Setiap proyek menampilkan:
  - Nama dan deskripsi proyek
  - Teknologi yang digunakan
  - Link ke Live Demo dan Source Code
  - Visual placeholder yang menarik

### 5. Contact Section
- Formulir kontak dengan validasi
- Informasi kontak langsung
- Link ke media sosial
- Status feedback untuk pengiriman pesan

## 🛠️ Teknologi yang Digunakan

- **Frontend**: Next.js 15.4.5 dengan TypeScript
- **Styling**: Tailwind CSS
- **Font**: Geist Sans & Geist Mono
- **Development**: Turbopack untuk development yang cepat
- **Deployment**: Siap deploy ke Vercel atau Netlify

## 🚀 Cara Menjalankan

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Jalankan development server**
   ```bash
   npm run dev
   ```

3. **Buka browser**
   Kunjungi [http://localhost:3000](http://localhost:3000)

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
└── components/
    ├── Header.tsx           # Navigation header
    ├── HeroSection.tsx      # Hero/landing section
    ├── AboutSection.tsx     # About me section
    ├── ProjectsSection.tsx  # Projects showcase
    ├── ContactSection.tsx   # Contact form
    └── Footer.tsx           # Footer component
```

## 🎨 Desain & UX

- **Palet Warna**: Biru sebagai warna utama dengan aksen yang konsisten
- **Tipografi**: Font Geist yang modern dan mudah dibaca
- **Layout**: Grid system yang responsif
- **Animasi**: Hover effects dan smooth transitions

## 🔧 Kustomisasi

### Mengubah Informasi Personal
1. Edit komponen `HeroSection.tsx` untuk headline dan deskripsi
2. Update `AboutSection.tsx` untuk bio dan skills
3. Modifikasi `ContactSection.tsx` untuk informasi kontak

### Menambah/Mengubah Proyek
1. Edit array `projects` di `ProjectsSection.tsx`
2. Tambahkan informasi proyek baru dengan format yang sama
3. Update link demo dan source code

## 🚀 Deployment

### Vercel (Recommended)
1. Push code ke GitHub
2. Connect repository di Vercel
3. Deploy otomatis

### Netlify
1. Build project: `npm run build`
2. Upload folder `out` ke Netlify

---

**Dibuat dengan ❤️ menggunakan Next.js & Tailwind CSS**
