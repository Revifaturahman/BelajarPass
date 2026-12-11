# BelajarPas — Kuis Gaya Belajar

BelajarPas merupakan aplikasi kuis berbasis web yang membantu pengguna mengenali kecenderungan gaya belajar mereka melalui 8 pertanyaan sederhana.

Aplikasi ini mengidentifikasi tiga kategori gaya belajar, yaitu:

- **Visual:** Kecenderungan belajar melalui gambar, diagram, warna, dan informasi visual.
- **Auditori:** Kecenderungan belajar melalui suara, penjelasan lisan, dan diskusi.
- **Kinestetik:** Kecenderungan belajar melalui praktik langsung dan pengalaman.

Setelah menyelesaikan kuis, pengguna dapat melihat hasil gaya belajar, rincian skor, serta rekomendasi tips belajar berdasarkan hasil yang diperoleh.

## Live Demo

**Aplikasi:** https://belajar-pass-kappa.vercel.app/

**GitHub Repository:** https://github.com/Revifaturahman/BelajarPass

Aplikasi dapat diakses langsung melalui browser tanpa perlu melakukan instalasi.

## Fitur Utama

- Landing page sebagai halaman pengenalan BelajarPas.
- Kuis interaktif dengan 8 pertanyaan.
- Navigasi pertanyaan menggunakan sistem looping dalam satu halaman.
- Progress bar untuk menunjukkan perkembangan kuis.
- Penyimpanan jawaban selama proses pengerjaan kuis.
- Formulir nama lengkap dan email.
- Perhitungan skor Visual, Auditori, dan Kinestetik.
- Halaman hasil dengan informasi gaya belajar dan rekomendasi tips belajar.
- Fitur mengulangi kuis.
- Tampilan responsif untuk desktop dan mobile.

## Teknologi yang Digunakan

- React
- TypeScript
- Vite
- React Router DOM
- CSS
- Lucide React
- Git & GitHub
- Vercel

## Struktur Project

