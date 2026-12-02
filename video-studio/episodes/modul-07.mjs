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
  drawBodePlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-07',
  moduleId: 'mod-7-fourier-bode',
  number: 7,
  title: 'Konvolusi, Fourier, Respons Frekuensi & Plot Bode',
  subtitle: 'Jembatan Fourier, simfoni harmonik, skala desibel −3 dB, dan evaluasi polar H(jω)',
  language: 'id',
  formulas: {
    convBridge: {
      tex: 'y(t) = (x * h)(t) \\quad \\xleftrightarrow{\\;\\mathcal{F}\\;} \\quad Y(j\\omega) = \\textcolor{#F7D046}{H(j\\omega)}\\,\\textcolor{#58C4DD}{X(j\\omega)}',
      fontSize: 32,
    },
    fourierSeries: {
      tex: 'f(t) = a_0 + \\sum_{n=1}^{\\infty} \\big(\\textcolor{#58C4DD}{a_n}\\cos(n\\omega_0 t) + \\textcolor{#F472B6}{b_n}\\sin(n\\omega_0 t)\\big)',
      fontSize: 28,
    },
    bodeMaster: {
      tex: '|H(j\\omega)|_{\\text{dB}} = \\textcolor{#58C4DD}{20\\log_{10}|H(j\\omega)|}, \\qquad 20\\log_{10}\\!\\left(\\frac{1}{\\sqrt{2}}\\right) \\approx \\textcolor{#F7D046}{-3.01\\text{ dB}}',
      fontSize: 28,
    },
    steadySin: {
      tex: 'u(t)=A\\cos(\\omega_0 t) \\implies y_{ss}(t) = A\\,\\textcolor{#58C4DD}{|H(j\\omega_0)|}\\cos\\!\\big(\\omega_0 t + \\textcolor{#F472B6}{\\angle H(j\\omega_0)}\\big)',
      fontSize: 27,
    },
    polarH: {
      tex: 'H(j\\omega) = \\frac{10(j\\omega + 2)}{(j\\omega + 1)(j\\omega + 3)^2} \\quad \\text{pada } \\textcolor{#F7D046}{\\omega = 1\\text{ rad/s}}',
      fontSize: 27,
    },
    polarMag: {
      tex: '|H(j1)| = \\frac{10\\sqrt{1^2+2^2}}{\\sqrt{1^2+1^2}\\cdot(\\sqrt{1^2+3^2})^2} = \\frac{10\\sqrt{5}}{10\\sqrt{2}} = \\sqrt{2.5} \\approx \\textcolor{#58C4DD}{1.581}\\;(+3.98\\text{ dB})',
      fontSize: 24,
    },
    polarPhase: {
      tex: '\\angle H(j1) = \\arctan\\!\\left(\\tfrac{1}{2}\\right) - \\arctan(1) - 2\\arctan\\!\\left(\\tfrac{1}{3}\\right) = 26.6^\\circ - 45^\\circ - 36.9^\\circ = \\textcolor{#F472B6}{-55.3^\\circ}',
      fontSize: 23,
    },
    polarOut: {
      tex: 'u(t) = 4\\cos(t) \\implies y_{ss}(t) \\approx \\textcolor{#F7D046}{6.32}\\cos(t \\textcolor{#F472B6}{- 55.3^\\circ})',
      fontSize: 27,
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
      narration: 'Seperti sebuah prisma memisahkan cahaya putih menjadi pelangi, Transformasi Fourier memisahkan gelombang rumit menjadi frekuensi-frekuensi murni.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Setiap gelombang serumit apa pun hanyalah ' },
              { text: 'simfoni', color: C.YELLOW },
            ],
            [
              { text: 'dari gelombang sinus murni yang ' },
              { text: 'dijumlahkan', color: C.CYAN },
              { text: '.”' },
            ],
          ],
          author: 'Joseph Fourier (1822)',
        });
      },
    },
    {
      id: 'fourier_bridge',
      chapter: '01 · Simfoni Harmonik & Jembatan Fourier',
      narration:
        'Di domain waktu, mencari respons sistem terhadap sinyal bebas mengharuskan kita menghitung integral konvolusi x bintang h yang melelahkan. Tetapi Jean-Baptiste Joseph Fourier membuktikan fakta luar biasa: setiap sinyal periodik—bahkan gelombang kotak bersudut tajam sekalipun—bisa dirakit dari penjumlahan harmonik sinus dan kosinus! Perhatikan animasi di kiri: semakin banyak harmonik ganjil yang kita jumlahkan, kurva halus perlahan menjelma menjadi gelombang kotak sempurna! Dan di dunia frekuensi ini, operasi konvolusi yang rumit berubah menjadi perkalian biasa: Y dari j omega sama dengan H dari j omega dikali X dari j omega!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 72, W - 112, 106, { fill: 'rgba(10,14,23,0.92)', stroke: C.YELLOW, radius: 12 });
        drawSprite(ctx, sprites.convBridge, W / 2, 125, { maxWidth: W - 160, reveal: subP(p, 0.50, 0.82) });

        // Left: Live square-wave Fourier Series harmonic assembly (1 -> 3 -> 5 -> 9 -> 15 harmonics!)
        const maxHarm = Math.max(1, Math.min(15, 1 + 2 * Math.floor(subP(p, 0.08, 0.72) * 7.5)));
        const sqApprox = (t) => {
          let sum = 0;
          for (let n = 1; n <= maxHarm; n += 2) {
            sum += (4 / (Math.PI * n)) * Math.sin(n * t);
          }
          return sum;
        };

        drawFunctionPlot(
          ctx,
          { x: 56, y: 204, w: 584, h: 426 },
          [
            { fn: (t) => (Math.sin(t) >= 0 ? 1 : -1), color: C.MUTED, dashed: true, width: 1.6 },
            { fn: sqApprox, color: C.CYAN, width: 3.3 },
          ],
          {
            xRange: [0, 2 * Math.PI],
            yRange: [-1.4, 1.4],
            title: `Deret Fourier Gelombang Kotak (Jumlah Harmonik N = ${maxHarm})`,
          }
        );

        // Right: Sinc CTFT spectrum + Fourier Series formula
        const rx = 668;
        const rw = W - rx - 56;
        drawFunctionPlot(
          ctx,
          { x: rx, y: 204, w: rw, h: 248 },
          [
            {
              fn: (w) => (Math.abs(w) < 1e-4 ? 1 : Math.sin(w * 2.2) / (w * 2.2)),
              color: C.PINK,
              progress: smooth(subP(p, 0.30, 0.75)),
              width: 3,
              fill: 'rgba(244,114,182,0.14)',
            },
          ],
          { xRange: [-6, 6], yRange: [-0.35, 1.15], xLabel: 'ω', yLabel: 'X(jω)', title: 'CTFT Pulsa Persegi → Fungsi sinc(ω) (Lobus Negatif = Balik Fase 180°)' }
        );

        drawCard(ctx, rx, 474, rw, 156, { fill: 'rgba(10,14,23,0.92)', stroke: C.BORDER, radius: 12 });
        drawSprite(ctx, sprites.fourierSeries, rx + rw / 2, 552, { maxWidth: rw - 32, reveal: subP(p, 0.16, 0.45) });
      },
    },
    {
      id: 'bode_sweep',
      chapter: '02 · Membaca Plot Bode & Titik Cutoff −3 dB',
      narration:
        'Nah, bagaimana kita memvisualisasikan perilaku sebuah sistem pada seluruh spektrum frekuensi sekaligus—dari frekuensi super rendah nol koma satu hingga seratus radian per detik? Kita menggambar Plot Bode pada sumbu frekuensi logaritmik! Grafik atas menunjukkan penguatan dalam satuan desibel: dua puluh kali log sepuluh dari magnitudo H. Perhatikan titik kuning yang sedang menyapu kurva Low-Pass Filter orde satu: di frekuensi rendah, sinyal lolos mulus di nol desibel. Tepat di frekuensi cutoff omega c, amplitudo turun menjadi satu per akar dua—alias minus tiga koma nol satu desibel—di mana daya sinyal berkurang tepat separuhnya, sementara fasenya tertinggal empat puluh lima derajat! Lewat dari situ, kurva meluncur turun konstan minus dua puluh desibel tiap satu dekade.',
      draw(ctx, { W, H, p, sprites }) {
        const sweepP = smooth(subP(p, 0.12, 0.90));
        const sweepW = Math.pow(10, lerp(-1, 2, sweepP));
        const mag = 1 / Math.hypot(1, sweepW);
        const magDb = 20 * Math.log10(mag);
        const phaseDeg = (-Math.atan(sweepW) * 180) / Math.PI;

        drawBodePlot(
          ctx,
          { x: 52, y: 74, w: 660, h: 556 },
          (w) => -10 * Math.log10(1 + w * w),
          (w) => (-Math.atan(w) * 180) / Math.PI,
          { progress: smooth(subP(p, 0.04, 0.35)), cutoffW: 1, sweepW }
        );

        // Right live oscilloscope showing input sine vs attenuated & phase-shifted output sine!
        const rx = 738;
        const rw = W - rx - 48;
        drawFunctionPlot(
          ctx,
          { x: rx, y: 74, w: rw, h: 278 },
          [
            { fn: (t) => Math.cos(3.2 * t), color: C.MUTED, dashed: true, width: 2 },
            { fn: (t) => mag * Math.cos(3.2 * t + (phaseDeg * Math.PI) / 180), color: C.YELLOW, width: 3.3 },
          ],
          { xRange: [0, 6], yRange: [-1.3, 1.3], title: 'Osiloskop Langsung: Input [abu] vs Output [kuning]' }
        );

        drawCard(ctx, rx, 376, rw, 254, { fill: 'rgba(10,14,23,0.92)', stroke: C.CYAN, radius: 14 });
        drawSerif(ctx, `Frekuensi Sapuan:  ω = ${sweepW.toFixed(2)} rad/s`, rx + rw / 2, 418, { size: 21, color: C.YELLOW, weight: 'bold' });
        drawSerif(ctx, `|H(jω)| = ${mag.toFixed(3)}   (${magDb.toFixed(1)} dB)`, rx + rw / 2, 466, { size: 22, color: C.CYAN });
        drawSerif(ctx, `∠H(jω) = ${phaseDeg.toFixed(1)}°`, rx + rw / 2, 512, { size: 22, color: C.PINK });
        drawSerif(ctx, 'Saat ω = ωc = 1:  −3.01 dB  &  fase −45°', rx + rw / 2, 578, { size: 17, color: C.GREEN, italic: true });
      },
    },
    {
      id: 'pause_polar',
      chapter: '03 · Teorema Respons Tunak Sinusoida',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: masukkan kosinus ke sistem linier → keluar kosinus yang hanya berubah amplitudo & fase...',
      postPad: 2.3,
      narration:
        'Inilah alasan mengapa insinyur sangat mencintai gelombang sinusoida. Gelombang sinus adalah eigenfunction alami dari setiap sistem linier! Artinya, jika masukanmu adalah A kosinus omega nol t, maka setelah transien padam, keluarannya pasti tetap kosinus pada frekuensi yang persis sama—hanya amplitudonya dikali magnitudo H dari j omega nol, dan sudutnya digeser oleh fase H dari j omega nol! Berhenti sejenak dan nikmati kesederhanaan rumus desibel serta keluaran tunak ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 72, 94, W - 144, 196, { fill: 'rgba(10,14,23,0.94)', stroke: C.CYAN, lineWidth: 2, radius: 14 });
        drawSerif(ctx, 'Keluaran Tunak Sinusoida (Steady-State Theorem)', W / 2, 134, { size: 23, color: C.CYAN, weight: 'bold' });
        drawSprite(ctx, sprites.steadySin, W / 2, 218, { maxWidth: W - 190, reveal: subP(p, 0.05, 0.40) });

        drawCard(ctx, 72, 330, W - 144, 196, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2, radius: 14 });
        drawSerif(ctx, 'Skala Desibel & Makna Fisis −3 dB (Half-Power Point)', W / 2, 370, { size: 23, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.bodeMaster, W / 2, 454, { maxWidth: W - 190, reveal: subP(p, 0.34, 0.68) });
      },
    },
    {
      id: 'case_polar_uas',
      chapter: '04 · Studi Kasus Klasik UAS: Evaluasi Polar H(jω)',
      narration:
        'Mari kita selesaikan soal klasik yang paling sering keluar di UAS: hitung magnitudo, fase, dan keluaran tunak dari fungsi alih orde-tiga H dari j omega sama dengan sepuluh dikali j omega tambah dua, dibagi j omega tambah satu dikali j omega tambah tiga kuadrat, pada frekuensi omega sama dengan satu radian per detik! Ingat trik polar: magnitudo hasil bagi adalah hasil bagi magnitudo tiap faktor! Pembilangnya sepuluh dikali akar satu kuadrat tambah dua kuadrat, yaitu sepuluh akar lima. Penyebutnya akar dua dikali akar sepuluh kuadrat, yaitu sepuluh akar dua. Sepuluh saling mencoret, tersisa akar dua koma lima, sekitar satu koma lima delapan satu atau plus tiga koma sembilan delapan desibel! Untuk fasenya, sudut pembilang dikurangi seluruh sudut penyebut—jangan lupa faktor kuadrat mengalikan sudutnya dengan dua! Hasilnya minus lima puluh lima koma tiga derajat. Maka untuk input empat kosinus t, keluarannya enam koma tiga dua kosinus t minus lima puluh lima koma tiga derajat!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Live steady-state waveform comparison u(t) = 4 cos(t) vs y_ss(t) = 6.32 cos(t - 55.3°)
        drawFunctionPlot(
          ctx,
          { x: 52, y: 80, w: 510, h: 552 },
          [
            { fn: (t) => 4 * Math.cos(t), color: C.CYAN, dashed: true, progress: smooth(subP(p, 0.14, 0.45)), width: 2.4 },
            { fn: (t) => 6.324 * Math.cos(t - (55.3 * Math.PI) / 180), color: C.YELLOW, progress: smooth(subP(p, 0.62, 0.96)), width: 3.6, dotAtEnd: true },
          ],
          { xRange: [0, 2.5 * Math.PI], yRange: [-7.5, 7.5], title: 'Input 4cos(t) [biru] → Output 6.32cos(t − 55.3°) [kuning]' }
        );

        drawStepList(
          ctx,
          { x: 586, y: 80, w: W - 638, h: 552 },
          [
            { label: 'DIKETAHUI · Evaluasi pada ω = 1 rad/s', spriteKey: 'polarH', color: C.WHITE, scale: 0.78 },
            { label: '1 · Magnitudo Polar |H(j1)| & Desibel', spriteKey: 'polarMag', color: C.CYAN, scale: 0.74 },
            { label: '2 · Sudut Fase ∠H(j1) (Perhatikan faktor 2×!)', spriteKey: 'polarPhase', color: C.PINK, scale: 0.72 },
            { label: '3 · Keluaran Tunak untuk u(t) = 4 cos(t)', spriteKey: 'polarOut', color: C.YELLOW, scale: 0.80 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Evaluasi Polar Orde Tinggi' }
        );
      },
    },
    {
      id: 'takeaway',
      chapter: '05 · 3 Jebakan Ujian pada Fourier & Bode',
      narration:
        'Sebelum menutup Bab Tujuh, hindari tiga kesalahan klasik yang paling sering memotong nilai. Pertama, ketika faktor di penyebut berpangkat k seperti j omega tambah tiga kuadrat, pangkat k harus ikut memangkatkan magnitudonya DAN mengalikan sudut fasenya dengan k! Kedua, untuk magnitudo tegangan atau fungsi alih, selalu pakai dua puluh log sepuluh—bukan sepuluh log sepuluh. Ketiga, bila soal memberi frekuensi dalam Hertz seperti f c sama dengan seratus lima puluh sembilan Hertz, segera kalikan dua pi terlebih dahulu menjadi radian per detik!',
      draw(ctx, { W, H, p }) {
        drawSerif(ctx, 'Tiga Jebakan Klasik Bab 07 (Fourier & Bode)', W / 2, 92, { size: 32, color: C.WHITE, alpha: smooth(subP(p, 0, 0.14)) });
        const traps = [
          { t: '1 · Pangkat k pada Faktor Penyebut', d: '|(jω+a)ᵏ| = (√(ω²+a²))ᵏ   dan   ∠(jω+a)ᵏ = k · arctan(ω/a)', col: C.RED },
          { t: '2 · Rumus Desibel: 20 log₁₀ vs 10 log₁₀', d: 'Amplitudo & |H(jω)| wajib 20·log₁₀  (10·log₁₀ khusus untuk rasio DAYA).', col: C.YELLOW },
          { t: '3 · Satuan Frekuensi: Hz vs rad/s', d: 'ωc = 2π · fc  (Contoh: fc = 159.15 Hz  ↔  ωc = 1000 rad/s).', col: C.CYAN },
        ];
        traps.forEach((tr, i) => {
          const a = smooth(subP(p, 0.10 + i * 0.24, 0.34 + i * 0.24));
          drawCard(ctx, 88, 152 + i * 158, W - 176, 132, { fill: 'rgba(10,14,23,0.92)', stroke: tr.col, radius: 14, alpha: a });
          drawSerif(ctx, tr.t, 124, 194 + i * 158, { size: 23, color: tr.col, align: 'left', weight: 'bold', alpha: a });
          drawSerif(ctx, tr.d, 124, 242 + i * 158, { size: 20, color: C.WHITE, align: 'left', alpha: a });
        });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Sekarang kamu sudah mahir membaca Plot Bode dan menghitung respons frekuensi. Di Bab Delapan, kita akan balik perannya: bukan lagi sekadar menganalisis sistem yang ada, melainkan MERANCANG sendiri keempat filter analog utama—Low-Pass, High-Pass, Band-Pass, Notch, serta rahasia kerataan maksimal Butterworth! Sampai jumpa di Bab Delapan.',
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
            title: 'Bab 08 · Perancangan Filter Analog (LPF, HPF, BPF, Notch, Butterworth)',
            subtitle: 'Memahat kurva frekuensi, kondisi Q = 1/√2, dan jurang tajam Notch 60 Hz',
          },
          (c, box, tp) => {
            const Q = lerp(0.5, 4.5, smooth(tp));
            drawBodePlot(
              c,
              { x: box.x + 16, y: box.y + 14, w: box.w - 32, h: box.h - 28 },
              (w) => {
                const num = Math.abs(1 - w * w);
                const den = Math.hypot(1 - w * w, w / Q);
                return 20 * Math.log10(Math.max(0.006, num / den));
              },
              (w) => (Math.atan2(w / Q, 1 - w * w) * -180) / Math.PI,
              { magRange: [-42, 6], cutoffW: 1 }
            );
          }
        );
      },
    },
  ],
};
