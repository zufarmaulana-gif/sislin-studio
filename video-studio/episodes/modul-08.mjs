import {
  C,
  lerp,
  smooth,
  smoother,
  subP,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawNextPreviewCard,
  drawSPlane,
  drawBodePlot,
  drawFunctionPlot,
  drawButterflyFFT,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-08',
  moduleId: 'mod-8-analog-filters',
  number: 8,
  title: 'Perancangan Filter Analog & Butterworth',
  subtitle: '4 arketipe filter (LPF, HPF, BPF, Notch), aturan roll-off −20N dB/dekade, dan Q = 1/√2',
  language: 'id',
  formulas: {
    butterworth: {
      tex: 'H(s) = \\frac{\\omega_c^2}{s^2 + \\textcolor{#F7D046}{\\sqrt{2}}\\,\\omega_c s + \\omega_c^2}, \\qquad \\textcolor{#F7D046}{Q = \\frac{1}{\\sqrt{2}} \\approx 0.707}',
      fontSize: 30,
    },
    bpfFormula: {
      tex: 'H_{\\text{BPF}}(s) = \\underbrace{\\left(\\frac{s}{s+\\omega_1}\\right)}_{\\text{HPF}} \\cdot \\underbrace{\\left(\\frac{\\omega_2}{s+\\omega_2}\\right)}_{\\text{LPF}}, \\qquad \\textcolor{#83C167}{\\omega_1 < \\omega_2}',
      fontSize: 28,
    },
    notchMaster: {
      tex: 'H_{\\text{Notch}}(s) = \\frac{s^2 + \\omega_n^2}{s^2 + \\frac{\\omega_n}{\\textcolor{#F7D046}{Q}}s + \\omega_n^2}, \\qquad z = \\textcolor{#58C4DD}{\\pm j\\omega_n}, \\quad BW = \\frac{\\omega_n}{Q}',
      fontSize: 28,
    },
    caseNotchSpec: {
      tex: 'f_n = 60\\text{ Hz} \\implies \\omega_n = 2\\pi(60) \\approx \\textcolor{#58C4DD}{377\\text{ rad/s}}',
      fontSize: 28,
    },
    caseNotchQ1: {
      tex: 'Q = 1 \\implies BW = \\frac{60}{1} = \\textcolor{#FC6255}{60\\text{ Hz}} \\;(\\text{terlalu lebar, memakan sinyal!})',
      fontSize: 25,
    },
    caseNotchQ10: {
      tex: 'Q = 10 \\implies BW = \\frac{60}{10} = \\textcolor{#83C167}{6\\text{ Hz}}, \\; p \\approx -18.85 \\pm j376.5',
      fontSize: 25,
    },
    caseNotchAtWn: {
      tex: 'H(j\\omega_n) = \\frac{(j\\omega_n)^2 + \\omega_n^2}{\\text{penyebut}} = \\frac{-\\omega_n^2 + \\omega_n^2}{\\text{penyebut}} = \\textcolor{#F7D046}{0}\\;(-\\infty\\text{ dB!})',
      fontSize: 25,
    },
  },
  scenes: [
    {
      id: 'intro',
      hideHeader: true,
      minDuration: 4.8,
      musicMood: 'swell',
      draw(ctx, { W, H, p, episode }) {
        drawSislinIrisIntro(ctx, W, H, p, episode.number, episode.title);
      },
    },
    {
      id: 'quote',
      hideHeader: true,
      minDuration: 9.2,
      musicMood: 'swell',
      narration: 'Filter analog adalah pemahat tak kasat mata: ia mempertahankan informasi berharga dan melenyapkan kebisingan sebelum merusak sinyal.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Merancang filter adalah seni ' },
              { text: 'memahat frekuensi', color: C.CYAN },
              { text: '—' },
            ],
            [
              { text: 'menyimpan ' },
              { text: 'melodi', color: C.GREEN },
              { text: ' dan membuang ' },
              { text: 'derau', color: C.RED },
              { text: '.”' },
            ],
          ],
          author: 'Seni Perancangan Filter Analog',
        });
      },
    },
    {
      id: 'four_archetypes',
      chapter: '01 · Empat Arketipe Filter Analog',
      narration:
        'Seluruh dunia pengolahan sinyal analog berdiri di atas empat bentuk filter utama. Pertama, Low-Pass Filter meloloskan frekuensi rendah dan membuang derau tajam berfrekuensi tinggi. Kedua, High-Pass Filter justru memblokir komponen DC lambat dan meloloskan perubahan cepat. Ketiga, Band-Pass Filter adalah kaskade High-Pass dan Low-Pass yang membuka jendela khusus untuk satu pita frekuensi saja—seperti pemilih stasiun radio! Dan keempat, Notch Filter atau Band-Stop adalah kebalikannya: meloloskan hampir seluruh spektrum, kecuali satu frekuensi pengganggu spesifik yang langsung dibabat habis hingga nol.',
      draw(ctx, { W, H, p }) {
        const cards = [
          {
            title: '1 · Low-Pass (LPF)',
            sub: 'Lolos rendah, redam derau tinggi',
            col: C.CYAN,
            fn: (x) => 1 / Math.hypot(1, Math.pow(x / 2.2, 2)),
          },
          {
            title: '2 · High-Pass (HPF)',
            sub: 'Blokir DC, lolos frekuensi tinggi',
            col: C.GREEN,
            fn: (x) => (x * x) / Math.hypot(2.2 * 2.2, x * x),
          },
          {
            title: '3 · Band-Pass (BPF)',
            sub: 'Kaskade HPF · LPF (ω₁ < ω₂)',
            col: C.YELLOW,
            fn: (x) => (x / Math.hypot(1.2, x)) * (3.8 / Math.hypot(3.8, x)) * 1.35,
          },
          {
            title: '4 · Notch / Band-Stop',
            sub: 'Bedah presisi buang 1 frekuensi bising',
            col: C.PINK,
            fn: (x) => Math.abs(x * x - 6.25) / Math.hypot(x * x - 6.25, 0.9 * x),
          },
        ];

        const cw = 570;
        const ch = 266;
        const gapX = 32;
        const gapY = 24;
        const sx = (W - (cw * 2 + gapX)) / 2;
        const sy = 76;

        cards.forEach((c, idx) => {
          const colIdx = idx % 2;
          const rowIdx = Math.floor(idx / 2);
          const x = sx + colIdx * (cw + gapX);
          const y = sy + rowIdx * (ch + gapY);
          const lp = smooth(subP(p, idx * 0.20, idx * 0.20 + 0.32));
          drawFunctionPlot(
            ctx,
            { x, y, w: cw, h: ch },
            [{ fn: c.fn, color: c.col, progress: lp, width: 3.4, fill: 'rgba(255,255,255,0.05)' }],
            { xRange: [0.05, 6], yRange: [0, 1.2], xLabel: 'ω', yLabel: '|H|', title: `${c.title}  —  ${c.sub}`, alpha: lp }
          );
        });
      },
    },
    {
      id: 'butterworth_q',
      chapter: '02 · Rahasia Butterworth (Q = 1/√2) & Roll-Off',
      narration:
        'Kini perhatikan efek Faktor Kualitas Q pada Low-Pass Filter orde-dua di sebelah kiri! Semakin tinggi orde N suatu filter, lereng penurunannya semakin curam tepat minus dua puluh dikali N desibel per dekade. Namun pada orde dua, kurva sangat sensitif terhadap Q: jika Q terlalu besar, muncul benjolan resonansi tinggi yang merusak suara! Jika Q terlalu kecil, transisinya melandai lesu. Stephen Butterworth menurunkan satu titik ajaib paling rata secara matematis—Maximally Flat—tepat ketika Q sama dengan satu per akar dua, atau sekitar nol koma tujuh nol tujuh! Amati bagaimana kurva kuning duduk rata sempurna di nol desibel lalu menekuk mulus tepat di minus tiga desibel tanpa benjolan sedikit pun.',
      draw(ctx, { W, H, p, sprites }) {
        // Animate Q sweeping across 0.4 -> 0.707 (Butterworth!) -> 3.0 -> settling back at 0.707!
        const qVal =
          p < 0.45
            ? lerp(3.2, 0.707, smoother(subP(p, 0.08, 0.42)))
            : p < 0.72
              ? lerp(0.707, 0.35, smoother(subP(p, 0.46, 0.68)))
              : lerp(0.35, 0.707, smoother(subP(p, 0.72, 0.92)));

        const isButter = Math.abs(qVal - 0.707) < 0.08;

        drawBodePlot(
          ctx,
          { x: 52, y: 74, w: 660, h: 556 },
          (w) => {
            const den = Math.hypot(1 - w * w, w / qVal);
            return -20 * Math.log10(Math.max(0.01, den));
          },
          (w) => (-Math.atan2(w / qVal, 1 - w * w) * 180) / Math.PI,
          { magRange: [-45, 14], cutoffW: 1 }
        );

        const rx = 738;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 74, rw, 556, { fill: 'rgba(10,14,23,0.92)', stroke: isButter ? C.YELLOW : C.CYAN, lineWidth: isButter ? 2.4 : 1.5, radius: 14 });
        drawSerif(ctx, 'Filter Butterworth Orde-2', rx + rw / 2, 118, { size: 25, color: C.YELLOW, weight: 'bold' });
        drawSerif(ctx, `Q saat ini = ${qVal.toFixed(3)}`, rx + rw / 2, 178, {
          size: 32,
          color: isButter ? C.GREEN : qVal > 1.2 ? C.RED : C.CYAN,
          weight: 'bold',
        });
        drawSerif(
          ctx,
          isButter ? 'MAXIMALLY FLAT (Q = 1/√2)!' : qVal > 1.2 ? 'Resonant Peaking (Q terlalu tinggi!)' : 'Terlalu Redam (Transisi lambat)',
          rx + rw / 2,
          224,
          { size: 18, color: isButter ? C.GREEN : C.MUTED, italic: true }
        );

        drawSprite(ctx, sprites.butterworth, rx + rw / 2, 340, { maxWidth: rw - 32, reveal: subP(p, 0.30, 0.65) });

        drawCard(ctx, rx + 24, 440, rw - 48, 152, { fill: 'rgba(88,196,221,0.08)', stroke: C.BORDER, radius: 10 });
        drawSerif(ctx, 'Aturan Kemiringan Roll-Off Orde-N:', rx + rw / 2, 474, { size: 18, color: C.CYAN, weight: 'bold' });
        drawSerif(ctx, '• Orde 1 → −20 dB / dekade', rx + 42, 514, { size: 18, color: C.WHITE, align: 'left' });
        drawSerif(ctx, '• Orde 2 → −40 dB / dekade', rx + 42, 544, { size: 18, color: C.YELLOW, align: 'left' });
        drawSerif(ctx, '• Orde N → −20N dB / dekade', rx + 42, 574, { size: 18, color: C.GREEN, align: 'left' });
      },
    },
    {
      id: 'pause_notch_geometry',
      chapter: '03 · Geometri Pole-Zero Notch Filter',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: lihat bagaimana Zero di ±jωn dan Pole tepat di belakangnya memahat jurang super tajam...',
      postPad: 2.3,
      narration:
        'Sekarang lihat salah satu trik pole-zero paling cerdik dalam teknik elektro: Analog Notch Filter! Untuk melenyapkan dengung listrik enam puluh Hertz secara total, kita menanam sepasang Zero berwarna biru tepat di atas sumbu imajiner plus minus j omega n. Zero ini menarik magnitudo jatuh tepat ke nol! Tetapi bila hanya ada zero, frekuensi lain ikut tertarik turun. Maka kita menanam sepasang Pole berwarna merah tepat di belakang zero di sisi kiri! Di semua frekuensi jauh, pole dan zero saling meniadakan sehingga penguatan kembali datar satu; namun tepat di omega n, kita jatuh ke jurang sedalam minus tak hingga desibel! Semakin besar Q, semakin dekat pole ke zero, semakin tajam jarum pemotongnya. Berhenti sejenak dan bayangkan tarian pole dan zero ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 70, W - 112, 108, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, radius: 12 });
        drawSprite(ctx, sprites.notchMaster, W / 2, 124, { maxWidth: W - 160, reveal: subP(p, 0.04, 0.36) });

        // Animate poles gliding closer behind zeros at ±j2 as Q grows from 1 -> 8!
        const Q = lerp(1.0, 8.0, smoother(subP(p, 0.26, 0.80)));
        const sigmaP = -2 / (2 * Q);
        const wd = Math.sqrt(Math.max(0.1, 4 - sigmaP * sigmaP));

        drawSPlane(ctx, 320, 424, 62, {
          range: 3.1,
          zeros: [
            { re: 0, im: 2, label: '+jωn' },
            { re: 0, im: -2, label: '−jωn' },
          ],
          poles: [
            { re: sigmaP, im: wd, label: `Pole (Q=${Q.toFixed(1)})`, labelSide: 'left' },
            { re: sigmaP, im: -wd },
          ],
          highlightJOmega: true,
        });

        drawBodePlot(
          ctx,
          { x: 610, y: 204, w: 610, h: 422 },
          (w) => {
            const num = Math.abs(4 - w * w);
            const den = Math.hypot(4 - w * w, (2 / Q) * w);
            return 20 * Math.log10(Math.max(0.005, num / den));
          },
          (w) => (Math.atan2((2 / Q) * w, 4 - w * w) * -180) / Math.PI,
          { wMin: 0.2, wMax: 20, magRange: [-46, 6], cutoffW: 2 }
        );
      },
    },
    {
      id: 'case_notch60',
      chapter: '04 · Studi Kasus: Filter Notch Dengung Listrik 60 Hz',
      narration:
        'Mari kita hitung studi kasus klasik rekaman EKG medis atau audio yang terganggu dengung listrik jala-jala enam puluh Hertz! Pertama, konversikan frekuensi ke radian per detik: omega n sama dengan dua pi kali enam puluh, sekitar tiga ratus tujuh puluh tujuh radian per detik. Sekarang bandingkan dua pilihan faktor kualitas Q! Jika kita memilih Q sama dengan satu, bandwidth jurangnya menjadi enam puluh dibagi satu sama dengan enam puluh Hertz—terlalu lebar hingga ikut memotong sinyal detak jantung yang sehat! Sebaliknya, jika kita tingkatkan Q menjadi sepuluh, bandwidth menyempit tajam menjadi hanya enam Hertz saja! Dan terbukti saat j omega n disubstitusikan ke pembilang, minus omega n kuadrat tambah omega n kuadrat langsung bernilai tepat nol—dengung enam puluh Hertz lenyap seratus persen!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Compare wide Q=1 (red dashed) vs surgical Q=10 (green solid) around 60 Hz!
        drawFunctionPlot(
          ctx,
          { x: 52, y: 80, w: 516, h: 552 },
          [
            {
              fn: (f) => Math.abs(3600 - f * f) / Math.hypot(3600 - f * f, (60 / 1) * f),
              color: C.RED,
              dashed: true,
              progress: smooth(subP(p, 0.24, 0.56)),
              width: 2.8,
            },
            {
              fn: (f) => Math.abs(3600 - f * f) / Math.hypot(3600 - f * f, (60 / 10) * f),
              color: C.GREEN,
              progress: smooth(subP(p, 0.50, 0.88)),
              width: 3.6,
            },
          ],
          {
            xRange: [10, 120],
            yRange: [0, 1.15],
            xLabel: 'Frekuensi f (Hz)',
            yLabel: '|H(f)|',
            title: 'Notch 60 Hz:  Q=1 Lebar [merah]  vs  Q=10 Tajam [hijau]',
          }
        );

        drawStepList(
          ctx,
          { x: 592, y: 80, w: W - 644, h: 552 },
          [
            { label: 'DIKETAHUI · Konversi ke Radian/Detik', spriteKey: 'caseNotchSpec', color: C.CYAN, scale: 0.80 },
            { label: '1 · Evaluasi Q = 1 (BW = 60 Hz)', spriteKey: 'caseNotchQ1', color: C.RED, scale: 0.76 },
            { label: '2 · Evaluasi Q = 10 (Bedah Presisi BW = 6 Hz)', spriteKey: 'caseNotchQ10', color: C.GREEN, scale: 0.76 },
            { label: '3 · Bukti Redaman Total pada f = 60 Hz', spriteKey: 'caseNotchAtWn', color: C.YELLOW, scale: 0.76 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Analisis Notch Filter 60 Hz' }
        );
      },
    },
    {
      id: 'takeaway_bpf',
      chapter: '05 · Desain Band-Pass & Jebakan Klasik Filter',
      narration:
        'Sebagai penutup Bab Delapan, ingat dua catatan tajam untuk ujian. Pertama, saat merancang Band-Pass Filter dengan menggabungkan High-Pass di omega satu dan Low-Pass di omega dua, syarat mutlaknya omega satu HARUS lebih kecil daripada omega dua! Bila terbalik, keduanya saling menutup sehingga tidak ada satu frekuensi pun yang bisa lewat. Kedua, jangan tertukar hubungan Q dan rasio redaman zeta: Q sama dengan satu dibagi dua zeta, jadi Q besar berarti redaman kecil dan resonansi semakin tajam!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 72, 78, W - 144, 152, { fill: 'rgba(10,14,23,0.92)', stroke: C.GREEN, radius: 14 });
        drawSprite(ctx, sprites.bpfFormula, W / 2, 154, { maxWidth: W - 200, reveal: subP(p, 0.06, 0.40) });

        const a2 = smooth(subP(p, 0.36, 0.72));
        drawCard(ctx, 72, 266, W - 144, 330, { fill: 'rgba(252,98,85,0.07)', stroke: C.RED, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Checklist Anti-Jebakan Perancangan Filter Analog', 112, 314, { size: 24, color: C.RED, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• Band-Pass Cascade: WAJIB ω₁ (HPF) < ω₂ (LPF) agar jendela terbuka.', 112, 376, { size: 21, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Hubungan Redaman:  ζ = 1 / (2Q)   →   Butterworth Q = 0.707 ↔ ζ = 0.707.', 112, 434, { size: 21, color: C.YELLOW, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Menggandakan orde filter dari N=1 ke N=2 melipatgandakan roll-off: −20 → −40 dB/dekade.', 112, 492, { size: 20, color: C.CYAN, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Notch Filter real membutuhkan Q tinggi namun tetap stabil karena pole tetap di LHP (σ < 0).', 112, 544, { size: 19, color: C.GREEN, align: 'left', alpha: a2 });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Kita sudah menuntaskan seluruh dunia sinyal analog kontinu! Namun komputer, mikrokontroler, dan ponsel pintar tidak mengerti fungsi kontinu—mereka hanya mengerti barisan angka diskrit! Di Bab Sembilan, kita akan melompat ke dunia digital melalui Teorema Sampling Nyquist, bahaya Aliasing, dan keajaiban algoritma Fast Fourier Transform atau FFT! Sampai jumpa di Bab Sembilan.',
      prePad: 0.5,
      postPad: 3.4,
      draw(ctx, { W, H, p }) {
        drawNextPreviewCard(
          ctx,
          W,
          H,
          p,
          {
            heading: 'Materi Berikutnya:',
            title: 'Bab 09 · Sampling Nyquist, DFT & Algoritma FFT (Butterfly)',
            subtitle: 'Menghindari ilusi Aliasing & memangkas kompleksitas O(N²) → O(N log N)',
          },
          (c, box, tp) => {
            drawButterflyFFT(c, { x: box.x + 14, y: box.y + 14, w: box.w - 28, h: box.h - 28 }, tp);
          }
        );
      },
    },
  ],
};