```text
src/
├── components/
│   └── Button.tsx
├── data/
│   └── Question.ts
├── img/
│   └── LearningIllustration.png
├── layouts/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Main.tsx
├── Pages/
│   ├── LandingPage.tsx
│   ├── QuestionPage.tsx
│   ├── IdentityPage.tsx
│   └── ResultPage.tsx
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Alur Penggunaan Aplikasi

1. Pengguna membuka landing page BelajarPas.
2. Pengguna mengenal informasi dan manfaat aplikasi.
3. Pengguna menekan tombol Mulai Kuis.
4. Pengguna menjawab 8 pertanyaan yang tersedia.
5. Setelah menyelesaikan kuis, pengguna diarahkan ke formulir nama dan email.
6. Pengguna mengisi identitas untuk melihat hasil.
7. Sistem menghitung skor berdasarkan pilihan jawaban.
8. Pengguna melihat hasil gaya belajar beserta rincian skor dan tips belajar.
9. Pengguna dapat mengulangi kuis.

## Proses Pengerjaan

Pengembangan BelajarPas dilakukan melalui pendekatan AI-assisted development, yaitu memanfaatkan beberapa asisten AI untuk membantu proses perencanaan, desain, dan implementasi aplikasi.

Proses pengerjaan dibagi menjadi beberapa tahapan:

### 1. Diskusi dan Analisis Kebutuhan dengan ChatGPT

Tahap pertama dimulai dengan berdiskusi bersama ChatGPT untuk memahami kebutuhan aplikasi berdasarkan instruksi tugas.

Pada tahap ini dilakukan:

- Mengidentifikasi fitur yang wajib dibuat.
- Memahami alur penggunaan aplikasi.
- Menentukan struktur halaman.
- Menentukan kebutuhan data pertanyaan.
- Mendiskusikan teknologi dan pendekatan implementasi.

Hasil diskusi digunakan sebagai dasar perencanaan sebelum masuk ke tahap desain.

### 2. Membuat Desain UI/UX Menggunakan Figma AI

Setelah kebutuhan aplikasi dipahami, proses dilanjutkan dengan membuat desain antarmuka menggunakan Figma AI.

Prompt desain disusun berdasarkan hasil diskusi sebelumnya.

Desain dibuat untuk beberapa bagian aplikasi:

- Landing Page.
- Halaman pertanyaan kuis.
- Formulir identitas pengguna.
- Halaman hasil kuis.

Pada tahap ini, Figma AI digunakan untuk menghasilkan gambaran visual aplikasi sebelum implementasi kode dilakukan.

### 3. Review dan Diskusi Desain dengan ChatGPT

Setelah desain dihasilkan, hasilnya diperiksa dan didiskusikan kembali bersama ChatGPT.

Tahap ini bertujuan untuk:

- Memastikan desain sesuai dengan kebutuhan tugas.
- Mengevaluasi susunan komponen UI.
- Menentukan interaksi pada setiap halaman.
- Menyesuaikan desain dengan struktur project React.
- Menyiapkan arahan implementasi berdasarkan desain Figma.

Setelah desain disepakati, dibuat prompt implementasi yang lebih terstruktur.

### 4. Implementasi Menggunakan Antigravity AI Agent

Prompt implementasi kemudian diberikan kepada Antigravity AI Agent untuk membantu proses pengembangan aplikasi.

Implementasi dilakukan secara bertahap, tidak sekaligus.

Urutan pengerjaan:

1. Membuat landing page.
2. Membuat halaman kuis dengan 8 pertanyaan.
3. Membuat formulir nama dan email.
4. Membuat halaman hasil dan perhitungan gaya belajar.
5. Mengintegrasikan navigasi antarhalaman.

Dalam proses ini, AI Agent digunakan untuk membantu penulisan kode berdasarkan struktur project, desain Figma, dan instruksi yang telah disiapkan.

### 5. Pengujian dan Pemeriksaan Fungsional

Setelah implementasi, dilakukan pemeriksaan secara bertahap oleh pengembang.

Pengujian meliputi:

- Navigasi menu landing page menuju section yang sesuai.
- Tombol Mulai Kuis menuju halaman kuis.
- Navigasi pertanyaan berikutnya dan sebelumnya.
- Pemilihan serta penyimpanan jawaban.
- Progress bar kuis.
- Validasi formulir nama dan email.
- Perhitungan hasil gaya belajar.
- Tampilan rincian skor.
- Fungsi mengulangi kuis.

Pemeriksaan dilakukan satu per satu untuk memastikan setiap fitur berjalan sesuai kebutuhan.

### 6. Deployment Menggunakan Vercel

Setelah implementasi dan pemeriksaan aplikasi, project diunggah ke GitHub dan dideploy menggunakan Vercel agar dapat diakses secara online.

Tahapan deployment:

1. Memastikan project sudah tersimpan di repository GitHub.
2. Menghubungkan repository GitHub dengan Vercel.
3. Mengimpor repository BelajarPas ke dalam project Vercel.
4. Menggunakan konfigurasi build untuk project Vite.
5. Menjalankan proses deployment.
6. Memeriksa hasil build dan memastikan aplikasi dapat diakses melalui URL deployment.

Konfigurasi deployment:

| Pengaturan | Nilai |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Setelah deployment berhasil, Vercel menyediakan URL publik yang dapat digunakan untuk mengakses aplikasi BelajarPas.

Repository juga dapat dihubungkan dengan fitur automatic deployment sehingga perubahan yang di-push ke branch yang terhubung dapat memicu deployment baru secara otomatis.

**Live URL:** https://belajar-pass-kappa.vercel.app/

## Pemanfaatan Artificial Intelligence

Dalam proses pengembangan, AI dimanfaatkan sebagai alat bantu pada beberapa tahapan:

| Tools | Pemanfaatan |
|---|---|
| ChatGPT | Diskusi kebutuhan, analisis tugas, review desain, penyusunan prompt, dan bantuan implementasi kode. |
| Figma AI | Membantu menghasilkan desain UI/UX berdasarkan prompt. |
| Antigravity AI | Membantu implementasi desain menjadi kode React dan TypeScript. |

Penggunaan AI dilakukan dengan pendekatan bertahap, mulai dari perencanaan, desain, implementasi, hingga pemeriksaan hasil.

Pengembang tetap melakukan pengarahan, menentukan kebutuhan fitur, mengevaluasi hasil implementasi, dan memeriksa fungsionalitas aplikasi.

## Instalasi dan Menjalankan Project

Pastikan Node.js dan npm sudah terpasang.

### 1. Clone Repository

```bash
git clone https://github.com/Revifaturahman/BelajarPass.git
```

### 2. Masuk ke Folder Project

```bash
cd BelajarPass
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi dapat diakses melalui alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://localhost:5173
```

### 5. Build Project

Untuk membuat production build:

```bash
npm run build
```

## Deployment

Project ini menggunakan Vercel sebagai platform deployment.

Untuk melakukan deployment ulang:

1. Push perubahan project ke repository GitHub.
2. Pastikan repository sudah terhubung dengan Vercel.
3. Vercel akan mendeteksi perubahan pada branch yang terhubung.
4. Vercel menjalankan instalasi dependencies dan perintah build.
5. Jika proses build berhasil, deployment baru akan dipublikasikan.

Untuk mengakses aplikasi yang sudah dideploy:

https://belajar-pass-kappa.vercel.app/

---

## Waktu Pengerjaan

Estimasi waktu pengerjaan keseluruhan: **± 1 jam**.

Proses pengerjaan dilakukan secara terstruktur dengan memanfaatkan AI untuk mempercepat diskusi kebutuhan, pembuatan desain, penyusunan kode, implementasi fitur, pengujian, dan deployment aplikasi.

Waktu tersebut mencakup proses perencanaan, desain, implementasi, integrasi, pemeriksaan fungsional, hingga deployment.

---

**BelajarPas — Kenali Gaya Belajarmu, Temukan Cara Belajar yang Tepat!**