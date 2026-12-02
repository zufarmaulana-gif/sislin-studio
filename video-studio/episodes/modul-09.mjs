import {
  C,
  lerp,
  smooth,
  subP,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawNextPreviewCard,
  drawFunctionPlot,
  drawButterflyFFT,
  drawZPlane,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-09',
  moduleId: 'mod-9-sampling-dft-fft',
  number: 9,
  title: 'Sampling Nyquist, DFT & Algoritma FFT',
  subtitle: 'Mencegah ilusi Aliasing, faktor twiddle W_N, dan akselerasi kupu-kupu O(N²) → O(N log₂ N)',
  language: 'id',
  formulas: {
    nyquist: {
      tex: '\\textcolor{#83C167}{f_s > 2\\,f_{\\max}} \\qquad \\left(\\text{Batas Nyquist} = \\frac{f_s}{2}\\right)',
      fontSize: 34,
    },
    dftDef: {
      tex: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\,\\textcolor{#F7D046}{W_N^{kn}}, \\qquad \\textcolor{#F7D046}{W_N = e^{-j\\frac{2\\pi}{N}}}',
      fontSize: 32,
    },
    twiddleSym: {
      tex: '\\textcolor{#58C4DD}{W_N^{k + N/2} = -W_N^k} \\implies \\text{Kompleksitas: } \\textcolor{#FC6255}{O(N^2)} \\longrightarrow \\textcolor{#83C167}{O(N\\log_2 N)}',
      fontSize: 28,
    },
    caseIn: {
      tex: 'x = [2,\\, 1,\\, 0,\\, 1]^T \\;\\xrightarrow{\\text{Bit-Reversal}}\\; [x[0],\\,x[2],\\,x[1],\\,x[3]] = [2,\\, 0,\\, 1,\\, 1]',
      fontSize: 24,
    },
    caseS1: {
      tex: '\\text{Tahap 1 } (F_2): \\quad [2+0,\\; 2-0] = [2,\\,2], \\qquad [1+1,\\; 1-1] = [2,\\,0]',
      fontSize: 25,
    },
    caseS2: {
      tex: '\\text{Tahap 2 } (W_4^0=1,\\; W_4^1=-j): \\quad X[0]=2+2=4, \\; X[2]=2-2=0',
      fontSize: 24,
    },
    caseOut: {
      tex: 'X[1] = 2 + (-j)(0) = 2, \\; X[3] = 2 - (-j)(0) = 2 \\implies \\textcolor{#F7D046}{X = [4,\\, 2,\\, 0,\\, 2]^T}',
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
      narration: 'Untuk membawa sinyal dunia nyata ke dalam komputer, kita memotretnya dengan kecepatan yang cukup—lalu membedah spektrumnya lewat keajaiban simetri.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Fast Fourier Transform adalah algoritma yang paling ' },
              { text: 'mengubah peradaban', color: C.CYAN },
            ],
            [
              { text: 'dalam pengolahan sinyal ' },
              { text: 'digital modern', color: C.YELLOW },
              { text: '.”' },
            ],
          ],
          author: 'Jembatan Analog ke Dunia Digital',
        });
      },
    },
    {
      id: 'nyquist_aliasing',
      chapter: '01 · Teorema Sampling Nyquist & Ilusi Aliasing',
      narration:
        'Komputer tidak bisa menyimpan gelombang kontinu yang punya tak hingga titik; ia hanya memotret cuplikan diskrit tiap T detik dengan laju sampling f s. Tetapi perhatikan bahaya besar di layar kiri! Gelombang biru berfrekuensi tinggi dipotret terlalu lambat oleh titik-titik kuning. Ketika komputer menghubungkan titik-titik kuning itu, muncul gelombang palsu berwarna merah berfrekuensi jauh lebih rendah—inilah ilusi Aliasing, persis seperti roda mobil di film yang tampak berputar mundur! Harry Nyquist dan Claude Shannon membuktikan syarat mutlaknya: laju sampling f s WAJIB lebih besar daripada dua kali frekuensi tertinggi sinyal! Dan filter Anti-Aliasing Low-Pass harus dipasang SEBELUM sinyal masuk ke konverter analog-ke-digital.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 72, W - 112, 102, { fill: 'rgba(10,14,23,0.92)', stroke: C.GREEN, radius: 12 });
        drawSprite(ctx, sprites.nyquist, W / 2, 123, { maxWidth: W - 160, reveal: subP(p, 0.45, 0.72) });

        // Left: ALIASING disaster (f_signal = 7 Hz sampled at f_s = 8 Hz -> looks like 1 Hz ghost!)
        const samplePtsBad = [];
        for (let n = 0; n <= 8; n++) {
          const t = n / 8;
          samplePtsBad.push([t, Math.sin(2 * Math.PI * 7 * t)]);
        }
        drawFunctionPlot(
          ctx,
          { x: 56, y: 200, w: 560, h: 430 },
          [
            { fn: (t) => Math.sin(2 * Math.PI * 7 * t), color: C.CYAN, progress: smooth(subP(p, 0.05, 0.35)), width: 2.2 },
            { stems: samplePtsBad, color: C.YELLOW, progress: smooth(subP(p, 0.22, 0.50)) },
            { fn: (t) => -Math.sin(2 * Math.PI * 1 * t), color: C.RED, progress: smooth(subP(p, 0.38, 0.72)), width: 3.6 },
          ],
          { xRange: [0, 1], yRange: [-1.35, 1.35], xLabel: 'waktu (detik)', yLabel: 'x', title: 'ALIASING! Sinyal 7 Hz [biru] dicuplik 8 Hz → Terbaca Palsu 1 Hz [merah]!' }
        );

        // Right: Safe Nyquist sampling (f_s = 24 Hz > 2*7 = 14 Hz -> faithful reconstruction!)
        const samplePtsGood = [];
        for (let n = 0; n <= 24; n++) {
          const t = n / 24;
          samplePtsGood.push([t, Math.sin(2 * Math.PI * 3 * t)]);
        }
        drawFunctionPlot(
          ctx,
          { x: 644, y: 200, w: 580, h: 430 },
          [
            { fn: (t) => Math.sin(2 * Math.PI * 3 * t), color: C.GREEN, progress: smooth(subP(p, 0.52, 0.84)), width: 3.0 },
            { stems: samplePtsGood, color: C.YELLOW, progress: smooth(subP(p, 0.62, 0.94)) },
          ],
          { xRange: [0, 1], yRange: [-1.35, 1.35], xLabel: 'waktu (detik)', yLabel: 'x[n]', title: 'AMAN (fs > 2·fmax): Rekonstruksi Sempurna Tanpa Aliasing!' }
        );
      },
    },
    {
      id: 'dft_twiddle',
      chapter: '02 · Discrete Fourier Transform & Faktor Twiddle',
      narration:
        'Begitu kita memiliki N buah sampel diskrit x dari nol hingga x dari N minus satu, bagaimana komputer menghitung spektrum frekuensinya? Dengan Discrete Fourier Transform atau DFT! Di dalam rumusnya berputar sebuah vektor kompleks satuan bernama Faktor Twiddle, W N sama dengan e pangkat minus j dua pi per N. Bayangkan seperti jarum jam kompleks di kiri: untuk N sama dengan empat, jarum jam melompat sembilan puluh derajat searah jarum jam—dari satu, ke minus j, ke minus satu, lalu ke plus j! Namun jika kita menghitung DFT secara langsung memakai perkalian matriks penuh, komputer butuh N kuadrat operasi—untuk seribu sampel saja, itu sudah lebih dari satu juta perkalian!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Complex Twiddle Factor Wheel W_4^k = e^(-j 2pi k / 4)
        const cx = 316;
        const cy = 376;
        const R = 172;
        drawCard(ctx, 56, 80, 520, 550, { fill: 'rgba(10,14,23,0.9)', stroke: C.BORDER, radius: 14 });
        drawSerif(ctx, 'Roda Faktor Twiddle  W₄ᵏ = e^(−j·2πk/4)', cx, 118, { size: 22, color: C.YELLOW, weight: 'bold' });

        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - R - 28, cy); ctx.lineTo(cx + R + 28, cy);
        ctx.moveTo(cx, cy - R - 28); ctx.lineTo(cx, cy + R + 28);
        ctx.stroke();

        ctx.strokeStyle = C.CYAN;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        const twPts = [
          { ang: 0, lbl: 'W₄⁰ = +1', col: C.GREEN, dx: 46, dy: -16 },
          { ang: Math.PI / 2, lbl: 'W₄¹ = −j', col: C.YELLOW, dx: 0, dy: 28 },
          { ang: Math.PI, lbl: 'W₄² = −1', col: C.RED, dx: -52, dy: -16 },
          { ang: (3 * Math.PI) / 2, lbl: 'W₄³ = +j', col: C.PINK, dx: 0, dy: -26 },
        ];
        // Rotating active hand
        const rotAng = lerp(0, Math.PI * 2, smooth(subP(p, 0.14, 0.82)));
        ctx.strokeStyle = C.YELLOW;
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(rotAng) * R, cy + Math.sin(rotAng) * R);
        ctx.stroke();

        twPts.forEach((pt, idx) => {
          const px = cx + Math.cos(pt.ang) * R;
          const py = cy + Math.sin(pt.ang) * R;
          const a = smooth(subP(p, 0.12 + idx * 0.14, 0.28 + idx * 0.14));
          ctx.save();
          ctx.globalAlpha = a;
          ctx.fillStyle = pt.col;
          ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          drawSerif(ctx, pt.lbl, px + pt.dx, py + pt.dy, { size: 18, color: pt.col, weight: 'bold', alpha: a });
        });

        // Right: DFT equation + O(N^2) cost explanation
        const rx = 604;
        const rw = W - rx - 56;
        drawCard(ctx, rx, 80, rw, 550, { fill: 'rgba(10,14,23,0.92)', stroke: C.CYAN, radius: 14 });
        drawSerif(ctx, 'Transformasi Fourier Diskrit (DFT)', rx + rw / 2, 128, { size: 25, color: C.CYAN, weight: 'bold' });
        drawSprite(ctx, sprites.dftDef, rx + rw / 2, 236, { maxWidth: rw - 36, reveal: subP(p, 0.08, 0.42) });

        drawCard(ctx, rx + 28, 336, rw - 56, 252, { fill: 'rgba(252,98,85,0.08)', stroke: C.RED, radius: 12, alpha: smooth(subP(p, 0.50, 0.78)) });
        drawSerif(ctx, 'Masalah Kecepatan DFT Langsung:', rx + rw / 2, 378, { size: 21, color: C.RED, weight: 'bold', alpha: smooth(subP(p, 0.50, 0.78)) });
        drawSerif(ctx, 'N = 1.024 sampel → N² = 1.048.576 operasi!', rx + rw / 2, 434, { size: 20, color: C.WHITE, alpha: smooth(subP(p, 0.58, 0.84)) });
        drawSerif(ctx, 'N = 1.000.000 → 1 Triliun operasi (macet total!)', rx + rw / 2, 482, { size: 19, color: C.MUTED, alpha: smooth(subP(p, 0.65, 0.88)) });
        drawSerif(ctx, 'Solusinya: eksploitasi simetri W_N^{k+N/2} = −W_N^k!', rx + rw / 2, 540, { size: 19, color: C.YELLOW, italic: true, alpha: smooth(subP(p, 0.72, 0.94)) });
      },
    },
    {
      id: 'pause_fft_speed',
      chapter: '03 · Keajaiban Simetri FFT: O(N²) → O(N log₂ N)',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: untuk N = 1.024, FFT memangkas 1.048.576 operasi menjadi hanya 10.240 (100× lebih cepat!)...',
      postPad: 2.3,
      narration:
        'James Cooley dan John Tukey menyadari bahwa faktor twiddle di seberang lingkaran tepat bernilai negatif dari pasangannya! Dengan membelah barisan menjadi indeks genap dan ganjil secara rekursif—algoritma Decimation-in-Time FFT—kompleksitas anjlok drastis dari N kuadrat menjadi N log dua N! Untuk seribu dua puluh empat sampel, pekerjaan komputer merosot lebih dari seratus kali lipat! Berhenti sejenak dan bayangkan bagaimana tanpa simetri sederhana ini, streaming musik, Wi-Fi, dan gambar MRI tidak akan pernah berjalan secara real-time.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 74, W - 128, 120, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2, radius: 14 });
        drawSprite(ctx, sprites.twiddleSym, W / 2, 134, { maxWidth: W - 180, reveal: subP(p, 0.04, 0.36) });

        // Visual O(N^2) vs O(N log2 N) explosion plot!
        drawFunctionPlot(
          ctx,
          { x: 84, y: 222, w: W - 168, h: 378 },
          [
            { fn: (n) => (n * n) / 1000, color: C.RED, progress: smooth(subP(p, 0.24, 0.72)), width: 3.4 },
            { fn: (n) => (n * Math.log2(Math.max(2, n))) / 1000, color: C.GREEN, progress: smooth(subP(p, 0.32, 0.80)), width: 3.6 },
          ],
          {
            xRange: [2, 128],
            yRange: [0, 17],
            xLabel: 'Ukuran Sampel N',
            yLabel: 'Ribuan Operasi',
            title: 'Ledakan Biaya Komputasi:  DFT Langsung O(N²) [merah]  vs  FFT O(N log₂ N) [hijau]',
          }
        );
      },
    },
    {
      id: 'case_fft_butterfly',
      chapter: '04 · Studi Kasus: 4-Point DIT-FFT untuk x = [2, 1, 0, 1]ᵀ',
      narration:
        'Mari kita hitung langsung empat titik DIT-FFT untuk sinyal x sama dengan dua, satu, nol, satu! Langkah pertama wajib: urutkan ulang masukan secara Bit-Reversal sehingga indeks genap berkumpul di atas—x nol dan x dua, yaitu dua dan nol—sedangkan indeks ganjil di bawah—x satu dan x tiga, yaitu satu dan satu. Langkah kedua, jalankan dua kupu-kupu tahap pertama F dua: pasangan atas menghasilkan dua tambah nol sama dengan dua dan dua kurang nol sama dengan dua; pasangan bawah menghasilkan satu tambah satu sama dengan dua dan satu kurang satu sama dengan nol. Langkah ketiga, gabungkan di kupu-kupu tahap kedua dengan faktor twiddle W empat pangkat nol sama dengan satu dan W empat pangkat satu sama dengan minus j! Hasil akhirnya tepat: X sama dengan empat, dua, nol, dua—sama persis dengan perkalian matriks DFT penuh, namun jauh lebih cepat!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Live animated Butterfly FFT diagram with traveling pulses!
        drawButterflyFFT(ctx, { x: 48, y: 80, w: 560, h: 552 }, smooth(subP(p, 0.14, 0.88)), {
          inputs: ['x[0]=2', 'x[2]=0', 'x[1]=1', 'x[3]=1'],
          outputs: ['X[0]=4', 'X[1]=2', 'X[2]=0', 'X[3]=2'],
        });

        drawStepList(
          ctx,
          { x: 630, y: 80, w: W - 678, h: 552 },
          [
            { label: '1 · Susun Masukan dengan Bit-Reversal', spriteKey: 'caseIn', color: C.CYAN, scale: 0.72 },
            { label: '2 · Kupu-Kupu Tahap 1 (Genap & Ganjil)', spriteKey: 'caseS1', color: C.YELLOW, scale: 0.74 },
            { label: '3 · Kupu-Kupu Tahap 2 (X[0] & X[2])', spriteKey: 'caseS2', color: C.GREEN, scale: 0.72 },
            { label: '4 · Hasil Spektrum Akhir (X[1] & X[3])', spriteKey: 'caseOut', color: C.YELLOW, scale: 0.74 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: 4-Point DIT-FFT Butterfly' }
        );
      },
    },
    {
      id: 'takeaway',
      chapter: '05 · Jebakan Klasik Sampling & FFT',
      narration:
        'Ingat dua hukum besi Bab Sembilan. Pertama, sekali sinyal analog terlanjur mengalami Aliasing saat dicuplik terlalu lambat, TIDAK ADA algoritma digital secerdas apa pun yang sanggup memisahkan kembali sinyal asli dan sinyal palsunya—jadi filter Anti-Aliasing analog mutlak dipasang sebelum ADC! Kedua, pada algoritma DIT-FFT, selalu periksa urutan masukan Bit-Reversal terlebih dahulu sebelum menarik sayap kupu-kupunya.',
      draw(ctx, { W, H, p }) {
        drawSerif(ctx, 'Dua Hukum Besi Bab 09 (Digital Sampling & FFT)', W / 2, 92, { size: 32, color: C.WHITE, alpha: smooth(subP(p, 0, 0.14)) });

        const a1 = smooth(subP(p, 0.10, 0.36));
        drawCard(ctx, 88, 152, W - 176, 196, { fill: 'rgba(252,98,85,0.08)', stroke: C.RED, radius: 14, alpha: a1 });
        drawSerif(ctx, '1 · Anti-Aliasing LPF Wajib Dipasang SEBELUM ADC', 124, 198, { size: 24, color: C.RED, align: 'left', weight: 'bold', alpha: a1 });
        drawSerif(ctx, 'Aliasing bersifat permanen: sinyal tinggi yang menyamar sebagai frekuensi rendah', 124, 248, { size: 20, color: C.WHITE, align: 'left', alpha: a1 });
        drawSerif(ctx, 'tidak dapat dipulihkan lagi setelah proses sampling terjadi.', 124, 286, { size: 20, color: C.YELLOW, align: 'left', italic: true, alpha: a1 });

        const a2 = smooth(subP(p, 0.48, 0.74));
        drawCard(ctx, 88, 384, W - 176, 206, { fill: 'rgba(88,196,221,0.08)', stroke: C.CYAN, radius: 14, alpha: a2 });
        drawSerif(ctx, '2 · Cek Cepat Hasil 4-Point DFT / FFT', 124, 430, { size: 24, color: C.CYAN, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• X[0] selalu sama dengan jumlah seluruh sampel masukan (komponen DC: 2+1+0+1 = 4).', 124, 480, { size: 20, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Untuk sinyal masukan real, spektrum selalu simetris konjugat: X[N−k] = X*[k]!', 124, 526, { size: 20, color: C.GREEN, align: 'left', alpha: a2 });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Kita sudah berhasil mencuplik sinyal menjadi angka diskrit dan membedah spektrumnya dengan FFT. Sekarang tinggal satu bab pamungkas untuk menutup seluruh perjalanan Sistem Linier kita: bagaimana merancang sistem dan filter murni di dalam komputer menggunakan Transformasi Z dan Lingkaran Satuan! Sampai jumpa di Bab Sepuluh.',
      prePad: 0.5,
      postPad: 3.4,
      draw(ctx, { W, H, p }) {
        drawNextPreviewCard(
          ctx,
          W,
          H,
          p,
          {
            heading: 'Bab Pamungkas:',
            title: 'Bab 10 · Transformasi Z, Lingkaran Satuan & Filter Digital (FIR/IIR)',
            subtitle: 'Melipat bidang-s ke lingkaran |z|=1, Transformasi Bilinear & sintesis seluruh kuliah',
          },
          (c, box, tp) => {
            drawZPlane(c, box.x + box.w / 2, box.y + box.h / 2, 118, {
              poles: [{ re: 0.55, im: 0.45 }, { re: 0.55, im: -0.45 }],
              zeros: [{ re: -1, im: 0 }],
              omegaDot: lerp(0, Math.PI * 2, tp),
            });
          }
        );
      },
    },
  ],
};
