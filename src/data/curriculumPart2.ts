import { CurriculumModule } from './types';

export const CURRICULUM_PART_2: CurriculumModule[] = [
  {
    id: 'mod-6-stability-routh',
    number: 6,
    title: 'Kestabilan Bidang-s & Kriteria Routh-Hurwitz',
    shortTitle: 'Kestabilan & Routh',
    slides: 'Slide 7',
    track: 'core-uas',
    examWeight: 'Wajib Keluar — Esai No. 2 (15–20%)',
    summary:
      'Menentukan kestabilan sistem (Asimtotik Stabil, Stabil Marjinal, Tidak Stabil) dari letak pole di bidang-s, memahami bahaya pole berulang di sumbu imajiner, serta menyusun Tabel Routh-Hurwitz lengkap termasuk kasus khusus baris nol dan penentuan rentang parameter K.',
    intuition:
      'Setiap pole $s = \\sigma + j\\omega$ menghasilkan suku waktu $e^{(\\sigma+j\\omega)t} = e^{\\sigma t}(\\cos\\omega t + j\\sin\\omega t)$. Bagian real $\\sigma$ adalah "saklar stabilitas": di kiri ($\u03c3 < 0$, LHP) amplop meluruh ke nol (stabil); di kanan ($\\sigma > 0$, RHP) amplop meledak ke $\\infty$ (tidak stabil). Jika polinomial penyebut berorde tinggi ($s^3, s^4, \\dots$) dan sulit difaktorkan, **Tabel Routh-Hurwitz** langsung menghitung berapa banyak pole yang bocor ke RHP hanya dari koefisien polinomialnya!',
    physicalAnalogy:
      'Bayangkan bola di dalam mangkuk (**Stabil Asimtotik** — selalu kembali ke dasar), bola di atas meja datar (**Stabil Marjinal** — tidak jatuh, tapi tidak kembali ke posisi awal), dan bola di puncak bukit (**Tidak Stabil** — dorongan sekecil apa pun membuatnya menggelinding tak terkendali).',
    keyConcepts: [
      {
        heading: 'Peta Kestabilan Bidang Kompleks-s (Slide 7 Hal. 6–11)',
        bullets: [
          '**Stabil Asimtotik**: **Seluruh** pole berada di Left-Half Plane (LHP, $\\sigma < 0$).',
          '**Stabil Marjinal**: Tidak ada pole di RHP, dan terdapat pole **sederhana (tunggal/tidak berulang)** tepat pada sumbu imajiner ($\\sigma = 0$). Contoh: $1/s \\to 1$ (konstan), $\\frac{\\omega}{s^2+\\omega^2} \\to \\sin(\\omega t)$ (osilasi tetap).',
          '**Tidak Stabil**: Minimal satu pole di Right-Half Plane (RHP, $\\sigma > 0$), **ATAU** terdapat **pole berulang** pada sumbu imajiner! Contoh: $\\frac{1}{s^2} \\to t\\,u(t)$ (fungsi ramp tumbuh menuju $\\infty$).',
        ],
      },
      {
        heading: 'Kriteria Kestabilan Routh-Hurwitz (Slide 7 Hal. 12–18)',
        bullets: [
          '**Syarat Perlu (Belum Cukup)**: Semua koefisien $a_n, a_{n-1}, \\dots, a_0$ harus ada (tidak nol) dan bertanda **positif** (sama tanda). Jika ada yang nol atau negatif, sistem pasti tidak stabil asimtotik.',
          '**Syarat Cukup**: Susun Larik Routh $(n+1)$ baris. Sistem stabil asimtotik $\\iff$ **seluruh elemen kolom pertama bertanda positif** (0 perubahan tanda).',
          '**Jumlah Pole RHP** = jumlah **perubahan tanda** pada kolom pertama larik Routh.',
          '**Kasus Khusus Baris Nol**: Jika seluruh baris bernilai $0$, bentuk **polinomial pembantu** $A(s)$ dari baris genap tepat di atasnya! Akar-akar $A(s)=0$ memberi lokasi pole simetris (khususnya pole pada sumbu imajiner $\\pm j\\omega$). Untuk meneruskan tabel, ganti baris nol dengan koefisien turunan $\\frac{dA(s)}{ds}$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Rumus Elemen Baris Larik Routh',
        tex: 'b_1 = \\frac{a_{n-1}a_{n-2} - a_n a_{n-3}}{a_{n-1}}, \\qquad b_2 = \\frac{a_{n-1}a_{n-4} - a_n a_{n-5}}{a_{n-1}}',
        note: 'Ingat pola silang: (kiri-bawah × kanan-atas − kiri-atas × kanan-bawah) / kiri-bawah.',
      },
      {
        label: 'Syarat Cepat Stabil Polinomial Orde-3',
        tex: 'a_3 s^3 + a_2 s^2 + a_1 s + a_0 = 0 \\text{ stabil} \\iff a_i > 0 \\text{ dan } a_2 a_1 > a_3 a_0',
        note: 'Super cepat untuk mengecek soal batas parameter K!',
      },
      {
        label: 'Polinomial Pembantu (Kasus Baris Nol)',
        tex: 'A(s) = 0 \\implies \\text{lokasi pole simetris } (\\pm j\\omega), \\quad \\text{baris pengganti} = \\frac{dA(s)}{ds}',
        note: 'Muncul saat b₁ = 0 dan seluruh baris tersebut nol.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-6-1',
        title: 'Kasus Khusus Routh-Hurwitz: Baris Nol pada D(s) = s³ + 2s² + 4s + 8',
        source: 'Slide 7 (Hal. 16–18) & Modul Soal 33',
        difficulty: 'Klasik UAS',
        problem:
          'Analisis kestabilan persamaan karakteristik $D(s) = s^3 + 2s^2 + 4s + 8 = 0$ menggunakan Kriteria Routh-Hurwitz dan tentukan posisi pole-nya!',
        steps: [
          {
            title: 'Langkah 1: Cek Syarat Perlu',
            explanation: 'Seluruh koefisien $[1, 2, 4, 8]$ positif dan lengkap — syarat perlu terpenuhi, namun belum cukup.',
            tex: 'a_3 = 1 > 0,\\; a_2 = 2 > 0,\\; a_1 = 4 > 0,\\; a_0 = 8 > 0',
          },
          {
            title: 'Langkah 2: Susun Baris s³, s², dan hitung baris s¹',
            explanation: 'Hitung $b_1$ dengan pola silang Routh.',
            tex: '\\begin{array}{c|cc} s^3 & 1 & 4 \\\\ s^2 & 2 & 8 \\\\ s^1 & b_1 & 0 \\end{array}, \\qquad b_1 = \\frac{(2)(4) - (1)(8)}{2} = \\frac{8 - 8}{2} = 0',
          },
          {
            title: 'Langkah 3: Tangani Kasus Khusus Baris Nol dengan Polinomial Pembantu A(s)',
            explanation: 'Ambil polinomial pembantu dari baris genap tepat di atasnya ($s^2$), turunkan untuk mengisi baris $s^1$, dan cari akarnya!',
            tex: 'A(s) = 2s^2 + 8 = 0 \\implies s^2 = -4 \\implies s = \\pm j2 \\\\ \\frac{dA(s)}{ds} = 4s \\implies \\text{baris } s^1 \\text{ diganti } [4,\\; 0] \\implies s^0 = \\frac{4(8)-2(0)}{4} = 8',
          },
          {
            title: 'Langkah 4: Kesimpulan Kestabilan',
            explanation: 'Kolom pertama menjadi $[1, 2, 4, 8]$ (0 perubahan tanda $\\implies$ 0 pole di RHP), namun terdapat sepasang pole sederhana di sumbu imajiner $s = \\pm j2$ (pole ketiga di $s = -2$). Jadi sistem **Stabil Marjinal**!',
            tex: 'D(s) = (s+2)(s^2+4) = 0 \\implies s = -2, \\; +j2, \\; -j2 \\quad (\\text{Marginally Stable})',
          },
        ],
        finalAnswerTex: '\\text{Baris } s^1 \\text{ nol} \\implies A(s)=2s^2+8 \\implies s=\\pm j2 \\text{ (Stabil Marjinal, 0 pole RHP)}',
        keyTakeaway:
          'Jika muncul baris nol di Routh, jangan berhenti di "b₁ = 0"! Tulis $A(s)$, cari akarnya, ganti dengan $dA/ds$, dan periksa apakah ada perubahan tanda di bawahnya untuk membedakan Stabil Marjinal vs Tidak Stabil.',
      },
    ],
    examTraps: [
      'Menyimpulkan sistem langsung stabil hanya karena semua koefisien polinomial positif (lupa bahwa itu baru *syarat perlu*, belum cukup!).',
      'Salah arah perkalian determinan Routh: yang benar adalah $(a_{n-1}a_{n-2} - a_n a_{n-3}) / a_{n-1}$, BUKAN $(a_n a_{n-3} - a_{n-1}a_{n-2})$!',
      'Menganggap pole ganda di sumbu imajiner (misal $1/s^2$ atau $(s^2+4)^2$) sebagai Stabil Marjinal — padahal **Tidak Stabil** karena memunculkan suku $t$ atau $t\\cos(2t)$!',
    ],
    recommendedLab: 'routh',
    recommendedLabLabel: 'Buka Lab Solver Routh-Hurwitz & Parameter K',
  },
  {
    id: 'mod-7-fourier-bode',
    number: 7,
    title: 'Konvolusi, Deret & Transformasi Fourier, Respons Frekuensi & Plot Bode',
    shortTitle: 'Fourier & Bode Plot',
    slides: 'Slide 8 & Slide 10 (Bagian Fourier)',
    track: 'core-uas',
    examWeight: 'Sangat Tinggi — Esai No. 3 (25–30%)',
    summary:
      'Menguasai Jembatan Fourier (konvolusi waktu ↔ perkalian frekuensi), Deret Fourier sinyal periodik (a₀, aₙ, bₙ), CTFT pulsa persegi (sinc & makna lobus negatif), perhitungan polar respons frekuensi H(jω), keluaran tunak sinusoida, serta menggambar & membaca Plot Bode (dB, sudut fase, frekuensi cutoff −3 dB, dan bandwidth).',
    intuition:
      'Di domain waktu, menghitung respons sistem LTI butuh **integral konvolusi** $y(t)=x(t)*h(t)$ yang rumit. **Transformasi Fourier** memecah sinyal menjadi bahan baku gelombang sinus murni sehingga konvolusi berubah menjadi **perkalian biasa** $Y(j\\omega) = X(j\\omega)H(j\\omega)$! Uniknya, sistem LTI stabil tidak pernah mengubah frekuensi sinus — ia hanya mengubah amplitudo sebesar $|H(j\\omega)|$ dan menggeser fasa sebesar $\\angle H(j\\omega)$. **Plot Bode** memetakan gain (dB) & fasa ($^\\circ$) ini di seluruh frekuensi dengan sumbu $\\log_{10}(\\omega)$.',
    physicalAnalogy:
      'Transformasi Fourier bekerja persis seperti **prisma kaca** yang memecah cahaya putih menjadi pelangi warna (frekuensi). **Respons Frekuensi $H(j\\omega)$** adalah kacamata berwarna (filter) yang menguatkan atau meredupkan warna tertentu, dan **Plot Bode** adalah lembar spesifikasi lengkap seberapa kuat setiap warna diteruskan atau ditunda.',
    keyConcepts: [
      {
        heading: 'Kausalitas, Konvolusi & Jembatan Fourier (Slide 8 Hal. 2–5)',
        bullets: [
          '**Kausalitas LTI**: Sistem kausal $\\iff h(t) = 0$ untuk semua $t < 0$ (output tidak mendahului input).',
          '**Jembatan Fourier (Convolution Theorem)**: $y(t) = x(t) * h(t) \\xleftrightarrow{\\mathcal{F}} Y(j\\omega) = X(j\\omega)\\cdot H(j\\omega)$.',
          '**Respons Frekuensi**: $H(j\\omega) = \\mathcal{F}\\{h(t)\\} = \\left.H(s)\\right|_{s=j\\omega}$.',
        ],
      },
      {
        heading: 'Deret Fourier (Periodik) → CTFT (Aperiodik, T → ∞) (Slide 10 Hal. 3–18)',
        bullets: [
          'Sinyal periodik $f(t) = a_0 + \\sum_{n=1}^\\infty [a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)]$ dengan $\\omega_0 = 2\\pi/T$.',
          'Gelombang kotak unipolar ($1$ pada $0<t<T/2$, $0$ pada $-T/2<t<0$): $a_0 = \\frac{1}{2}$, semua $a_n = 0$, dan $b_n = \\frac{2}{n\\pi}$ hanya untuk **$n$ ganjil** ($1, 3, 5, \\dots$).',
          'Saat $T \\to \\infty$, jarak antar garis harmonik $\\Delta\\omega = 2\\pi/T \\to 0$ sehingga spektrum garis menyatu menjadi **CTFT kontinu** $F(\\omega) = \\int_{-\\infty}^\\infty f(t)e^{-j\\omega t}dt$.',
          'Pulsa kotak $|t|<1 \\implies F(\\omega) = \\frac{2\\sin\\omega}{\\omega}$ (fungsi **sinc**). **Lobus negatif** pada raw FT bukan energi negatif, melainkan **pergeseran fasa $180^\\circ$ (inversi fasa)** karena $-A = A\\angle 180^\\circ$!',
        ],
      },
      {
        heading: 'Respons Sinusoida Steady-State & Evaluasi Polar H(jω) (Slide 8 Hal. 7–15)',
        bullets: [
          'Input $x(t) = A\\cos(\\omega t) \\implies$ Steady-State Output: $y_{ss}(t) = A|H(j\\omega)|\\cos(\\omega t + \\angle H(j\\omega))$.',
          'Jika $\\angle H(j\\omega) < 0$: output **tertinggal (lag)** / mengalami **tunda waktu** $t_d = |\\theta|/\\omega$.',
          '**Strategi Polar**: Ubah setiap faktor pembilang & penyebut ke $r\\angle\\theta$ ($r=\\sqrt{a^2+b^2},\\; \\theta=\\arctan(b/a)$), lalu bagi magnitudo dan kurangkan sudut!',
        ],
      },
      {
        heading: 'Aturan Emas Plot Bode (Slide 8 Hal. 16–22)',
        bullets: [
          'Sumbu horizontal: **skala logaritmik** $\\log_{10}(\\omega)$ (1 dekade = kelipatan $10\\times$).',
          'Magnitudo dB: $|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$ (perkalian fungsi alih menjadi penjumlahan grafik dB!).',
          '**Pole sederhana** di $s = -p$: setelah $\\omega = p$, kemiringan turun **$-20\\text{ dB/dekade}$**, fasa bergeser dari **$0^\\circ \\to -90^\\circ$** ($-45^\\circ$ di $\\omega = p$).',
          '**Zero sederhana** di $s = -z$: setelah $\\omega = z$, kemiringan naik **$+20\\text{ dB/dekade}$**, fasa bergeser dari **$0^\\circ \\to +90^\\circ$** ($+45^\\circ$ di $\\omega = z$).',
          '**Frekuensi Cutoff ($\\omega_c$)** & **Bandwidth**: titik saat $|H|$ turun menjadi $\\frac{1}{\\sqrt{2}} \\approx 0.707$ dari puncak ($20\\log_{10}(1/\\sqrt{2}) \\approx -3.01\\text{ dB}$).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Koefisien Deret Fourier (Ortogonalitas)',
        tex: 'a_0 = \\frac{1}{T}\\int_T f(t)\\,dt, \\quad a_n = \\frac{2}{T}\\int_T f(t)\\cos(n\\omega_0 t)\\,dt, \\quad b_n = \\frac{2}{T}\\int_T f(t)\\sin(n\\omega_0 t)\\,dt',
        note: 'Gelombang kotak unipolar: a₀ = 1/2, aₙ = 0, bₙ = 2/(nπ) (n ganjil).',
      },
      {
        label: 'Magnitudo & Fase Polar H(jω)',
        tex: '|H(j\\omega)| = \\frac{|N(j\\omega)|}{|D_1(j\\omega)|\\cdot |D_2(j\\omega)|^k}, \\qquad \\angle H(j\\omega) = \\angle N - (\\angle D_1 + k\\angle D_2)',
        note: 'Ingat: |jω| = ω, ∠(jω) = +90°, ∠(bilangan real positif) = 0°.',
      },
      {
        label: 'Skala Desibel & Titik Cutoff −3 dB',
        tex: '|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|, \\qquad 20\\log_{10}\\!\\left(\\frac{1}{\\sqrt{2}}\\right) \\approx -3.01\\text{ dB}',
        note: 'Bandwidth = rentang frekuensi di dalam batas atenuasi −3 dB.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-7-1',
        title: 'Evaluasi Polar H(jω) Orde Tinggi pada ω = 1 rad/s (Klasik UAS!)',
        source: 'Slide 8 (Hal. 8–11), Modul 1 Soal 5–6 & Modul 2 Soal 2 & 39',
        difficulty: 'Klasik UAS',
        problem:
          'Diketahui $H(s) = \\frac{10(s^2 + 100)}{s(s + 10)^2}$. Hitung magnitudo $|H(j1)|$ dan sudut fase $\\angle H(j1)$ pada $\\omega = 1\\text{ rad/s}$, lalu tentukan keluaran tunak untuk masukan $x(t) = 2\\cos(t)$.',
        steps: [
          {
            title: 'Langkah 1: Substitusi s = jω lalu ω = 1',
            explanation: 'Ingat $(j\\omega)^2 = -\\omega^2$, sehingga $s^2 + 100 = 100 - \\omega^2$.',
            tex: 'H(j\\omega) = \\frac{10(100 - \\omega^2)}{j\\omega(10 + j\\omega)^2} \\implies H(j1) = \\frac{10(100 - 1)}{j1(10 + j1)^2} = \\frac{990}{j1 \\cdot (10 + j1)^2}',
          },
          {
            title: 'Langkah 2: Ubah setiap suku ke bentuk polar r∠θ',
            explanation: 'Pisahkan pembilang $N$, penyebut $D_1$, dan penyebut $D_2$.',
            tex: 'N = 990 \\implies r_N = 990,\\; \\theta_N = 0^\\circ \\\\ D_1 = j1 \\implies r_1 = 1,\\; \\theta_1 = +90^\\circ \\\\ D_2 = 10 + j1 \\implies r_2 = \\sqrt{10^2 + 1^2} = \\sqrt{101} \\approx 10.05,\\; \\theta_2 = \\arctan(0.1) \\approx 5.71^\\circ',
          },
          {
            title: 'Langkah 3: Hitung Magnitudo & Fasa Total',
            explanation: 'Kuadrat pada $D_2^2$ mengkuadratkan magnitudo ($r_2^2 = 101$) dan mengalikan sudut dengan 2.',
            tex: '|H(j1)| = \\frac{990}{1 \\cdot (\\sqrt{101})^2} = \\frac{990}{101} \\approx 9.80 \\\\ \\angle H(j1) = 0^\\circ - (90^\\circ + 2 \\cdot 5.71^\\circ) = -101.42^\\circ',
          },
          {
            title: 'Langkah 4: Tulis Keluaran Steady-State Sinusoida',
            explanation: 'Amplitudo masukan $A=2$ dikalikan $9.80$, fasa digeser $-101.42^\\circ$ (lag).',
            tex: 'y_{ss}(t) = 2(9.80)\\cos(t - 101.42^\\circ) = 19.60\\cos(t - 101.42^\\circ)',
          },
        ],
        finalAnswerTex: '|H(j1)| \\approx 9.80, \\quad \\angle H(j1) \\approx -101.42^\\circ, \\quad y_{ss}(t) = 19.60\\cos(t - 101.42^\\circ)',
        keyTakeaway:
          'Soal ini muncul di Slide 8, Modul 1, sekaligus Modul 2! Menguasai konversi polar per-faktor menghindarkan Anda dari perkalian sekawan yang panjang dan rawan salah.',
      },
      {
        id: 'cs-7-2',
        title: 'Desain LPF dengan Frekuensi Cutoff Spesifik fc = 159.15 Hz',
        source: 'Slide 8 (Hal. 19–20) & Modul 2 Soal 19',
        difficulty: 'Klasik UAS',
        problem:
          'Rancang fungsi alih LPF orde-1 dengan frekuensi cutoff $f_c = 159.15\\text{ Hz}$, lalu buktikan bahwa gain pada frekuensi cutoff tepat bernilai $-3.01\\text{ dB}$.',
        steps: [
          {
            title: 'Langkah 1: Konversi Hz ke rad/s',
            explanation: 'Gunakan $\\omega_c = 2\\pi f_c$.',
            tex: '\\omega_c = 2\\pi (159.15) \\approx 1000\\text{ rad/s}',
          },
          {
            title: 'Langkah 2: Tulis H(s) dan H(jω)',
            explanation: 'Untuk LPF orde-1 unity-gain DC, letakkan pole di $s = -\\omega_c = -1000$.',
            tex: 'H(s) = \\frac{1000}{s + 1000} \\implies H(j\\omega) = \\frac{1000}{1000 + j\\omega}',
          },
          {
            title: 'Langkah 3: Evaluasi di ω = 1000 rad/s dan ubah ke dB',
            explanation: 'Bagian real dan imajiner penyebut sama besar, menghasilkan faktor $1/\\sqrt{2}$.',
            tex: '|H(j1000)| = \\frac{1000}{\\sqrt{1000^2 + 1000^2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707 \\\\ \\text{Gain}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{1}{\\sqrt{2}}\\right) = -10\\log_{10}(2) \\approx -3.01\\text{ dB}',
          },
        ],
        finalAnswerTex: 'H(s) = \\frac{1000}{s + 1000}, \\qquad |H(j1000)|_{\\text{dB}} \\approx -3.01\\text{ dB}, \\; \\angle H(j1000) = -45^\\circ',
        keyTakeaway:
          'Selalu perhatikan satuan di soal: $f_c$ dalam **Hz** harus dikalikan $2\\pi$ menjadi $\\omega_c$ dalam **rad/s** sebelum dimasukkan ke $H(s)$!',
      },
    ],
    examTraps: [
      'Salah memakai $10\\log_{10}|H|$ — untuk magnitudo amplitudo/fungsi alih di Plot Bode, WAJIB $20\\log_{10}|H(j\\omega)|$!',
      'Lupa mengalikan pangkat faktor (seperti $(10+j\\omega)^2$) pada perhitungan sudut fase ($2\\arctan(\\omega/10)$).',
      'Lupa bahwa $(j\\omega)^2 = -\\omega^2$ (bernilai real negatif, bukan $+\\omega^2$)!',
      'Menukar $f_c$ (Hz) langsung ke $\\omega_c$ (rad/s) tanpa faktor $2\\pi$.',
    ],
    recommendedLab: 'fourier',
    recommendedLabLabel: 'Buka Lab 3D Fourier Helix, Harmonik & Konvolusi',
  },
  {
    id: 'mod-8-analog-filters',
    number: 8,
    title: 'Perancangan Filter Analog & Analisis Bode (LPF, HPF, BPF, Notch, Butterworth)',
    shortTitle: 'Filter Analog & Bode',
    slides: 'Slide 9',
    track: 'core-uas',
    examWeight: 'Tinggi — Esai No. 3 (15–20%)',
    summary:
      'Merancang dan menganalisis 4 jenis filter analog (LPF, HPF, BPF cascade, dan Notch Filter), aturan roll-off orde-N (−20N dB/dekade), penurunan kondisi maximally flat Butterworth (Q = 1/√2 ≈ 0.707), serta geometri pole-zero Notch Filter di bidang-s.',
    intuition:
      'Filter adalah sistem LTI yang berfungsi sebagai **saringan frekuensi**. Dengan meletakkan **Pole** dan **Zero** di tempat yang strategis pada bidang-$s$, kita memahat permukaan 3D $|H(s)|$ sehingga irisan sepanjang sumbu $j\\omega$ (Plot Bode!) membentuk bentuk yang kita inginkan: meloloskan frekuensi rendah (LPF), tinggi (HPF), pita tengah (BPF), atau menukik tajam ke nol untuk membuang gangguan 50/60 Hz (Notch)!',
    physicalAnalogy:
      'Bayangkan tenda sirkus yang dipasang di atas bidang-$s$: setiap **Pole** adalah tiang tenda yang mendorong kain ke atas, sedangkan setiap **Zero** adalah pasak yang memaku kain menyentuh tanah ($0$). Pada **Notch Filter**, kita memaku pasak (zero) tepat di jalan raya $j\\omega_n$ agar gain tepat nol, lalu menaruh tiang (pole) sangat dekat di sebelah kirinya agar kain tenda langsung naik kembali ke ketinggian $1$ tepat di samping $\\omega_n$!',
    keyConcepts: [
      {
        heading: 'Orde Filter N & Laju Roll-Off Asimtotik (Slide 9 Hal. 8–18)',
        bullets: [
          'Orde $N$ = jumlah pole pada $H(s)$. Laju roll-off maksimum di stopband: **$-20N\\text{ dB/dekade}$** (setara $-6N\\text{ dB/oktaf}$).',
          '**LPF Orde-1**: $H(s) = \\frac{\\omega_c}{s+\\omega_c}$ → untuk $\\omega \\gg \\omega_c$, $|H| \\propto 1/\\omega$ ($-20\\text{ dB/dec}$).',
          '**LPF Orde-2**: $H(s) = \\frac{\\omega_o^2}{s^2 + (\\omega_o/Q)s + \\omega_o^2}$ → untuk $\\omega \\gg \\omega_o$, $|H| \\propto 1/\\omega^2$ ($-40\\text{ dB/dec}$).',
          '**HPF Orde-1**: $H(s) = \\frac{s}{s+\\omega_c}$ → stopband ($\\omega \\ll \\omega_c$): $|H| \\propto \\omega$ (**$+20\\text{ dB/dec}$**).',
          '**HPF Orde-2**: $H(s) = \\frac{s^2}{s^2 + (\\omega_c/Q)s + \\omega_c^2}$ → stopband ($\\omega \\ll \\omega_c$): $|H| \\propto \\omega^2$ (**$+40\\text{ dB/dec}$**).',
        ],
      },
      {
        heading: 'Filter Butterworth Maximally Flat (Q = 1/√2 ≈ 0.707)',
        bullets: [
          'Untuk LPF orde-2, $|H(j\\omega)|^2 = \\frac{\\omega_o^4}{\\omega_o^4 + \\omega_o^2\\omega^2(1/Q^2 - 2) + \\omega^4}$.',
          'Agar passband sedatar mungkin (*maximally flat*, tanpa punuk resonansi/ripple), koefisien suku $\\omega^2$ harus nol: $\\frac{1}{Q^2} - 2 = 0 \\implies Q = \\frac{1}{\\sqrt{2}} \\approx 0.707$ (setara $\\zeta = 1/\\sqrt{2}$, $\\frac{\\omega_o}{Q} = \\sqrt{2}\\omega_o$).',
          'Jika $Q > 0.707$ muncul puncak resonansi; jika $Q < 0.707$ kurva melandai terlalu dini.',
        ],
      },
      {
        heading: 'Band-Pass Filter (Cascade) & Analog Notch Filter (Slide 9 Hal. 19–23)',
        bullets: [
          '**BPF Cascade**: Sambung seri (kalikan fungsi alih) HPF ($\\omega_1$) dan LPF ($\\omega_2$) dengan $\\omega_1 < \\omega_2$: $H_{\\text{BPF}}(s) = \\frac{s}{s+\\omega_1}\\cdot\\frac{\\omega_2}{s+\\omega_2}$.',
          '**Notch Filter**: $H(s) = \\frac{s^2 + \\omega_n^2}{s^2 + (\\omega_n/Q)s + \\omega_n^2}$.',
          'Zero di $s = \\pm j\\omega_n$ (tepat pada sumbu imajiner $\\implies |H(j\\omega_n)| = 0$, atenuasi tak hingga).',
          'Pole kompleks konjugat di LHP: $p_{1,2} = -\\frac{\\omega_n}{2Q} \\pm j\\omega_n\\sqrt{1 - \\frac{1}{4Q^2}}$. Semakin tinggi $Q$, pole semakin dekat ke sumbu $j\\omega$ dan semakin dekat ke zero $\\implies$ cekungan notch semakin sempit & tajam, sementara gain DC ($\\omega\\to 0$) dan frekuensi tinggi ($\\omega\\to\\infty$) tetap $1$ ($0\\text{ dB}$)!',
        ],
      },
    ],
    formulas: [
      {
        label: 'LPF Orde-2 Butterworth (Maximally Flat)',
        tex: 'H(s) = \\frac{\\omega_c^2}{s^2 + \\sqrt{2}\\,\\omega_c s + \\omega_c^2}, \\qquad Q = \\frac{1}{\\sqrt{2}} \\approx 0.707',
        note: 'Roll-off −40 dB/dekade, 0 dB di DC, −3.01 dB tepat di ω = ωc.',
      },
      {
        label: 'Band-Pass Filter (Kaskade HPF · LPF)',
        tex: 'H_{\\text{BPF}}(s) = H_{\\text{HPF}}(s) \\cdot H_{\\text{LPF}}(s) = \\left(\\frac{s}{s + \\omega_1}\\right)\\left(\\frac{\\omega_2}{s + \\omega_2}\\right), \\quad (\\omega_1 < \\omega_2)',
        note: 'Meloloskan pita ω₁ < ω < ω₂.',
      },
      {
        label: 'Analog Notch Filter (BSF) Orde-2',
        tex: 'H_{\\text{Notch}}(s) = \\frac{s^2 + \\omega_n^2}{s^2 + \\frac{\\omega_n}{Q}s + \\omega_n^2}, \\quad z = \\pm j\\omega_n, \\quad p = -\\frac{\\omega_n}{2Q} \\pm j\\omega_d',
        note: '|H(j0)| = 1, |H(jωₙ)| = 0, |H(j∞)| = 1.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-8-1',
        title: 'Analisis Lengkap Notch Filter 60 Hz & Efek Faktor Kualitas Q',
        source: 'Slide 9 (Hal. 20–23) & Modul Soal 24, 26',
        difficulty: 'Klasik UAS',
        problem:
          'Sebuah Notch Filter dirancang untuk membuang derau listrik pada $\\omega_n = 100\\text{ rad/s}$ dengan $Q = 10$. (a) Tulis $H(s)$; (b) Tentukan lokasi zero dan pole di bidang-$s$; (c) Hitung $|H(j0)|,\\; |H(j100)|,$ dan $\\lim_{\\omega\\to\\infty}|H(j\\omega)|$.',
        steps: [
          {
            title: 'Langkah 1: Susun Fungsi Alih H(s)',
            explanation: 'Substitusikan $\\omega_n = 100$ dan $\\omega_n/Q = 100/10 = 10$.',
            tex: 'H(s) = \\frac{s^2 + 100^2}{s^2 + 10s + 100^2} = \\frac{s^2 + 10000}{s^2 + 10s + 10000}',
          },
          {
            title: 'Langkah 2: Tentukan Lokasi Zero dan Pole',
            explanation: 'Zero dari pembilang $s^2 + 10000 = 0$; Pole dari rumus kuadrat penyebut.',
            tex: '\\text{Zero: } s = \\pm j100 \\text{ (tepat di sumbu } j\\omega\\text{)} \\\\ \\text{Pole: } s = \\frac{-10 \\pm \\sqrt{10^2 - 40000}}{2} = -5 \\pm j\\sqrt{9975} \\approx -5 \\pm j99.87',
          },
          {
            title: 'Langkah 3: Cek Gain Asimtotik & Titik Notch',
            explanation: 'Perhatikan pole di $-5 \\pm j99.87$ berada di LHP (stabil!) dan sangat dekat dengan zero $\\pm j100$.',
            tex: '|H(j0)| = \\frac{10000}{10000} = 1\\;(0\\text{ dB}); \\quad |H(j100)| = \\frac{-100^2+100^2}{\\dots} = 0\\;(-\\infty\\text{ dB}); \\quad |H(j\\infty)| = \\left|\\frac{-\\omega^2}{-\\omega^2}\\right| = 1',
          },
        ],
        finalAnswerTex: 'z = \\pm j100, \\quad p \\approx -5 \\pm j99.87 \\text{ (LHP dekat } j\\omega\\text{)}, \\quad |H(j0)|=|H(j\\infty)|=1,\\; |H(j100)|=0',
        keyTakeaway:
          'Buka Lab 3D s-Plane dan pilih preset **Notch Filter** — Anda akan melihat langsung bagaimana zero memaku permukaan ke nol tepat di $\\omega_n$ sementara dua puncak pole di kirinya mengangkat kembali permukaan agar lebar takik tetap sempit!',
      },
    ],
    examTraps: [
      'Menulis tanda kemiringan stopband HPF sebagai $-20\\text{ dB/dec}$ — salah! Stopband HPF berada di frekuensi rendah ($\u03c9 \\ll \\omega_c$) sehingga kemiringannya **NAIK $+20N\\text{ dB/dekade}$** menuju passband $0\\text{ dB}$!',
      'Salah syarat BPF cascade: wajib $\\omega_1$ (HPF) $< \\omega_2$ (LPF); jika terbalik, daerah lolos tidak beririsan!',
      'Tertukar lokasi pole & zero pada Notch Filter: **Zero** yang tepat di sumbu $j\\omega$ ($\\pm j\\omega_n$), sedangkan **Pole** wajib di LHP ($\\sigma = -\\frac{\\omega_n}{2Q} < 0$) agar sistem tetap stabil!',
    ],
    recommendedLab: 'laplace3d',
    recommendedLabLabel: 'Buka Lab 3D s-Plane & Bode Filter Analog',
  },
  {
    id: 'mod-9-sampling-dft-fft',
    number: 9,
    title: 'Pengayaan: Sampling Nyquist, Anti-Aliasing, DFT & FFT (Butterfly / Bit-Reversal)',
    shortTitle: 'Nyquist, DFT & FFT',
    slides: 'Slide 10 (Bagian Diskrit)',
    track: 'extended',
    examWeight: 'Pengayaan / Materi Penuh Semester',
    summary:
      'Memahami konversi sinyal kontinu ke diskrit melalui Teorema Sampling Nyquist ($f_s > 2f_{\\max}$), pencegahan aliasing dengan Anti-Aliasing LPF, perhitungan DFT via matriks $F_N$ dan faktor twiddle $W_N$, serta akselerasi algoritma DIT-FFT ($O(N^2) \\to O(N\\log_2 N)$) melalui butterfly $F_2$ dan permutasi bit-reversal.',
    intuition:
      'Agar komputer bisa memproses sinyal dunia nyata, kita memotret sinyal setiap $T_s$ detik (sampling). Jika memotret terlalu lambat ($f_s \\le 2f_{\\max}$), sinyal berfrekuensi tinggi menyamar menjadi frekuensi rendah palsu (**aliasing** — seperti roda mobil yang tampak berputar mundur di film!). Setelah dicuplik menjadi $N$ titik, spektrumnya dihitung dengan **DFT** ($O(N^2)$), atau dipercepat ribuan kali dengan **FFT** ($O(N\\log_2 N)$) berkat simetri $W_N^{k+N/2} = -W_N^k$.',
    physicalAnalogy:
      'Bayangkan memotret kipas angin yang berputar cepat dengan kamera lambat: bila kecepatan jepretan tidak melebihi $2\\times$ frekuensi putaran baling-baling, di video baling-baling tampak diam atau berputar mundur (aliasing).',
    keyConcepts: [
      {
        heading: 'Teorema Nyquist & Anti-Aliasing (Slide 10 Hal. 20–22)',
        bullets: [
          'Syarat bebas aliasing: **$f_s > 2f_{\\max}$** (batas $f_s/2$ disebut frekuensi Nyquist).',
          'Pencegahan praktis: pasang **Anti-Aliasing Low-Pass Filter (LPF)** analog yang tajam **sebelum ADC** untuk membuang komponen frekuensi di atas $f_s/2$.',
        ],
      },
      {
        heading: 'DFT, Matriks F_N & Algoritma DIT-FFT (Slide 10 Hal. 23–47)',
        bullets: [
          'Rumus DFT: $X[k] = \\sum_{n=0}^{N-1} x[n] W_N^{kn}$ dengan faktor twiddle $W_N = e^{-j\\frac{2\\pi}{N}}$.',
          'Base case butterfly $2\\times 2$: $F_2 = \\begin{bmatrix}1 & 1 \\\\ 1 & -1\\end{bmatrix}$ (karena $W_2 = -1$).',
          'Untuk $N=4$: $W_4 = -j$ sehingga $W_4^0=1, W_4^1=-j, W_4^2=-1, W_4^3=+j$.',
          'Simetri FFT: $W_N^{k+N/2} = -W_N^k$ menurunkan kompleksitas dari $O(N^2)$ ke **$O(N\\log_2 N)$** (untuk $N=65536$, speedup $\\approx 4096\\times$ / $\\sim 4300\\times$).',
          '**Permutasi Bit-Reversal** (DIT-FFT): balik urutan bit biner indeks $n$. Untuk $N=8$ (3 bit): $n=3$ (`011`) $\\to$ `110` $= 6$; urutan input menjadi $[x_0, x_4, x_2, x_6, x_1, x_5, x_3, x_7]^T$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Teorema Sampling Nyquist',
        tex: 'f_s > 2 f_{\\max} \\qquad (\\text{Batas Nyquist } = f_s / 2)',
        note: 'Wajib pasang Anti-Aliasing LPF sebelum ADC.',
      },
      {
        label: 'DFT & Faktor Twiddle',
        tex: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\,W_N^{kn}, \\quad W_N = e^{-j\\frac{2\\pi}{N}}, \\quad W_N^{k+N/2} = -W_N^k',
        note: 'Faktorisasi FFT: F_N = B_N · M_inner · P_N.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-9-1',
        title: 'Hitung Manual 4-Point DFT & Verifikasi dengan DIT-FFT untuk x = [2, 1, 0, 1]ᵀ',
        source: 'Slide 10 (Hal. 24 & 31–35) & Modul 2 Soal 16',
        difficulty: 'Klasik UAS',
        problem:
          'Hitung spektrum $X[k]$ untuk $x[n] = \\{2, 1, 0, 1\\}$ ($N=4$) menggunakan tahapan matriks DIT-FFT ($P_4$, $F_2$, dan $B_4$).',
        steps: [
          {
            title: 'Stage 1: Permutasi Genap/Ganjil (y₁ = P₄ x)',
            explanation: 'Urutkan elemen indeks genap $(x_0, x_2)$ diikuti indeks ganjil $(x_1, x_3)$.',
            tex: 'y_1 = [x_0, x_2, x_1, x_3]^T = [2, 0, 1, 1]^T',
          },
          {
            title: 'Stage 2: Dua DFT Paralel F₂ (y₂ = diag(F₂, F₂) y₁)',
            explanation: 'Terapkan $F_2 = \\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}$ pada $[2,0]^T$ dan $[1,1]^T$.',
            tex: 'X_{\\text{even}} = \\begin{bmatrix}2+0\\\\2-0\\end{bmatrix} = \\begin{bmatrix}2\\\\2\\end{bmatrix}, \\quad X_{\\text{odd}} = \\begin{bmatrix}1+1\\\\1-1\\end{bmatrix} = \\begin{bmatrix}2\\\\0\\end{bmatrix} \\implies y_2 = [2, 2, 2, 0]^T',
          },
          {
            title: 'Stage 3: Butterfly Akhir B₄ dengan D₂ = diag(1, −j)',
            explanation: 'Gabungkan $X_{\\text{even}} \\pm D_2 X_{\\text{odd}}$.',
            tex: 'X[0]=2+1(2)=4,\\; X[1]=2+(-j)(0)=2,\\; X[2]=2-1(2)=0,\\; X[3]=2-(-j)(0)=2',
          },
        ],
        finalAnswerTex: 'X = [4,\\; 2,\\; 0,\\; 2]^T',
        keyTakeaway:
          'Verifikasi langsung $X[1] = 2(1) + 1(-j) + 0(-1) + 1(j) = 2$ — identik persis dengan hasil FFT!',
      },
    ],
    examTraps: [
      'Menulis syarat Nyquist sebagai $f_s \\ge f_{\\max}$ — salah! Harus **strictly greater than $2 f_{\\max}$** ($f_s > 2f_{\\max}$).',
      'Memasang filter anti-aliasing setelah ADC — terlambat! Aliasing yang sudah terjadi saat pencuplikan tidak bisa dihapus oleh filter digital.',
    ],
    recommendedLab: 'fourier',
    recommendedLabLabel: 'Buka Lab Fourier & Spektrum',
  },
  {
    id: 'mod-10-ztransform-digital-filters',
    number: 10,
    title: 'Pengayaan: Transformasi Z, Lingkaran Satuan & Filter Digital (FIR/IIR/Bilinear/DF-II)',
    shortTitle: 'Transformasi Z & FIR/IIR',
    slides: 'Slide 11 & Slide 12',
    track: 'extended',
    examWeight: 'Pengayaan / Materi Penuh Semester',
    summary:
      'Memahami Transformasi Z sebagai versi diskrit Laplace ($z = e^{sT}$), ROC, DTFT pada lingkaran satuan ($z=e^{j\\omega}$), stabilitas diskrit ($|z|<1$), inversi PFE & Long Division, serta perancangan & implementasi filter digital FIR vs IIR, Transformasi Bilinear, penempatan Pole-Zero, dan struktur Direct Form I vs II.',
    intuition:
      'Transformasi Z adalah jembatan antara dunia kontinu (bidang-$s$) dan dunia komputer diskrit (bidang-$z$) melalui pemetaan $z = e^{sT}$. Seluruh belahan kiri stabil LHP ($\\sigma < 0$) terlipat rapi ke **bagian dalam lingkaran satuan ($|z| < 1$)**, sementara sumbu frekuensi $j\\omega$ membungkus keliling lingkaran satuan $|z|=1$ (DTFT)!',
    physicalAnalogy:
      'Pada filter digital, blok $z^{-1}$ secara fisik hanyalah **1 slot variabel memori (register)** yang menyimpan sampel sebelumnya $x[n-1]$ atau $y[n-1]$. Struktur **Direct Form II (Canonical)** seperti memakai ulang satu lemari penyimpanan bersama untuk jalur input dan feedback sehingga memori turun dari $N+M$ menjadi $\\max(N, M)$.',
    keyConcepts: [
      {
        heading: 'Transformasi Z, ROC & Kestabilan Diskrit (Slide 11)',
        bullets: [
          'Definisi satu sisi: $X(z) = \\sum_{n=0}^\\infty x[n]z^{-n}$. Pasangan kunci: $a^n u[n] \\leftrightarrow \\frac{z}{z-a}$ dengan ROC $|z| > |a|$.',
          'Sifat geser waktu: $\\mathcal{Z}\\{x[n-k]\\} = z^{-k}X(z)$.',
          'Evaluasi di lingkaran satuan $z = e^{j\\omega}$ menghasilkan **DTFT** $X(e^{j\\omega})$.',
          '**Kestabilan Diskrit**: Sistem kausal stabil $\\iff$ seluruh pole berada **di dalam lingkaran satuan** ($|z_p| < 1$).',
          '**Inversi Z**: gunakan **PFE pada $X(z)/z$** untuk rumus tertutup $x[n]$, atau **Long Division** dalam $z^{-1}$ untuk mencari beberapa sampel awal $y[0], y[1], y[2], \\dots$ secara cepat!',
        ],
      },
      {
        heading: 'Filter Digital FIR vs IIR, Bilinear & DF-I vs DF-II (Slide 12)',
        bullets: [
          '**FIR (Non-Rekursif, semua $a_k=0$)**: Pole hanya di $z=0$ (**selalu stabil**), bisa memiliki **fasa linear sempurna** bila koefisien simetris, tetapi butuh orde tinggi untuk cut-off tajam.',
          '**IIR (Rekursif, ada $a_k \\neq 0$)**: Sangat efisien (orde rendah untuk cut-off tajam), tetapi stabilitas wajib dicek ($|p|<1$) dan fasa non-linear.',
          '**Transformasi Bilinear**: $s = \\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$ memetakan seluruh LHP bidang-$s$ ke dalam $|z|<1$.',
          '**Direct Form I** butuh $N+M$ elemen memori $z^{-1}$; **Direct Form II (Canonical)** menggabungkan rantai tunda sehingga hanya butuh **$\\max(N, M)$** elemen memori dengan keluaran $y[n]$ identik.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Pemetaan s → z & Stabilitas',
        tex: 'z = e^{sT} = e^{\\sigma T}e^{j\\omega T} \\implies |z| = e^{\\sigma T} < 1 \\iff \\sigma < 0',
        note: 'LHP (σ < 0) → dalam lingkaran satuan (|z| < 1).',
      },
      {
        label: 'Transformasi Bilinear (Analog → IIR)',
        tex: 's = \\frac{2}{T}\\left(\\frac{1 - z^{-1}}{1 + z^{-1}}\\right)',
        note: 'Menjamin filter analog stabil tetap stabil di domain digital.',
      },
      {
        label: 'Persamaan Beda Umum & Memori',
        tex: 'y[n] = \\sum_{k=0}^M b_k x[n-k] - \\sum_{k=1}^N a_k y[n-k], \\quad \\text{DF-I: } N+M, \\; \\text{DF-II: } \\max(N,M)',
        note: 'FIR jika semua a_k = 0; IIR jika minimal satu a_k ≠ 0.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-10-1',
        title: 'Transformasi Bilinear HPF Orde-1 Ha(s) = s/(s+1) menjadi Persamaan Beda IIR',
        source: 'Slide 12 (Hal. 10) & Modul 2 Soal 40',
        difficulty: 'Klasik UAS',
        problem:
          'Konversikan filter High-Pass analog $H_a(s) = \\frac{s}{s+1}$ menjadi filter digital IIR menggunakan Transformasi Bilinear dengan $T = 1$, lalu tulis persamaan bedanya!',
        steps: [
          {
            title: 'Langkah 1: Substitusi s = 2(1 − z⁻¹)/(1 + z⁻¹)',
            explanation: 'Masukkan ke $H_a(s)$ lalu kalikan pembilang dan penyebut dengan $(1+z^{-1})$.',
            tex: 'H(z) = \\frac{2\\frac{1-z^{-1}}{1+z^{-1}}}{2\\frac{1-z^{-1}}{1+z^{-1}} + 1} = \\frac{2(1-z^{-1})}{2(1-z^{-1}) + (1+z^{-1})} = \\frac{2 - 2z^{-1}}{3 - z^{-1}}',
          },
          {
            title: 'Langkah 2: Normalkan penyebut & ubah ke persamaan beda',
            explanation: 'Bagi pembilang & penyebut dengan $3$, lalu kalikan silang $Y(z)/X(z)$ dan terapkan $z^{-1} \\leftrightarrow$ tunda 1 sampel.',
            tex: 'H(z) = \\frac{\\frac{2}{3} - \\frac{2}{3}z^{-1}}{1 - \\frac{1}{3}z^{-1}} \\implies y[n] = \\frac{2}{3}x[n] - \\frac{2}{3}x[n-1] + \\frac{1}{3}y[n-1]',
          },
        ],
        finalAnswerTex: 'y[n] = \\frac{2}{3}x[n] - \\frac{2}{3}x[n-1] + \\frac{1}{3}y[n-1] \\quad (\\text{Pole di } z = \\tfrac{1}{3} \\implies \\text{Stabil ✓})',
        keyTakeaway:
          'Periksa pole-nya: $z = 1/3$ berada di dalam lingkaran satuan ($|1/3|<1$), membuktikan sifat Transformasi Bilinear yang melestarikan kestabilan!',
      },
    ],
    examTraps: [
      'Lupa membagi $Y(z)$ dengan $z$ dulu sebelum melakukan PFE Invers Z! Selalu pecah $Y(z)/z$, lalu kalikan balik dengan $z$.',
      'Menyamakan syarat stabilitas bidang-$z$ ($|z|<1$) dengan bidang-$s$ ($\\text{Re}(s)<0$).',
    ],
    recommendedLab: 'zplane3d',
    recommendedLabLabel: 'Buka Lab 3D Bidang-z & Filter Digital',
  },
];
