# SISLIN Studio

**Media Pembelajaran Interaktif 2D/3D & Simulator UAS Esai untuk Mata Kuliah Sistem Linier (Teknik Komputer FILKOM UB — SA 2026).**

Dirancang sebagai aplikasi desktop Windows offline-first (Electron + React + TypeScript + Three.js + KaTeX) untuk menjembatani pemahaman matematika tingkat SMA menuju pemodelan, analisis kestabilan, respons frekuensi, Plot Bode, hingga filter analog & digital.

---

## Fitur Utama

- **10 Modul Kurikulum Terstruktur (Slide 1–12)**
  - Modul 01–08 (**Inti UAS**): Linearitas & Norma, Matriks & State-Space, Eigenvalue & Modes, Matriks Eksponensial $e^{At}$, Transformasi Laplace & $H(s)$, Kestabilan Bidang-$s$ & Routh-Hurwitz, Fourier & Plot Bode, serta Filter Analog (LPF, HPF, BPF, Notch, Butterworth).
  - Modul 09–10 (**Pengayaan Diskrit**): Sampling Nyquist & DFT/FFT, serta Transformasi Z & Filter Digital FIR/IIR.
  - Setiap modul dilengkapi **alasan rekayasa (*why learn*)**, **benang merah materi sebelumnya (awal) & selanjutnya (akhir halaman)**, **definisi variabel + bentuk awal**, **contoh soal bertahap**, dan **10 Soal Latihan Sungguhan (Uji Mandiri)** terpisah dari bank soal dengan pembahasan runtut **Diketahui – Ditanya – Dijawab** lengkap dengan rumus dasar & olah persamaan.
- **6 Laboratorium Visual Interaktif 2D & 3D**
  - **Lab 01 — Kasus Besar 3D: Suspensi Kendaraan Listrik**: simulasi quarter-car 3D (pegas, damper, lengan ayun, panah vektor gaya $\vec{F}_k, \vec{F}_b$, 3 preset kamera) tersinkronisasi waktu nyata dengan **Peta Pole Bidang-$s$ Interaktif (draggable)**, respons waktu $y(t)$, dan Plot Bode + kurva asimtotik.
  - **Lab 02 — Permukaan 3D Bidang-$s$ & Plot Bode** (lengkap dengan asimtotik analitis & klik-geser probe frekuensi $\omega$).
  - **Lab 03 — Eigenvalue, $e^{At}$ & Potret Fase 2D**.
  - **Lab 04 — Helix Fourier 3D & Konvolusi**.
  - **Lab 05 — Larik Routh-Hurwitz & Peta Pole**.
  - **Lab 06 — Permukaan 3D Bidang-$z$ & Filter Digital**.
- **Simulasi UAS Esai 60 Menit**: 3 paket soal esai terverifikasi (3 nomor per paket, 100 poin), timer hitung mundur, mode ketat & latihan, rubrik penilaian mandiri, dan riwayat skor.
- **Bank Soal Modul (44 Soal)** & **Ringkasan Rumus** (dengan salin LaTeX sekali klik dan cetak PDF).
- **Pustaka Dasar (Jembatan SMA → Kuliah)**: 6 bab jembatan matematika dasar + kamus 20 variabel Sistem Linier yang dapat dicari.
- **Tutor AI Generatif & Uji Hipotesis**: mendukung **Ollama lokal** (100% offline, default `qwen2.5:3b`), **Google Gemini API**, dan endpoint **OpenAI-compatible** (LM Studio / OpenAI / Groq).
- **Mode Gelap & Mode Cerah** + **Sidebar navigasi geser-tutup (`Ctrl+B`)** + **sub-menu sticky terkunci** saat menggulir.

---

## Akses Langsung

- **Versi Web (Vercel)**: https://sislin-studio.vercel.app
- **Versi Desktop Windows Portable (100% Offline)**: unduh **`SISLIN-Studio-Portable.exe`** langsung dari halaman [GitHub Releases](https://github.com/zufarmaulana-gif/sislin-studio/releases/latest) — tanpa instalasi Node.js maupun build manual, cukup klik ganda untuk menjalankan.

---

## Menjalankan dari Kode Sumber

### Prasyarat
- Node.js 20+ (dan npm)

### Pengembangan Lokal (Browser / Web)
```bash
npm install
npm run dev
```
Buka `http://localhost:5173`.

### Menjalankan sebagai Aplikasi Desktop (Electron)
```bash
npm run build
npm run electron:dev
```

### Mengemas Executable Windows (`SISLIN Studio.exe` & `SISLIN-Studio-Portable.exe`)
```bash
npm run dist:win
```
Hasil build tersedia di folder `release/`:
- `release/win-unpacked/SISLIN Studio.exe` (peluncuran instan)
- `release/SISLIN-Studio-Portable.exe` (1 file portabel siap dibagikan)

---

## Tumpukan Teknologi

- **Frontend**: React 19, TypeScript 5.7, Vite 6, Tailwind CSS v4, Lucide Icons
- **Visualisasi & Matematika**: Three.js (WebGL 3D), KaTeX, IBM Plex Sans & IBM Plex Mono (`@fontsource`)
- **Desktop Packaging**: Electron 45, electron-builder 26
