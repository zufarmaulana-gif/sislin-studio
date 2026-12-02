import { ExamPacket } from './types';

export const EXAM_PACKETS: ExamPacket[] = [
  {
    id: 'uas-paket-a',
    code: 'PAKET A',
    title: 'Simulasi UAS Standar — Arketipe Wajib (Slide 1–9 + Fourier)',
    subtitle: 'State-Space Massa-Pegas + Laplace/Routh Kasus Khusus + Fourier & Bode',
    difficulty: 'Standar UAS',
    durationMinutes: 60,
    totalPoints: 100,
    description:
      'Mencerminkan komposisi paling klasik untuk UAS Sistem Linier 3 nomor (60 menit): Nomor 1 menguji pemodelan State-Space, Eigenvalue, & eᴬᵗ; Nomor 2 menguji Laplace ODE Underdamped & Routh-Hurwitz baris nol; Nomor 3 menguji Deret Fourier, Respons Frekuensi Polar H(jω), dan Plot Bode LPF.',
    questions: [
      {
        id: 'pa-q1',
        number: 1,
        title: 'Pemodelan State-Space, Eigenvalue, Diagonalisasi & Solusi Lengkap eᴬᵗ',
        topicTag: 'Slide 1–5 • State-Space & Eigen',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Sebuah sistem mekanik massa-pegas-peredam dengan massa $m = 1\\text{ kg}$, koefisien redaman $b = 3\\text{ N}\\cdot\\text{s/m}$, dan konstanta pegas $k = 2\\text{ N/m}$ diberi gaya luar $u(t)$, sehingga memenuhi persamaan gerak:',
        stemTex: '\\ddot{y}(t) + 3\\dot{y}(t) + 2y(t) = u(t)',
        relatedModuleId: 'mod-4-solving-statespace',
        relatedLab: 'matrix',
        subParts: [
          {
            label: 'a',
            prompt:
              'Definisikan variabel keadaan $x_1 = y$ (posisi) dan $x_2 = \\dot{y}$ (kecepatan), lalu susun model State-Space $\\dot{x}(t) = Ax(t) + Bu(t)$ dan $y(t) = Cx(t) + Du(t)$.',
            points: 8,
            hint: 'Isolasi $\\ddot{y} = -2y - 3\\dot{y} + u(t)$, lalu tulis $\\dot{x}_1 = x_2$ dan $\\dot{x}_2 = \\ddot{y}$.',
            modelSolutionSteps: [
              {
                title: 'Tulis sistem persamaan orde pertama',
                explanation: 'Substitusikan $x_1 = y$ dan $x_2 = \\dot{y}$ ke dalam persamaan gerak.',
                tex: '\\dot{x}_1 = x_2, \\qquad \\dot{x}_2 = -2x_1 - 3x_2 + u(t), \\qquad y = x_1',
              },
              {
                title: 'Bentuk matriks A, B, C, D',
                explanation: 'Susun koefisien ke dalam representasi matriks standar.',
                tex: '\\dot{x} = \\begin{bmatrix}0 & 1 \\\\ -2 & -3\\end{bmatrix}x + \\begin{bmatrix}0 \\\\ 1\\end{bmatrix}u, \\qquad y = \\begin{bmatrix}1 & 0\\end{bmatrix}x + [0]u',
              },
            ],
            finalAnswer: 'A = [[0, 1], [-2, -3]], B = [0, 1]ᵀ, C = [1, 0], D = 0',
            rubricChecks: [
              { id: 'pa-q1a-1', text: 'Definisi state x₁ = y, x₂ = ẏ dan persamaan ẋ₁, ẋ₂ benar', points: 4 },
              { id: 'pa-q1a-2', text: 'Keempat matriks A, B, C, D tertulis tepat beserta tandanya', points: 4 },
            ],
            commonMistake: 'Salah tanda +2 dan +3 pada baris kedua matriks A (lupa memindah ruas).',
          },
          {
            label: 'b',
            prompt:
              'Carilah seluruh eigenvalue ($\\lambda_1, \\lambda_2$) dan eigenvector ($v_1, v_2$) dari matriks $A$. Klasifikasikan jenis redaman (overdamped / critically damped / underdamped) serta status kestabilannya!',
            points: 12,
            hint: 'Gunakan $\\det(A - \\lambda I) = 0$ dan cek hasil dengan $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A) = -3$, $\\lambda_1\\lambda_2 = \\det(A) = 2$.',
            modelSolutionSteps: [
              {
                title: 'Persamaan karakteristik det(A − λI) = 0',
                explanation: 'Hitung determinan $2\\times 2$ dan faktorkan.',
                tex: '\\det\\begin{bmatrix}-\\lambda & 1 \\\\ -2 & -3-\\lambda\\end{bmatrix} = \\lambda^2 + 3\\lambda + 2 = (\\lambda + 1)(\\lambda + 2) = 0 \\implies \\lambda_1 = -1,\\; \\lambda_2 = -2',
              },
              {
                title: 'Hitung eigenvector v₁ (untuk λ₁ = −1) dan v₂ (untuk λ₂ = −2)',
                explanation: 'Selesaikan $(A - \\lambda_i I)v_i = 0$ untuk tiap nilai eigen.',
                tex: '\\lambda_1=-1: \\begin{bmatrix}1 & 1 \\\\ -2 & -2\\end{bmatrix}v_1 = 0 \\implies v_1 = \\begin{bmatrix}1 \\\\ -1\\end{bmatrix} \\\\ \\lambda_2=-2: \\begin{bmatrix}2 & 1 \\\\ -2 & -1\\end{bmatrix}v_2 = 0 \\implies v_2 = \\begin{bmatrix}1 \\\\ -2\\end{bmatrix}',
              },
              {
                title: 'Klasifikasi redaman & kestabilan',
                explanation: 'Kedua eigenvalue bernilai real negatif dan berbeda ($\\lambda_1 \\neq \\lambda_2 < 0$).',
                tex: '\\text{Overdamped (meluruh tanpa osilasi) dan Asimtotik Stabil (semua } \\operatorname{Re}(\\lambda) < 0\\text{)}',
              },
            ],
            finalAnswer: 'λ₁ = −1 (v₁=[1,−1]ᵀ), λ₂ = −2 (v₂=[1,−2]ᵀ); Overdamped & Asimtotik Stabil',
            rubricChecks: [
              { id: 'pa-q1b-1', text: 'Persamaan karakteristik λ² + 3λ + 2 = 0 dan λ₁=−1, λ₂=−2 benar', points: 4 },
              { id: 'pa-q1b-2', text: 'Kedua eigenvector v₁ = [1, −1]ᵀ dan v₂ = [1, −2]ᵀ (atau kelipatan tak-nolnya) benar', points: 5 },
              { id: 'pa-q1b-3', text: 'Klasifikasi Overdamped & Stabil Asimtotik disertai alasan benar', points: 3 },
            ],
            commonMistake: 'Keliru menghitung tanda $x_2 = -2x_1$ menjadi $+2x_1$ pada $v_2$.',
          },
          {
            label: 'c',
            prompt:
              'Hitung matriks transisi keadaan $e^{At} = P e^{Dt} P^{-1}$, lalu tentukan solusi lengkap $x(t)$ menggunakan rumus Variation of Parameters jika input berupa step satuan $u(t) = 1$ dan kondisi awal $x(0) = [0, 0]^T$.',
            points: 15,
            hint: 'Susun $P=[v_1\\; v_2]$, hitung $P^{-1}$ dengan rumus $2\\times 2$, cek $e^{A\\cdot 0}=I$, lalu integralkan $\\int_0^t e^{A(t-\\tau)}B\\,d\\tau$.',
            modelSolutionSteps: [
              {
                title: 'Bentuk P, D, dan P⁻¹',
                explanation: 'Determinan $\\det(P) = (1)(-2) - (1)(-1) = -1$.',
                tex: 'P = \\begin{bmatrix}1 & 1 \\\\ -1 & -2\\end{bmatrix}, \\quad D = \\begin{bmatrix}-1 & 0 \\\\ 0 & -2\\end{bmatrix}, \\quad P^{-1} = \\begin{bmatrix}2 & 1 \\\\ -1 & -1\\end{bmatrix}',
              },
              {
                title: 'Kalikan eᴬᵗ = P eᴰᵗ P⁻¹',
                explanation: 'Lakukan perkalian matriks dan verifikasi bahwa saat $t=0$ hasilnya $I$.',
                tex: 'e^{At} = \\begin{bmatrix}e^{-t} & e^{-2t} \\\\ -e^{-t} & -2e^{-2t}\\end{bmatrix}\\begin{bmatrix}2 & 1 \\\\ -1 & -1\\end{bmatrix} = \\begin{bmatrix}2e^{-t}-e^{-2t} & e^{-t}-e^{-2t} \\\\ -2e^{-t}+2e^{-2t} & -e^{-t}+2e^{-2t}\\end{bmatrix}',
              },
              {
                title: 'Hitung Solusi Paksa dengan Variation of Parameters',
                explanation: 'Karena $x(0)=0$, $x_h(t)=0$. Perkalian $e^{A(t-\\tau)}B$ mengambil kolom ke-2 dari $e^{A(t-\\tau)}$.',
                tex: 'x(t) = \\int_0^t \\begin{bmatrix}e^{-(t-\\tau)} - e^{-2(t-\\tau)} \\\\ -e^{-(t-\\tau)} + 2e^{-2(t-\\tau)}\\end{bmatrix}(1)\\,d\\tau = \\begin{bmatrix}\\frac{1}{2} - e^{-t} + \\frac{1}{2}e^{-2t} \\\\ e^{-t} - e^{-2t}\\end{bmatrix}',
              },
            ],
            finalAnswer: 'x₁(t) = 1/2 − e⁻ᵗ + (1/2)e⁻²ᵗ, x₂(t) = e⁻ᵗ − e⁻²ᵗ',
            rubricChecks: [
              { id: 'pa-q1c-1', text: 'Matriks P dan invers P⁻¹ benar', points: 4 },
              { id: 'pa-q1c-2', text: 'Matriks eᴬᵗ = P eᴰᵗ P⁻¹ benar (lulus cek e^(A·0) = I)', points: 5 },
              { id: 'pa-q1c-3', text: 'Integral Variation of Parameters benar untuk x₁(t) dan x₂(t)', points: 6 },
            ],
            commonMistake: 'Lupa membagi 2 saat mengintegralkan $e^{-2(t-\\tau)}$ sehingga menulis $1 - e^{-2t}$ padahal seharusnya $\\frac{1}{2}(1 - e^{-2t})$.',
          },
        ],
      },
      {
        id: 'pa-q2',
        number: 2,
        title: 'Transformasi Laplace ODE Underdamped, Pole-Zero & Routh-Hurwitz Kasus Khusus',
        topicTag: 'Slide 6–7 • Laplace & Routh-Hurwitz',
        recommendedMinutes: 20,
        totalPoints: 30,
        stem: 'Kerjakan tiga bagian analisis domain-$s$ berikut secara lengkap:',
        relatedModuleId: 'mod-6-stability-routh',
        relatedLab: 'routh',
        subParts: [
          {
            label: 'a',
            prompt:
              'Selesaikan persamaan diferensial orde-2 $\\ddot{y}(t) + 2\\dot{y}(t) + 5y(t) = 0$ dengan kondisi awal $y(0) = 1$ dan $\\dot{y}(0) = 0$ menggunakan **Transformasi Laplace**!',
            points: 12,
            hint: 'Gunakan sifat turunan kedua, lengkapi kuadrat penyebut menjadi $(s+1)^2 + 2^2$, lalu pecah pembilang menjadi $(s+1) + \\frac{1}{2}(2)$.',
            modelSolutionSteps: [
              {
                title: 'Transformasi ke domain-s dan isolasi Y(s)',
                explanation: 'Masukkan $y(0)=1$ dan $\\dot{y}(0)=0$.',
                tex: '(s^2 Y(s) - s - 0) + 2(sY(s) - 1) + 5Y(s) = 0 \\implies Y(s) = \\frac{s+2}{s^2 + 2s + 5}',
              },
              {
                title: 'Lengkapi kuadrat penyebut & pecah pembilang',
                explanation: 'Karena diskriminan negatif ($4-20<0$), pole berbentuk kompleks konjugat $s = -1 \\pm j2$.',
                tex: 'Y(s) = \\frac{s+2}{(s+1)^2 + 2^2} = \\frac{s+1}{(s+1)^2 + 2^2} + \\frac{1}{2}\\cdot\\frac{2}{(s+1)^2 + 2^2}',
              },
              {
                title: 'Invers Laplace ke domain waktu',
                explanation: 'Gunakan pasangan $e^{-at}\\cos(\\omega t)$ dan $e^{-at}\\sin(\\omega t)$, lalu cek $y(0)=1,\\; \\dot{y}(0)=0$.',
                tex: 'y(t) = e^{-t}\\cos(2t) + \\frac{1}{2}e^{-t}\\sin(2t)',
              },
            ],
            finalAnswer: 'y(t) = e⁻ᵗ cos(2t) + (1/2)e⁻ᵗ sin(2t)',
            rubricChecks: [
              { id: 'pa-q2a-1', text: 'Persamaan domain-s Y(s) = (s+2)/(s²+2s+5) benar', points: 4 },
              { id: 'pa-q2a-2', text: 'Melengkapi kuadrat (s+1)² + 2² dan pemecahan pembilang benar', points: 4 },
              { id: 'pa-q2a-3', text: 'Invers Laplace y(t) = e⁻ᵗcos(2t) + ½e⁻ᵗsin(2t) benar', points: 4 },
            ],
            commonMistake: 'Lupa faktor pengali $\\frac{1}{2}$ di depan suku sinus karena penyebut memiliki $\\omega = 2$.',
          },
          {
            label: 'b',
            prompt:
              'Suatu sistem LTI memenuhi $\\ddot{y}(t) + 4\\dot{y}(t) + 4y(t) = 2u(t)$. Tentukan Fungsi Alih $H(s) = Y(s)/U(s)$, lokasi pole/zero, serta sifat redaman dan kestabilannya.',
            points: 6,
            hint: 'Untuk fungsi alih $H(s)$, asumsikan semua kondisi awal bernilai nol!',
            modelSolutionSteps: [
              {
                title: 'Transformasi Laplace dengan kondisi awal nol',
                explanation: 'Ganti turunan dengan $s^2$ dan $s$.',
                tex: '(s^2 + 4s + 4)Y(s) = 2U(s) \\implies H(s) = \\frac{Y(s)}{U(s)} = \\frac{2}{s^2 + 4s + 4} = \\frac{2}{(s+2)^2}',
              },
              {
                title: 'Identifikasi Pole, Zero, dan Kestabilan',
                explanation: 'Penyebut $(s+2)^2 = 0$ memberi pole real negatif kembar.',
                tex: '\\text{Zero: tidak ada (terbatas)}; \\quad \\text{Pole: } s_{1,2} = -2 \\text{ (kembar di LHP)} \\implies \\text{Critically Damped, Stabil Asimtotik}',
              },
            ],
            finalAnswer: 'H(s) = 2/(s+2)², pole kembar s = −2 (LHP), Critically Damped & Stabil Asimtotik',
            rubricChecks: [
              { id: 'pa-q2b-1', text: 'Fungsi alih H(s) = 2/(s+2)² benar', points: 3 },
              { id: 'pa-q2b-2', text: 'Pole kembar s=−2, tidak ada zero, Critically Damped & Stabil Asimtotik benar', points: 3 },
            ],
            commonMistake: 'Mengira pole kembar di $s=-2$ tidak stabil — ingat! Pole berulang hanya membuat tidak stabil jika terletak di **sumbu imajiner** ($\\sigma = 0$), bukan di LHP ($\\sigma < 0$).',
          },
          {
            label: 'c',
            prompt:
              'Uji kestabilan persamaan karakteristik $D(s) = s^3 + 2s^2 + 4s + 8 = 0$ dengan menyusun **Tabel Routh-Hurwitz**. Tangani kasus khusus yang muncul menggunakan polinomial pembantu $A(s)$ dan tentukan posisi pole pada sumbu imajiner!',
            points: 12,
            hint: 'Baris $s^1$ akan bernilai nol seluruhnya! Ambil $A(s)$ dari baris $s^2$, cari akarnya, dan gunakan $dA/ds$ untuk melengkapi tabel.',
            modelSolutionSteps: [
              {
                title: 'Cek syarat perlu & susun larik Routh awal',
                explanation: 'Semua koefisien $(1, 2, 4, 8)$ positif (syarat perlu terpenuhi). Hitung baris $s^1$.',
                tex: '\\begin{array}{c|cc} s^3 & 1 & 4 \\\\ s^2 & 2 & 8 \\\\ s^1 & b_1=\\frac{2(4)-1(8)}{2}=0 & 0 \\end{array}',
              },
              {
                title: 'Bentuk Polinomial Pembantu A(s) dari baris s²',
                explanation: 'Baris nol menandakan akar simetris terhadap titik asal.',
                tex: 'A(s) = 2s^2 + 8 = 0 \\implies s^2 = -4 \\implies s = \\pm j2',
              },
              {
                title: 'Ganti baris nol dengan dA/ds = 4s & tarik kesimpulan',
                explanation: 'Baris $s^1$ menjadi $[4, 0]$, baris $s^0$ menjadi $\\frac{4(8)-2(0)}{4} = 8$. Kolom pertama $[1, 2, 4, 8]$ memiliki 0 perubahan tanda.',
                tex: '\\text{0 pole RHP, 2 pole sederhana di } s=\\pm j2, \\text{ 1 pole di LHP } (s=-2) \\implies \\textbf{Stabil Marjinal}',
              },
            ],
            finalAnswer: 'b₁ = 0 (baris nol), A(s) = 2s²+8 ⇒ pole s = ±j2, 0 perubahan tanda ⇒ Stabil Marjinal',
            rubricChecks: [
              { id: 'pa-q2c-1', text: 'Susunan baris s³, s², dan perhitungan b₁ = 0 benar', points: 4 },
              { id: 'pa-q2c-2', text: 'Polinomial pembantu A(s) = 2s² + 8 dan akar s = ±j2 benar', points: 4 },
              { id: 'pa-q2c-3', text: 'Penggantian dA/ds = 4s, cek 0 perubahan tanda, dan kesimpulan Stabil Marjinal benar', points: 4 },
            ],
            commonMistake: 'Langsung menyimpulkan "Tidak Stabil" saat melihat $b_1=0$ tanpa menghitung $A(s)$ dan mengecek perubahan tanda setelah $dA/ds$.',
          },
        ],
      },
      {
        id: 'pa-q3',
        number: 3,
        title: 'Deret Fourier, Respons Frekuensi Polar H(jω) & Plot Bode Filter LPF',
        topicTag: 'Slide 8–10A • Fourier & Bode Plot',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Bagian ini menguji penguasaan analisis domain frekuensi mulai dari Fourier hingga Bode Plot:',
        relatedModuleId: 'mod-7-fourier-bode',
        relatedLab: 'laplace3d',
        subParts: [
          {
            label: 'a',
            prompt:
              'Diberikan gelombang kotak unipolar periodik dengan periode $T$: $f(t) = 1$ untuk $0 < t < T/2$ dan $f(t) = 0$ untuk $-T/2 < t < 0$. Turunkan koefisien Deret Fourier $a_0$, $a_n$, dan $b_n$, lalu tulis deret akhirnya!',
            points: 11,
            hint: 'Gunakan $\\omega_0 T/2 = \\pi$, integralkan hanya pada rentang $[0, T/2]$ tempat $f(t) = 1$, dan pisahkan kasus $n$ genap vs ganjil pada $\\cos(n\\pi)$.',
            modelSolutionSteps: [
              {
                title: 'Komponen DC (a₀)',
                explanation: 'Rata-rata sinyal selama satu periode $T$.',
                tex: 'a_0 = \\frac{1}{T}\\int_0^{T/2} 1\\,dt = \\frac{1}{T}\\cdot\\frac{T}{2} = \\frac{1}{2}',
              },
              {
                title: 'Koefisien Kosinus (aₙ)',
                explanation: 'Karena $\\sin(n\\omega_0 T/2) = \\sin(n\\pi) = 0$ untuk semua $n \\in \\mathbb{Z}^+$.',
                tex: 'a_n = \\frac{2}{T}\\int_0^{T/2} \\cos(n\\omega_0 t)\\,dt = \\frac{2}{T}\\left[\\frac{\\sin(n\\omega_0 t)}{n\\omega_0}\\right]_0^{T/2} = \\frac{\\sin(n\\pi) - 0}{n\\pi} = 0',
              },
              {
                title: 'Koefisien Sinus (bₙ) & Deret Akhir',
                explanation: 'Untuk $n$ genap $\\cos(n\\pi)=1 \\implies b_n=0$; untuk $n$ ganjil $\\cos(n\\pi)=-1 \\implies b_n=\\frac{2}{n\\pi}$.',
                tex: 'b_n = \\frac{2}{T}\\left[-\\frac{\\cos(n\\omega_0 t)}{n\\omega_0}\\right]_0^{T/2} = \\frac{1 - \\cos(n\\pi)}{n\\pi} \\implies f(t) = \\frac{1}{2} + \\sum_{n=1,3,5,\\dots}^{\\infty} \\frac{2}{n\\pi}\\sin(n\\omega_0 t)',
              },
            ],
            finalAnswer: 'a₀ = 1/2, aₙ = 0, bₙ = 2/(nπ) untuk n ganjil (0 untuk n genap)',
            rubricChecks: [
              { id: 'pa-q3a-1', text: 'Perhitungan a₀ = 1/2 dan aₙ = 0 benar', points: 4 },
              { id: 'pa-q3a-2', text: 'Integral bₙ = (1 − cos(nπ))/(nπ) dan pemisahan n ganjil/genap benar', points: 5 },
              { id: 'pa-q3a-3', text: 'Penulisan deret Fourier akhir tepat', points: 2 },
            ],
            commonMistake: 'Lupa konstanta $2/T$ di depan integral $a_n$ dan $b_n$, atau lupa bahwa $\\omega_0 T = 2\\pi$.',
          },
          {
            label: 'b',
            prompt:
              'Diketahui $H(s) = \\frac{10(s^2 + 100)}{s(s + 10)^2}$. Hitung magnitudo $|H(j1)|$ dan sudut fase $\\angle H(j1)$ pada $\\omega = 1\\text{ rad/s}$ menggunakan **bentuk polar**, lalu tulis respons steady-state $y_{ss}(t)$ jika masukannya adalah $x(t) = 2\\cos(t)$!',
            points: 12,
            hint: 'Substitusi $s=j1$ terlebih dulu ($H(j1) = \\frac{990}{j1(10+j1)^2}$), lalu ubah $990$, $j1$, dan $(10+j1)$ ke $r\\angle\\theta$.',
            modelSolutionSteps: [
              {
                title: 'Substitusi s = j1 ke H(s)',
                explanation: 'Karena $(j1)^2 = -1$, pembilang menjadi $10(100-1) = 990$.',
                tex: 'H(j1) = \\frac{10(-1 + 100)}{j1\\cdot(10 + j1)^2} = \\frac{990}{j1\\cdot(10 + j1)^2}',
              },
              {
                title: 'Konversi Polar & Perhitungan Magnitudo serta Fase',
                explanation: '$|990|=990\\angle 0^\\circ$, $|j1|=1\\angle 90^\\circ$, $|10+j1|=\\sqrt{101}\\angle \\arctan(0.1) \\approx \\sqrt{101}\\angle 5.71^\\circ$.',
                tex: '|H(j1)| = \\frac{990}{1 \\cdot (\\sqrt{101})^2} = \\frac{990}{101} \\approx 9.80 \\\\ \\angle H(j1) = 0^\\circ - (90^\\circ + 2\\times 5.71^\\circ) = -101.42^\\circ',
              },
              {
                title: 'Respons Steady-State Sinusoida',
                explanation: 'Frekuensi tetap $\\omega=1$, amplitudo dikali $9.80$, fasa digeser $-101.42^\\circ$ (tertinggal/lag).',
                tex: 'y_{ss}(t) = 2(9.80)\\cos(t - 101.42^\\circ) = 19.60\\cos(t - 101.42^\\circ)',
              },
            ],
            finalAnswer: '|H(j1)| ≈ 9.80, ∠H(j1) ≈ −101.42°, y_ss(t) = 19.60 cos(t − 101.42°)',
            rubricChecks: [
              { id: 'pa-q3b-1', text: 'Substitusi H(j1) = 990 / [j1(10+j1)²] benar', points: 3 },
              { id: 'pa-q3b-2', text: 'Magnitudo |H(j1)| = 990/101 ≈ 9.80 benar', points: 4 },
              { id: 'pa-q3b-3', text: 'Sudut fase −101.42° dan persamaan y_ss(t) = 19.60 cos(t − 101.42°) benar', points: 5 },
            ],
            commonMistake: 'Lupa mengalikan 2 pada sudut $\\arctan(0.1)$ karena pangkat kuadrat pada $(10+j1)^2$.',
          },
          {
            label: 'c',
            prompt:
              'Rancang fungsi alih LPF orde-1 dengan frekuensi cutoff $f_c = 159.15\\text{ Hz}$. Buktikan bahwa gain pada frekuensi cutoff adalah $-3.01\\text{ dB}$, dan jelaskan karakteristik sketsa **Plot Bode** (magnitudo dB, kemiringan roll-off, dan kurva fase)!',
            points: 12,
            hint: 'Ubah dulu $f_c$ (Hz) menjadi $\\omega_c = 2\\pi f_c \\approx 1000\\text{ rad/s}$, lalu pasang pole di $s = -1000$.',
            modelSolutionSteps: [
              {
                title: 'Konversi ke rad/s & Fungsi Alih H(s)',
                explanation: '$\\omega_c = 2\\pi(159.15) \\approx 1000\\text{ rad/s}$.',
                tex: 'H(s) = \\frac{1000}{s + 1000} \\implies H(j\\omega) = \\frac{1000}{1000 + j\\omega}',
              },
              {
                title: 'Bukti −3.01 dB pada ω = 1000 rad/s',
                explanation: 'Hitung magnitudo lalu ubah ke desibel dengan $20\\log_{10}|H|$.',
                tex: '|H(j1000)| = \\frac{1000}{\\sqrt{1000^2 + 1000^2}} = \\frac{1}{\\sqrt{2}} \\implies 20\\log_{10}\\!\\left(\\frac{1}{\\sqrt{2}}\\right) \\approx -3.01\\text{ dB}',
              },
              {
                title: 'Karakteristik Sketsa Plot Bode (Sumbu Log ω)',
                explanation: 'Deskripsikan perilaku passband, corner frequency, stopband, dan fase.',
                tex: '\\text{Magnitudo: } 0\\text{ dB } (\\omega \\ll 1000),\\; -3.01\\text{ dB } (\\omega=1000),\\; \\text{slope } -20\\text{ dB/dekade } (\\omega \\gg 1000) \\\\ \\text{Fase: } 0^\\circ \\;(\\omega \\ll 1000) \\to -45^\\circ \\;(\\omega=1000) \\to -90^\\circ \\;(\\omega \\gg 1000)',
              },
            ],
            finalAnswer: 'H(s) = 1000/(s+1000), −3.01 dB di ωc=1000, roll-off −20 dB/dec, fase 0°→−45°→−90°',
            rubricChecks: [
              { id: 'pa-q3c-1', text: 'Konversi ωc = 2π(159.15) ≈ 1000 rad/s dan H(s) = 1000/(s+1000) benar', points: 4 },
              { id: 'pa-q3c-2', text: 'Pembuktian |H(j1000)| = 1/√2 dan 20 log₁₀(1/√2) ≈ −3.01 dB benar', points: 4 },
              { id: 'pa-q3c-3', text: 'Deskripsi Bode Magnitudo (−20 dB/dec) dan Fase (0°, −45°, −90°) lengkap', points: 4 },
            ],
            commonMistake: 'Langsung memasukkan $159.15$ sebagai $\\omega_c$ tanpa mengali $2\\pi$.',
          },
        ],
      },
    ],
  },
  {
    id: 'uas-paket-b',
    code: 'PAKET B',
    title: 'Simulasi UAS Variasi Desain — Routh Parameter K, Akar Kembar & Filter Orde-2',
    subtitle: 'Linearitas & MIMO Diagonal + Laplace Kembar & Routh K + Butterworth & Notch',
    difficulty: 'Variasi Desain',
    durationMinutes: 60,
    totalPoints: 100,
    description:
      'Melatih variasi soal yang sering muncul di UAS: pengujian linearitas & norma vektor, solusi MIMO diagonal, Laplace ODE non-homogen dengan akar kembar, penentuan batas kestabilan parameter K via Routh-Hurwitz, serta penurunan filter Butterworth Q=0.707 dan Notch Filter!',
    questions: [
      {
        id: 'pb-q1',
        number: 1,
        title: 'Linearitas, Norma Sinyal, Solusi MIMO State-Space & Bukti Pole = Eigenvalue',
        topicTag: 'Slide 1–6 • Fondasi & MIMO',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Kerjakan tiga permasalahan fondasi sistem linier dan state-space berikut:',
        relatedModuleId: 'mod-1-linearity-norms',
        relatedLab: 'matrix',
        subParts: [
          {
            label: 'a',
            prompt:
              'Uji linearitas sistem $y_1(t) = 5x(t)$ dan $y_2(t) = 5x(t) + 2$. Kemudian, untuk vektor sinyal $v = [3, -4, 0]^T$, hitung norma $L_1$, $L_2$, $L_\\infty$, dan energi sinyalnya!',
            points: 10,
            hint: 'Uji superposisi / zero-input pada $y_2(t)$, dan ingat energi sinyal $= \\|v\\|_2^2$.',
            modelSolutionSteps: [
              {
                title: 'Uji Linearitas y₁ dan y₂',
                explanation: '$y_1$ homogen & aditif; $y_2$ gagal uji homogenitas (saat $x=0$, $y_2=2 \\neq 0$).',
                tex: 'y_1(\\alpha x_1 + \\beta x_2) = 5\\alpha x_1 + 5\\beta x_2 = \\alpha y_1(x_1) + \\beta y_1(x_2) \\;(\\text{Linear ✓}) \\\\ y_2(2x) = 10x + 2 \\neq 2(5x+2) = 10x + 4 \\;(\\text{Nonlinear ✗})',
              },
              {
                title: 'Norma L1, L2, L∞ & Energi Sinyal v = [3, −4, 0]ᵀ',
                explanation: 'Hitung langsung dari definisi ketiga norma.',
                tex: '\\|v\\|_1 = |3|+|-4|+|0| = 7,\\quad \\|v\\|_2 = \\sqrt{9+16} = 5,\\quad \\|v\\|_\\infty = 4,\\quad E = \\|v\\|_2^2 = 25',
              },
            ],
            finalAnswer: 'y₁ Linear, y₂ Nonlinear; ||v||₁=7, ||v||₂=5, ||v||∞=4, E=25',
            rubricChecks: [
              { id: 'pb-q1a-1', text: 'Pembuktian linearitas y₁ (linear) dan y₂ (nonlinear karena offset +2) tepat', points: 5 },
              { id: 'pb-q1a-2', text: 'Keempat nilai ||v||₁=7, ||v||₂=5, ||v||∞=4, E=25 benar', points: 5 },
            ],
            commonMistake: 'Menganggap $y_2 = 5x + 2$ linear karena grafiknya berupa garis lurus.',
          },
          {
            label: 'b',
            prompt:
              'Tentukan solusi lengkap $x(t) = x_h(t) + x_p(t)$ dari sistem MIMO $\\dot{x}(t) = \\begin{bmatrix}-1 & 0 \\\\ 0 & -3\\end{bmatrix}x(t) + \\begin{bmatrix}2 \\\\ 6\\end{bmatrix}u(t)$ untuk input step $u(t)=1$ dan kondisi awal $x(0) = \\begin{bmatrix}1 \\\\ 2\\end{bmatrix}$.',
            points: 15,
            hint: 'Karena $A$ sudah diagonal, $e^{At} = \\operatorname{diag}(e^{-t}, e^{-3t})$ langsung tanpa diagonalisasi!',
            modelSolutionSteps: [
              {
                title: 'Solusi Homogen x_h(t) = eᴬᵗ x(0)',
                explanation: 'Kalikan matriks eksponensial diagonal dengan $x(0)$.',
                tex: 'x_h(t) = \\begin{bmatrix}e^{-t} & 0 \\\\ 0 & e^{-3t}\\end{bmatrix}\\begin{bmatrix}1 \\\\ 2\\end{bmatrix} = \\begin{bmatrix}e^{-t} \\\\ 2e^{-3t}\\end{bmatrix}',
              },
              {
                title: 'Solusi Paksa x_p(t) = ∫₀ᵗ eᴬ⁽ᵗ⁻τ⁾ B u(τ) dτ',
                explanation: 'Integralkan tiap baris secara terpisah.',
                tex: 'x_p(t) = \\int_0^t \\begin{bmatrix}2e^{-(t-\\tau)} \\\\ 6e^{-3(t-\\tau)}\\end{bmatrix}d\\tau = \\begin{bmatrix}2(1 - e^{-t}) \\\\ 2(1 - e^{-3t})\\end{bmatrix}',
              },
              {
                title: 'Solusi Total x(t) = x_h(t) + x_p(t)',
                explanation: 'Perhatikan suku eksponensial pada $x_2(t)$ saling meniadakan (kondisi awal sudah tepat di titik setimbang!).',
                tex: 'x(t) = \\begin{bmatrix}e^{-t} + 2 - 2e^{-t} \\\\ 2e^{-3t} + 2 - 2e^{-3t}\\end{bmatrix} = \\begin{bmatrix}2 - e^{-t} \\\\ 2\\end{bmatrix}',
              },
            ],
            finalAnswer: 'x₁(t) = 2 − e⁻ᵗ, x₂(t) = 2 (konstan di titik setimbang)',
            rubricChecks: [
              { id: 'pb-q1b-1', text: 'Solusi homogen x_h(t) = [e⁻ᵗ, 2e⁻³ᵗ]ᵀ benar', points: 5 },
              { id: 'pb-q1b-2', text: 'Solusi paksa x_p(t) = [2−2e⁻ᵗ, 2−2e⁻³ᵗ]ᵀ benar', points: 6 },
              { id: 'pb-q1b-3', text: 'Penjumlahan total x(t) = [2−e⁻ᵗ, 2]ᵀ benar', points: 4 },
            ],
            commonMistake: 'Salah membagi 3 saat mengintegralkan $6e^{-3(t-\\tau)}$ (hasilnya $2$, bukan $6$).',
          },
          {
            label: 'c',
            prompt:
              'Buktikan secara matematis bahwa **pole dari Fungsi Alih $H(s)$ identik dengan eigenvalue matriks $A$** pada model State-Space!',
            points: 10,
            hint: 'Transformasi Laplace dengan $x(0)=0$, pecahkan $X(s)$, masukkan ke $Y(s)$, lalu uraikan $(sI-A)^{-1} = \\frac{\\operatorname{adj}(sI-A)}{\\det(sI-A)}$.',
            modelSolutionSteps: [
              {
                title: 'Transformasi Laplace State-Space (kondisi awal = 0)',
                explanation: 'Isolasi $X(s)$ lalu substitusikan ke persamaan output.',
                tex: 'sX(s) = AX(s) + BU(s) \\implies X(s) = (sI - A)^{-1}BU(s) \\\\ H(s) = \\frac{Y(s)}{U(s)} = C(sI - A)^{-1}B + D',
              },
              {
                title: 'Uraikan invers matriks menggunakan adjoin & determinan',
                explanation: 'Akar penyebut $H(s)$ adalah pole; bentuknya identik dengan persamaan karakteristik matriks $A$.',
                tex: 'H(s) = \\frac{C\\,\\operatorname{adj}(sI - A)\\,B}{\\det(sI - A)} + D \\implies \\text{Pole: } \\det(sI - A) = 0 \\equiv \\det(A - \\lambda I) = 0',
              },
            ],
            finalAnswer: 'H(s) = C·adj(sI−A)·B / det(sI−A) + D ⇒ det(sI−A)=0 identik dengan det(A−λI)=0',
            rubricChecks: [
              { id: 'pb-q1c-1', text: 'Penurunan H(s) = C(sI − A)⁻¹B + D dengan x(0)=0 benar', points: 5 },
              { id: 'pb-q1c-2', text: 'Menunjukkan penyebut det(sI − A) = 0 sama dengan persamaan eigenvalue det(A − λI) = 0', points: 5 },
            ],
            commonMistake: 'Menulis $(A - sI)^{-1}$ tanpa tanda minus atau lupa menyebutkan kondisi awal nol.',
          },
        ],
      },
      {
        id: 'pb-q2',
        number: 2,
        title: 'Laplace ODE Non-Homogen Akar Kembar & Desain Parameter K via Routh-Hurwitz',
        topicTag: 'Slide 6–7 • Laplace PFE & Routh Parameter K',
        recommendedMinutes: 20,
        totalPoints: 30,
        stem: 'Kerjakan dua soal klasik penyelesaian ODE dan penentuan batas kestabilan berikut:',
        relatedModuleId: 'mod-5-laplace-transfer',
        relatedLab: 'routh',
        subParts: [
          {
            label: 'a',
            prompt:
              'Selesaikan persamaan diferensial tak-homogen $\\ddot{y}(t) + 4\\dot{y}(t) + 4y(t) = 4u(t)$ (dengan $u(t)$ unit step) serta kondisi awal $y(0) = 2$ dan $\\dot{y}(0) = 0$ menggunakan **Transformasi Laplace & PFE**!',
            points: 16,
            hint: 'Anda akan memperoleh $Y(s) = \\frac{2s^2+8s+4}{s(s+2)^2} = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{(s+2)^2}$.',
            modelSolutionSteps: [
              {
                title: 'Transformasi Laplace lengkap dengan kondisi awal',
                explanation: 'Gunakan $\\mathcal{L}\\{4u(t)\\} = 4/s$, $y(0)=2$, $\\dot{y}(0)=0$.',
                tex: '(s^2Y - 2s) + 4(sY - 2) + 4Y = \\frac{4}{s} \\implies (s+2)^2 Y(s) = 2s + 8 + \\frac{4}{s} = \\frac{2s^2 + 8s + 4}{s}',
              },
              {
                title: 'Ekspansi Pecahan Parsial (PFE) untuk Pole Sederhana + Kembar',
                explanation: 'Cari $A$ ($s=0$), $C$ ($s=-2$), dan $B$ dengan menyamakan koefisien $s^2$.',
                tex: 'Y(s) = \\frac{2s^2+8s+4}{s(s+2)^2} = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{(s+2)^2} \\\\ A = \\frac{4}{4} = 1, \\quad C = \\frac{8-16+4}{-2} = 2, \\quad A + B = 2 \\implies B = 1',
              },
              {
                title: 'Invers Laplace & Verifikasi',
                explanation: 'Cek cepat: $y(0) = 1 + 1 + 0 = 2$ ✓, $\\dot{y}(t) = -4te^{-2t} \\implies \\dot{y}(0) = 0$ ✓.',
                tex: 'Y(s) = \\frac{1}{s} + \\frac{1}{s+2} + \\frac{2}{(s+2)^2} \\implies y(t) = 1 + e^{-2t} + 2te^{-2t}',
              },
            ],
            finalAnswer: 'y(t) = 1 + e⁻²ᵗ + 2t e⁻²ᵗ',
            rubricChecks: [
              { id: 'pb-q2a-1', text: 'Bentuk Y(s) = (2s² + 8s + 4) / [s(s+2)²] benar', points: 5 },
              { id: 'pb-q2a-2', text: 'Koefisien PFE A = 1, B = 1, C = 2 benar', points: 6 },
              { id: 'pb-q2a-3', text: 'Invers Laplace y(t) = 1 + e⁻²ᵗ + 2te⁻²ᵗ benar', points: 5 },
            ],
            commonMistake: 'Salah menentukan koefisien $B$ atau lupa menuliskan suku $1/s$ dari masukan step $4u(t)$.',
          },
          {
            label: 'b',
            prompt:
              'Suatu sistem kendali berumpan balik memiliki persamaan karakteristik $D(s) = s^3 + 3s^2 + 2s + K = 0$. Tentukan **rentang nilai $K$** agar sistem **stabil asimtotik** menggunakan Kriteria Routh-Hurwitz, serta tentukan **frekuensi osilasi $\\omega$** tepat pada batas stabil marjinal!',
            points: 14,
            hint: 'Susun tabel Routh dalam variabel $K$, buat semua elemen kolom pertama $>0$, lalu substitusikan batas atas $K$ ke polinomial pembantu $A(s)$!',
            modelSolutionSteps: [
              {
                title: 'Susun Tabel Routh-Hurwitz dalam K',
                explanation: 'Hitung $b_1$ dan $c_1$ secara simbolik.',
                tex: '\\begin{array}{c|cc} s^3 & 1 & 2 \\\\ s^2 & 3 & K \\\\ s^1 & \\frac{6 - K}{3} & 0 \\\\ s^0 & K & 0 \\end{array}',
              },
              {
                title: 'Syarat Stabil Asimtotik (Kolom 1 > 0)',
                explanation: 'Kedua syarat harus dipenuhi serentak.',
                tex: '\\frac{6 - K}{3} > 0 \\implies K < 6, \\qquad \\text{dan} \\qquad K > 0 \\implies \\mathbf{0 < K < 6}',
              },
              {
                title: 'Frekuensi Osilasi pada Batas Stabil Marjinal (K = 6)',
                explanation: 'Saat $K=6$, baris $s^1$ menjadi nol; ambil polinomial pembantu dari baris $s^2$.',
                tex: 'A(s) = 3s^2 + 6 = 0 \\implies s^2 = -2 \\implies s = \\pm j\\sqrt{2} \\implies \\omega = \\sqrt{2} \\approx 1.414\\text{ rad/s}',
              },
            ],
            finalAnswer: 'Stabil asimtotik untuk 0 < K < 6; pada K = 6 stabil marjinal dengan ω = √2 rad/s',
            rubricChecks: [
              { id: 'pb-q2b-1', text: 'Tabel Routh dengan b₁ = (6 − K)/3 dan s⁰ = K benar', points: 5 },
              { id: 'pb-q2b-2', text: 'Rentang kestabilan 0 < K < 6 benar', points: 5 },
              { id: 'pb-q2b-3', text: 'Polinomial pembantu 3s² + 6 = 0 dan frekuensi osilasi ω = √2 rad/s benar', points: 4 },
            ],
            commonMistake: 'Hanya menulis $K < 6$ dan lupa batas bawah $K > 0$ dari baris $s^0$!',
          },
        ],
      },
      {
        id: 'pb-q3',
        number: 3,
        title: 'Jembatan Fourier, Penurunan Butterworth Orde-2 & Desain Analog Notch Filter',
        topicTag: 'Slide 8–9 • Fourier Bridge & Filter Analog',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Kerjakan tiga bagian analisis Fourier & perancangan filter analog berikut:',
        relatedModuleId: 'mod-8-analog-filters',
        relatedLab: 'laplace3d',
        subParts: [
          {
            label: 'a',
            prompt:
              'Sebuah sistem LTI memiliki respons impuls $h(t) = 2e^{-3t}u(t)$ dan menerima masukan $x(t) = e^{-t}u(t)$. Jelaskan apakah sistem bersifat kausal, lalu tentukan spektrum keluaran $Y(j\\omega)$ melalui **Jembatan Fourier**!',
            points: 10,
            hint: 'Kausal jika $h(t)=0$ untuk $t<0$; gunakan $\\mathcal{F}\\{e^{-at}u(t)\\} = \\frac{1}{a+j\\omega}$ dan $Y(j\\omega) = X(j\\omega)H(j\\omega)$.',
            modelSolutionSteps: [
              {
                title: 'Cek Kausalitas',
                explanation: 'Karena $u(t) = 0$ untuk $t < 0$, maka $h(t) = 0$ untuk $t < 0 \\implies$ sistem **kausal**.',
              },
              {
                title: 'Terapkan Jembatan Fourier (Konvolusi → Perkalian)',
                explanation: 'Transformasikan $x(t)$ dan $h(t)$ lalu kalikan.',
                tex: 'X(j\\omega) = \\frac{1}{1+j\\omega}, \\quad H(j\\omega) = \\frac{2}{3+j\\omega} \\implies Y(j\\omega) = \\frac{2}{(1+j\\omega)(3+j\\omega)}',
              },
            ],
            finalAnswer: 'Kausal (h(t)=0 untuk t<0); Y(jω) = 2 / [(1+jω)(3+jω)]',
            rubricChecks: [
              { id: 'pb-q3a-1', text: 'Alasan kausalitas h(t)=0 untuk t<0 benar', points: 3 },
              { id: 'pb-q3a-2', text: 'X(jω), H(jω), dan hasil perkalian Y(jω) benar', points: 7 },
            ],
            commonMistake: 'Mencoba menghitung integral konvolusi manual yang memakan waktu lama padahal soal meminta $Y(j\\omega)$ via Jembatan Fourier.',
          },
          {
            label: 'b',
            prompt:
              'Tinjau LPF orde-2 umum $H(s) = \\frac{\\omega_o^2}{s^2 + (\\omega_o/Q)s + \\omega_o^2}$. Buktikan mengapa **Filter Butterworth** memilih $Q = \\frac{1}{\\sqrt{2}} \\approx 0.707$ agar passband *maximally flat*, dan sebutkan kemiringan asimtotik stopband untuk LPF orde-2 dan HPF orde-2!',
            points: 13,
            hint: 'Substitusi $s=j\\omega$, hitung $|H(j\\omega)|^2$, kumpulkan suku $\\omega^2$, lalu buat koefisien $\\omega^2$ sama dengan $0$!',
            modelSolutionSteps: [
              {
                title: 'Hitung Kuadrat Magnitudo |H(jω)|²',
                explanation: 'Jabarkan penyebut kompleks $(\\omega_o^2 - \\omega^2) + j(\\omega_o\\omega/Q)$.',
                tex: '|H(j\\omega)|^2 = \\frac{\\omega_o^4}{(\\omega_o^2 - \\omega^2)^2 + \\frac{\\omega_o^2\\omega^2}{Q^2}} = \\frac{\\omega_o^4}{\\omega_o^4 + \\omega_o^2\\omega^2\\left(\\frac{1}{Q^2} - 2\\right) + \\omega^4}',
              },
              {
                title: 'Kondisi Maximally Flat & Kemiringan Roll-Off',
                explanation: 'Hilangkan suku pengganggu $\\omega^2$ agar tidak ada punuk resonansi maupun penurunan dini.',
                tex: '\\frac{1}{Q^2} - 2 = 0 \\implies Q = \\frac{1}{\\sqrt{2}} \\approx 0.707 \\\\ \\text{LPF Orde-2 } (\\omega \\gg \\omega_o): -40\\text{ dB/dekade}; \\quad \\text{HPF Orde-2 } (\\omega \\ll \\omega_o): +40\\text{ dB/dekade}',
              },
            ],
            finalAnswer: '1/Q² − 2 = 0 ⇒ Q = 1/√2 ≈ 0.707; LPF2: −40 dB/dec, HPF2: +40 dB/dec',
            rubricChecks: [
              { id: 'pb-q3b-1', text: 'Penjabaran |H(jω)|² hingga muncul faktor (1/Q² − 2) benar', points: 6 },
              { id: 'pb-q3b-2', text: 'Kesimpulan Q = 1/√2 ≈ 0.707 tepat', points: 3 },
              { id: 'pb-q3b-3', text: 'Kemiringan LPF orde-2 (−40 dB/dec) & HPF orde-2 (+40 dB/dec) tepat tanda', points: 4 },
            ],
            commonMistake: 'Lupa tanda positif ($+40\\text{ dB/dekade}$) pada stopband HPF orde-2.',
          },
          {
            label: 'c',
            prompt:
              'Analisis Analog Notch Filter $H(s) = \\frac{s^2 + 100^2}{s^2 + (100/Q)s + 100^2}$ dengan $Q = 10$: tentukan lokasi zero & pole pada bidang-$s$, hitung gain pada $\\omega = 0$, $\\omega = 100$, dan $\\omega \\to \\infty$, serta jelaskan peran $Q$ tinggi terhadap ketajaman takik!',
            points: 12,
            hint: 'Zero dari pembilang $s^2 + 10000 = 0$; Pole dari $s^2 + 10s + 10000 = 0$.',
            modelSolutionSteps: [
              {
                title: 'Lokasi Zero dan Pole di Bidang-s',
                explanation: 'Gunakan rumus kuadrat ABC untuk penyebut $s^2 + 10s + 10000 = 0$.',
                tex: '\\text{Zero: } s = \\pm j100 \\text{ (sumbu } j\\omega\\text{)} \\\\ \\text{Pole: } s = -5 \\pm j\\sqrt{10000 - 25} \\approx -5 \\pm j99.87 \\text{ (LHP sangat dekat } j\\omega\\text{)}',
              },
              {
                title: 'Gain Asimtotik & Peran Q Tinggi',
                explanation: 'Pole di LHP dekat zero membuat jarak ke pole cepat mengecil tepat di luar $\\omega_n$, menjaga gain $\\approx 1$.',
                tex: '|H(j0)| = 1\\;(0\\text{ dB}), \\quad |H(j100)| = 0\\;(-\\infty\\text{ dB}), \\quad \\lim_{\\omega\\to\\infty}|H(j\\omega)| = 1\\;(0\\text{ dB})',
              },
            ],
            finalAnswer: 'Zero ±j100, Pole −5 ± j99.87; Gain 1 (DC), 0 (ω=100), 1 (∞); Q tinggi = takik tajam',
            rubricChecks: [
              { id: 'pb-q3c-1', text: 'Zero ±j100 dan Pole −5 ± j99.87 (LHP dekat jω) benar', points: 5 },
              { id: 'pb-q3c-2', text: 'Evaluasi gain di ω=0, 100, ∞ benar', points: 4 },
              { id: 'pb-q3c-3', text: 'Penjelasan fisis jarak pole-zero terhadap ketajaman notch tepat', points: 3 },
            ],
            commonMistake: 'Meletakkan pole pada sumbu imajiner (tidak stabil) atau menulis gain DC = 0.',
          },
        ],
      },
    ],
  },
  {
    id: 'uas-paket-c',
    code: 'PAKET C',
    title: 'Simulasi UAS Tantangan Penuh — Sintesis Lintas Bab (Level Sulit)',
    subtitle: 'Bukti Kontradiksi & Non-Simetris eᴬᵗ + Routh Orde-4 + Sinc & BPF Cascade Bode',
    difficulty: 'Tantangan Penuh',
    durationMinutes: 60,
    totalPoints: 100,
    description:
      'Uji ketangguhan penuh menjelang hari-H: menggabungkan pembuktian formal kontradiksi eigenvalue, diagonalisasi matriks non-simetris ke H(s), tabel Routh-Hurwitz orde-4 yang mengecoh syarat perlu, serta perancangan & perhitungan Bode Band-Pass Filter (BPF) kaskade.',
    questions: [
      {
        id: 'pc-q1',
        number: 1,
        title: 'Bukti Kontradiksi Eigenvalue, Matriks Non-Simetris eᴬᵗ & Fungsi Alih H(s)',
        topicTag: 'Slide 4–6 • Bukti + State-Space → H(s)',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Diberikan sistem state-space SISO dengan matriks $A = \\begin{bmatrix}-1 & 2 \\\\ 0 & -3\\end{bmatrix}$, $B = \\begin{bmatrix}0 \\\\ 1\\end{bmatrix}$, $C = \\begin{bmatrix}1 & 0\\end{bmatrix}$, dan $D = 0$.',
        relatedModuleId: 'mod-4-solving-statespace',
        relatedLab: 'matrix',
        subParts: [
          {
            label: 'a',
            prompt:
              'Tuliskan **bukti melalui kontradiksi** mengapa syarat eksistensi eigenvector tak-nol pada $(A - \\lambda I)v = 0$ mewajibkan $\\det(A - \\lambda I) = 0$!',
            points: 8,
            hint: 'Mulai dengan asumsi: "Andaikan $(A - \\lambda I)$ non-singular sehingga punya invers..."',
            modelSolutionSteps: [
              {
                title: 'Asumsi Kontradiksi & Manipulasi Invers',
                explanation: 'Tunjukkan bahwa eksistensi invers memaksa $v = 0$.',
                tex: '\\text{Asumsi: } (A-\\lambda I) \\text{ non-singular} \\implies \\exists\\,(A-\\lambda I)^{-1} \\\\ (A-\\lambda I)^{-1}(A-\\lambda I)v = (A-\\lambda I)^{-1}\\mathbf{0} \\implies Iv = \\mathbf{0} \\implies v = \\mathbf{0}',
              },
              {
                title: 'Kontradiksi & Kesimpulan',
                explanation: 'Hasil $v=\\mathbf{0}$ bertentangan dengan definisi eigenvector ($v \\neq \\mathbf{0}$). Maka $(A-\\lambda I)$ wajib singular $\\implies \\det(A-\\lambda I)=0$.',
              },
            ],
            finalAnswer: 'Asumsi non-singular ⇒ v = 0 (kontradiksi v ≠ 0) ⇒ wajib singular ⇒ det(A−λI)=0',
            rubricChecks: [
              { id: 'pc-q1a-1', text: 'Menyatakan asumsi awal (A − λI) non-singular / memiliki invers', points: 3 },
              { id: 'pc-q1a-2', text: 'Penurunan aljabar hingga v = 0, kontradiksi dengan v ≠ 0, dan kesimpulan det = 0', points: 5 },
            ],
            commonMistake: 'Hanya menuliskan rumus $\\det(A-\\lambda I)=0$ tanpa menjelaskan alur kontradiksinya.',
          },
          {
            label: 'b',
            prompt:
              'Cari eigenvalue, eigenvector, dan matriks eksponensial $e^{At} = P e^{Dt} P^{-1}$ untuk matriks $A$ di atas. Verifikasi bahwa $e^{A\\cdot 0} = I$!',
            points: 15,
            hint: 'Karena $A$ segitiga atas, eigenvalue-nya langsung terlihat pada diagonal utamanya ($-1$ dan $-3$)!',
            modelSolutionSteps: [
              {
                title: 'Eigenvalue & Eigenvector',
                explanation: '$\\det(A-\\lambda I) = (-1-\\lambda)(-3-\\lambda) = 0 \\implies \\lambda_1 = -1,\\; \\lambda_2 = -3$.',
                tex: '\\lambda_1 = -1: \\begin{bmatrix}0 & 2 \\\\ 0 & -2\\end{bmatrix}v_1=0 \\implies v_1=\\begin{bmatrix}1\\\\0\\end{bmatrix}; \\quad \\lambda_2 = -3: \\begin{bmatrix}2 & 2 \\\\ 0 & 0\\end{bmatrix}v_2=0 \\implies v_2=\\begin{bmatrix}1\\\\-1\\end{bmatrix}',
              },
              {
                title: 'P, P⁻¹, dan eᴬᵗ = P eᴰᵗ P⁻¹',
                explanation: 'Uniknya $P^{-1} = P$ karena $\\det(P) = -1$ dan $\\text{adj}(P) = -P$!',
                tex: 'P = P^{-1} = \\begin{bmatrix}1 & 1 \\\\ 0 & -1\\end{bmatrix} \\implies e^{At} = \\begin{bmatrix}1 & 1 \\\\ 0 & -1\\end{bmatrix}\\begin{bmatrix}e^{-t} & 0 \\\\ 0 & e^{-3t}\\end{bmatrix}\\begin{bmatrix}1 & 1 \\\\ 0 & -1\\end{bmatrix} = \\begin{bmatrix}e^{-t} & e^{-t}-e^{-3t} \\\\ 0 & e^{-3t}\\end{bmatrix}',
              },
              {
                title: 'Verifikasi t = 0',
                explanation: 'Substitusi $t=0$: $e^0=1$ dan $1-1=0$, sehingga $e^{A\\cdot 0} = \\begin{bmatrix}1 & 0 \\\\ 0 & 1\\end{bmatrix} = I$ ✓!',
              },
            ],
            finalAnswer: 'λ₁=−1, λ₂=−3; eᴬᵗ = [[e⁻ᵗ, e⁻ᵗ−e⁻³ᵗ], [0, e⁻³ᵗ]]',
            rubricChecks: [
              { id: 'pc-q1b-1', text: 'Eigenvalue −1, −3 dan eigenvector [1,0]ᵀ, [1,−1]ᵀ benar', points: 5 },
              { id: 'pc-q1b-2', text: 'Matriks P, P⁻¹, dan perkalian eᴬᵗ = [[e⁻ᵗ, e⁻ᵗ−e⁻³ᵗ], [0, e⁻³ᵗ]] benar', points: 7 },
              { id: 'pc-q1b-3', text: 'Verifikasi e^(A·0) = I dilakukan dengan benar', points: 3 },
            ],
            commonMistake: 'Lupa tanda minus pada invers $P^{-1}$ sehingga elemen $(1,2)$ menjadi $e^{-t}+e^{-3t}$ (gagal cek $t=0$!).',
          },
          {
            label: 'c',
            prompt:
              'Hitung Fungsi Alih $H(s) = C(sI - A)^{-1}B + D$ dan verifikasi bahwa pole-nya sama dengan eigenvalue matriks $A$!',
            points: 12,
            hint: 'Tulis $(sI-A) = \\begin{bmatrix}s+1 & -2 \\\\ 0 & s+3\\end{bmatrix}$, inverskan dengan rumus $2\\times 2$, lalu kalikan $C(\\dots)B$.',
            modelSolutionSteps: [
              {
                title: 'Hitung (sI − A)⁻¹',
                explanation: 'Determinan $\\det(sI-A) = (s+1)(s+3)$.',
                tex: '(sI - A)^{-1} = \\frac{1}{(s+1)(s+3)}\\begin{bmatrix}s+3 & 2 \\\\ 0 & s+1\\end{bmatrix}',
              },
              {
                title: 'Kalikan C(sI − A)⁻¹B',
                explanation: '$C=[1,0]$ mengambil baris 1, dan $B=[0,1]^T$ mengambil kolom 2 — yaitu elemen $(1,2)$!',
                tex: 'H(s) = \\begin{bmatrix}1 & 0\\end{bmatrix}\\frac{1}{(s+1)(s+3)}\\begin{bmatrix}s+3 & 2 \\\\ 0 & s+1\\end{bmatrix}\\begin{bmatrix}0 \\\\ 1\\end{bmatrix} = \\frac{2}{(s+1)(s+3)}',
              },
            ],
            finalAnswer: 'H(s) = 2 / [(s+1)(s+3)], pole di s = −1 dan s = −3 (identik dengan eigenvalue A!)',
            rubricChecks: [
              { id: 'pc-q1c-1', text: 'Matriks (sI − A) dan inversnya tepat', points: 6 },
              { id: 'pc-q1c-2', text: 'H(s) = 2/[(s+1)(s+3)] dan konfirmasi kesetaraan pole = eigenvalue tepat', points: 6 },
            ],
            commonMistake: 'Salah tanda pada elemen $(1,2)$ dari $(sI-A)$ (seharusnya $-2$, bukan $+2$, karena $sI - A$!).',
          },
        ],
      },
      {
        id: 'pc-q2',
        number: 2,
        title: 'Perbandingan Laplace vs Variation of Parameters & Routh-Hurwitz Orde-4',
        topicTag: 'Slide 5–7 • Dualitas Metode & Routh Orde-4',
        recommendedMinutes: 20,
        totalPoints: 30,
        stem: 'Kerjakan dua analisis domain waktu/Laplace dan kestabilan polinomial orde-4 berikut:',
        relatedModuleId: 'mod-6-stability-routh',
        relatedLab: 'routh',
        subParts: [
          {
            label: 'a',
            prompt:
              'Selesaikan ODE $\\dot{y}(t) + 2y(t) = 4u(t)$ (dengan $u(t)$ step satuan dan $y(0) = 3$) menggunakan **Transformasi Laplace**, lalu **verifikasi hasilnya** dengan rumus **Variation of Parameters**!',
            points: 14,
            hint: 'Keduanya wajib menghasilkan $y(t) = 2 + e^{-2t}$!',
            modelSolutionSteps: [
              {
                title: 'Metode 1: Transformasi Laplace & PFE',
                explanation: 'Transformasikan dengan $y(0)=3$ dan $\\mathcal{L}\\{4u(t)\\} = 4/s$.',
                tex: '(sY - 3) + 2Y = \\frac{4}{s} \\implies Y(s) = \\frac{3}{s+2} + \\frac{4}{s(s+2)} = \\frac{3}{s+2} + \\frac{2}{s} - \\frac{2}{s+2} = \\frac{2}{s} + \\frac{1}{s+2} \\implies y(t) = 2 + e^{-2t}',
              },
              {
                title: 'Metode 2: Verifikasi via Variation of Parameters',
                explanation: 'Tulis $\\dot{y} = -2y + 4u(t)$ ($A=-2, B=4$).',
                tex: 'y(t) = e^{-2t}(3) + \\int_0^t e^{-2(t-\\tau)}(4)\\,d\\tau = 3e^{-2t} + 2(1 - e^{-2t}) = 2 + e^{-2t} \\;(\\text{Identik ✓})',
              },
            ],
            finalAnswer: 'y(t) = 2 + e⁻²ᵗ (terbukti identik di kedua metode)',
            rubricChecks: [
              { id: 'pc-q2a-1', text: 'Penyelesaian Laplace & PFE menghasilkan y(t) = 2 + e⁻²ᵗ', points: 8 },
              { id: 'pc-q2a-2', text: 'Verifikasi Variation of Parameters lengkap dan identik', points: 6 },
            ],
            commonMistake: 'Lupa memasukkan suku kondisi awal $-y(0) = -3$ saat mentransformasi $\\dot{y}(t)$.',
          },
          {
            label: 'b',
            prompt:
              'Selidiki kestabilan polinomial orde-4: $D(s) = s^4 + 2s^3 + 3s^2 + 4s + 5 = 0$ menggunakan **Tabel Routh-Hurwitz**. Tentukan tepat berapa pole yang berada di RHP, dan jelaskan mengapa soal ini membuktikan bahwa syarat perlu saja tidak cukup!',
            points: 16,
            hint: 'Hati-hati pada baris $s^2$ dan $s^1$: akan muncul elemen negatif di kolom pertama!',
            modelSolutionSteps: [
              {
                title: 'Susun Larik Routh Orde-4',
                explanation: 'Semua koefisien $(1, 2, 3, 4, 5)$ positif sehingga syarat perlu lolos. Hitung baris $s^2, s^1, s^0$.',
                tex: '\\begin{array}{c|ccc} s^4 & 1 & 3 & 5 \\\\ s^3 & 2 & 4 & 0 \\\\ s^2 & b_1=\\frac{2(3)-1(4)}{2}=1 & b_2=\\frac{2(5)-1(0)}{2}=5 & 0 \\\\ s^1 & c_1=\\frac{1(4)-2(5)}{1}=-6 & 0 & 0 \\\\ s^0 & d_1=\\frac{(-6)(5)-1(0)}{-6}=5 & 0 & 0 \\end{array}',
              },
              {
                title: 'Hitung Perubahan Tanda Kolom Pertama',
                explanation: 'Kolom pertama adalah $[+1, +2, +1, -6, +5]$. Terdapat perubahan tanda $+1 \\to -6$ dan $-6 \\to +5$.',
                tex: '\\text{Jumlah perubahan tanda} = 2 \\implies \\textbf{2 pole di RHP} \\implies \\textbf{TIDAK STABIL!}',
              },
            ],
            finalAnswer: 'Kolom 1 = [1, 2, 1, −6, 5] ⇒ 2 perubahan tanda ⇒ 2 pole RHP (Tidak Stabil)',
            rubricChecks: [
              { id: 'pc-q2b-1', text: 'Baris s² (b₁=1, b₂=5) benar', points: 5 },
              { id: 'pc-q2b-2', text: 'Baris s¹ (c₁=−6) dan s⁰ (d₁=5) benar', points: 5 },
              { id: 'pc-q2b-3', text: 'Identifikasi 2 perubahan tanda = 2 pole RHP (Tidak Stabil) + penjelasan syarat perlu benar', points: 6 },
            ],
            commonMistake: 'Menulis $d_1 = -5$ (lupa membagi oleh $c_1 = -6$, sehingga tanda minus saling menghilangkan) atau salah menghitung jumlah perubahan tanda sebagai 1 (harusnya 2!).',
          },
        ],
      },
      {
        id: 'pc-q3',
        number: 3,
        title: 'Spektrum Fourier (Sinc) & Perancangan Bode Plot Band-Pass Filter Kaskade',
        topicTag: 'Slide 8–10A • CTFT Sinc & BPF Cascade Bode',
        recommendedMinutes: 20,
        totalPoints: 35,
        stem: 'Kerjakan dua bagian mendalam mengenai spektrum Fourier dan Bode Plot filter pita-tengah (BPF):',
        relatedModuleId: 'mod-8-analog-filters',
        relatedLab: 'laplace3d',
        subParts: [
          {
            label: 'a',
            prompt:
              'Diberikan $f(t) = 5 + 2\\cos(\\omega_0 t) - 3\\sin(3\\omega_0 t)$. Identifikasi koefisien Deret Fourier tak-nolnya! Lalu jelaskan apa yang terjadi pada spektrum garis saat periode $T \\to \\infty$ (CTFT pulsa persegi menghasilkan fungsi $\\text{sinc}$), serta **makna fisik lobus negatif** pada raw CTFT!',
            points: 13,
            hint: 'Cocokkan suku demi suku ($a_0, a_1, b_3$); ingat $\\Delta\\omega = 2\\pi/T \\to 0$ dan $-A = A e^{j\\pi} = A\\angle 180^\\circ$.',
            modelSolutionSteps: [
              {
                title: 'Identifikasi Koefisien Deret Fourier',
                explanation: 'Langsung dari ortogonalitas bentuk standar $a_0 + \\sum [a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)]$.',
                tex: 'a_0 = 5, \\quad a_1 = 2, \\quad b_3 = -3 \\quad (\\text{koefisien lainnya} = 0)',
              },
              {
                title: 'Transisi T → ∞ (FS → CTFT) & Makna Lobus Negatif Sinc',
                explanation: 'Saat $T\\to\\infty$, jarak harmonik $\\Delta\\omega = 2\\pi/T \\to 0$ sehingga garis diskrit menyatu menjadi spektrum kontinu CTFT. Untuk pulsa $|t|<1$, $F(\\omega) = \\frac{2\\sin\\omega}{\\omega}$. Lobus bernilai negatif **bukan energi negatif**, melainkan menunjukkan **inversi/pergeseran fasa sebesar $180^\\circ$** ($-A = A\\angle 180^\\circ$).',
              },
            ],
            finalAnswer: 'a₀=5, a₁=2, b₃=−3; T→∞ ⇒ spektrum kontinu CTFT; lobus negatif = pergeseran fasa 180°',
            rubricChecks: [
              { id: 'pc-q3a-1', text: 'Koefisien a₀=5, a₁=2, b₃=−3 benar', points: 4 },
              { id: 'pc-q3a-2', text: 'Penjelasan Δω = 2π/T → 0 (spektrum garis → kontinu CTFT) tepat', points: 4 },
              { id: 'pc-q3a-3', text: 'Makna fisik lobus negatif = pergeseran/inversi fasa 180° (bukan energi negatif) tepat', points: 5 },
            ],
            commonMistake: 'Menyebut lobus negatif sebagai "energi negatif" atau "error aliasing".',
          },
          {
            label: 'b',
            prompt:
              'Rancang **Band-Pass Filter (BPF)** dengan meng-kaskade HPF orde-1 ($\\omega_1 = 10\\text{ rad/s}$) dan LPF orde-1 ($\\omega_2 = 1000\\text{ rad/s}$). Tulis $H_{\\text{BPF}}(s)$, hitung magnitudo (dB) dan fase pada $\\omega = 10$, $\\omega = 100$, dan $\\omega = 1000\\text{ rad/s}$, lalu jabarkan kemiringan asimtotik Plot Bode-nya di 3 daerah frekuensi!',
            points: 22,
            hint: '$H_{\\text{BPF}}(s) = \\frac{s}{s+10}\\cdot\\frac{1000}{s+1000}$. Perhatikan di pusat geometris $\\omega = \\sqrt{10\\times 1000} = 100\\text{ rad/s}$, fasenya tepat $0^\\circ$!',
            modelSolutionSteps: [
              {
                title: 'Fungsi Alih Kaskade BPF',
                explanation: 'Syarat $\\omega_1 = 10 < \\omega_2 = 1000$ terpenuhi. Kalikan kedua fungsi alih.',
                tex: 'H_{\\text{BPF}}(s) = \\left(\\frac{s}{s+10}\\right)\\left(\\frac{1000}{s+1000}\\right) = \\frac{1000s}{(s+10)(s+1000)}',
              },
              {
                title: 'Evaluasi Polar di ω = 10, 100, dan 1000 rad/s',
                explanation: 'Substitusikan $s = j\\omega$ dan hitung magnitudo + sudut fase.',
                tex: '\\omega=10: \\;|H| \\approx \\frac{1}{\\sqrt{2}} \\;(-3.01\\text{ dB}), \\quad \\angle H = 90^\\circ - 45^\\circ - 0.57^\\circ \\approx +44.4^\\circ \\\\ \\omega=100: \\;|H| = \\frac{100}{101} \\approx 0.990 \\;(-0.09\\text{ dB} \\approx 0\\text{ dB}), \\quad \\angle H = 90^\\circ - 84.29^\\circ - 5.71^\\circ = 0^\\circ \\\\ \\omega=1000: \\;|H| \\approx \\frac{1}{\\sqrt{2}} \\;(-3.01\\text{ dB}), \\quad \\angle H = 90^\\circ - 89.43^\\circ - 45^\\circ \\approx -44.4^\\circ',
              },
              {
                title: 'Kemiringan Asimtotik Plot Bode di 3 Daerah',
                explanation: 'Gabungkan zero di $s=0$ ($+20\\text{ dB/dec}$) dengan dua pole di $\\omega=10$ dan $\\omega=1000$.',
                tex: '\\omega < 10: +20\\text{ dB/dekade} \\;(\\text{fase } \\to +90^\\circ) \\\\ 10 < \\omega < 1000: 0\\text{ dB/dekade} \\;(\\text{passband } \\approx 0\\text{ dB, fase } 0^\\circ \\text{ di } \\omega=100) \\\\ \\omega > 1000: -20\\text{ dB/dekade} \\;(\\text{fase } \\to -90^\\circ)',
              },
            ],
            finalAnswer: 'H_BPF(s) = 1000s/[(s+10)(s+1000)]; −3 dB di ω=10 & 1000, 0 dB & 0° di ω=100; slope +20 / 0 / −20 dB/dec',
            rubricChecks: [
              { id: 'pc-q3b-1', text: 'Fungsi alih kaskade H_BPF(s) = 1000s / [(s+10)(s+1000)] benar', points: 6 },
              { id: 'pc-q3b-2', text: 'Perhitungan magnitudo & fase pada ω = 10, 100 (0 dB, 0°), dan 1000 benar', points: 10 },
              { id: 'pc-q3b-3', text: 'Deskripsi Bode 3 daerah (+20, 0, −20 dB/dec dan fase +90° → 0° → −90°) lengkap', points: 6 },
            ],
            commonMistake: 'Menjumlahkan $H_{\\text{HPF}} + H_{\\text{LPF}}$ padahal kaskade (seri) adalah **perkalian** fungsi alih!',
          },
        ],
      },
    ],
  },
];
