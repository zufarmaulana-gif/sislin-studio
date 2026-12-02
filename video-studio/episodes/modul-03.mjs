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
  drawCoordinatePlane,
  drawVector,
  drawUnitSquareTransform,
  drawFunctionPlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-03',
  moduleId: 'mod-3-eigenvalues',
  number: 3,
  title: 'Eigenvalue, Eigenvector & Mode Alami Sistem',
  subtitle: 'Arah invarian Av = λv, bukti kontradiksi det(A − λI) = 0, dan mode getaran fisik',
  language: 'id',
  formulas: {
    eigenDef: {
      tex: 'A\\,\\textcolor{#F7D046}{\\vec{v}} = \\textcolor{#58C4DD}{\\lambda}\\,\\textcolor{#F7D046}{\\vec{v}} \\qquad (\\vec{v} \\neq \\vec{0})',
      fontSize: 40,
    },
    proofStep: {
      tex: '(A - \\lambda I)\\vec{v} = \\vec{0} \\;\\land\\; \\vec{v} \\neq \\vec{0} \\implies \\textcolor{#FC6255}{\\det(A - \\lambda I) = 0}',
      fontSize: 30,
    },
    traceDet: {
      tex: '\\textcolor{#83C167}{\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A)}, \\qquad \\textcolor{#F7D046}{\\lambda_1 \\cdot \\lambda_2 = \\det(A)}',
      fontSize: 32,
    },
    caseA: {
      tex: 'A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}, \\quad A - \\lambda I = \\begin{bmatrix} 2-\\lambda & 1 \\\\ 1 & 2-\\lambda \\end{bmatrix}',
      fontSize: 28,
    },
    casePoly: {
      tex: '(2-\\lambda)^2 - 1 = \\lambda^2 - 4\\lambda + 3 = (\\lambda - 3)(\\lambda - 1) = 0',
      fontSize: 27,
    },
    caseRoots: {
      tex: '\\textcolor{#F7D046}{\\lambda_1 = 3} \\implies \\vec{v}_1 = \\begin{bmatrix}1\\\\1\\end{bmatrix}, \\qquad \\textcolor{#F472B6}{\\lambda_2 = 1} \\implies \\vec{v}_2 = \\begin{bmatrix}1\\\\-1\\end{bmatrix}',
      fontSize: 27,
    },
    caseCheck: {
      tex: '\\text{Cek Cepat: } 3 + 1 = 4 = \\operatorname{tr}(A) \\;\\checkmark, \\quad 3 \\cdot 1 = 3 = \\det(A) \\;\\checkmark',
      fontSize: 25,
      color: '#83C167',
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
      narration: 'Di tengah transformasi ruang yang rumit, selalu ada arah-arah istimewa yang tetap teguh pada garisnya sendiri.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Bila ingin memahami jiwa sebuah matriks, carilah arah yang ' },
              { text: 'menolak berbelok', color: C.YELLOW },
              { text: '.”' },
            ],
          ],
          author: 'Esensi Eigenvector & Eigenvalue',
        });
      },
    },
    {
      id: 'eigen_intuition',
      chapter: '01 · Arah Istimewa yang Tidak Berbelok',
      narration:
        'Di Bab Dua, kita menyaksikan bagaimana matriks A memutar dan melenturkan seluruh grid koordinat. Kebanyakan vektor—seperti panah biru yang kamu lihat sekarang—terlempar keluar dari garis rentang awalnya. Tetapi tunggu… coba amati dua vektor khusus: panah kuning di sepanjang garis diagonal positif, dan panah merah muda di diagonal negatif. Saat matriks A bekerja, keduanya sama sekali tidak berputar! Panah kuning hanya memanjang tepat tiga kali lipat, dan panah merah muda tetap sepanjang satu kali lipat. Vektor yang bertahan di garis rentangnya sendiri inilah yang disebut eigenvector, dan faktor regangannya adalah eigenvalue.',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.37;
        const cy = H * 0.54;
        const sc = 56;
        const tM = smoother(subP(p, 0.24, 0.72));
        const M = [
          [lerp(1, 2, tM), lerp(0, 1, tM)],
          [lerp(0, 1, tM), lerp(1, 2, tM)],
        ];
        drawCoordinatePlane(ctx, cx, cy, sc, { range: 8, M, clipRect: { x: 48, y: 66, w: 690, h: 600 }, originDot: true });
        const toS = (x, y) => [cx + x * sc, cy - y * sc];
        const [ox, oy] = toS(0, 0);

        // Draw original span lines (dashed)
        ctx.save();
        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = 'rgba(247,208,70,0.45)';
        ctx.beginPath(); ctx.moveTo(...toS(-4, -4)); ctx.lineTo(...toS(4, 4)); ctx.stroke();
        ctx.strokeStyle = 'rgba(244,114,182,0.45)';
        ctx.beginPath(); ctx.moveTo(...toS(-4, 4)); ctx.lineTo(...toS(4, -4)); ctx.stroke();
        ctx.strokeStyle = 'rgba(88,196,221,0.35)';
        ctx.beginPath(); ctx.moveTo(...toS(-2, -4)); ctx.lineTo(...toS(2, 4)); ctx.stroke();
        ctx.restore();

        // Ordinary vector [0.5, 1.5] gets knocked off its span line!
        const ox1 = M[0][0] * 0.5 + M[0][1] * 1.5;
        const oy1 = M[1][0] * 0.5 + M[1][1] * 1.5;
        drawVector(ctx, ox, oy, ...toS(ox1, oy1), C.CYAN, { width: 3, label: 'vektor biasa (berbelok)', labelOffset: [-20, -16] });

        // Eigenvector 1: [1, 1] -> [3, 3]
        const s1 = lerp(1, 3, tM);
        drawVector(ctx, ox, oy, ...toS(s1, s1), C.YELLOW, { width: 4, label: 'v₁ (λ₁=3)', labelOffset: [12, -10] });
        // Eigenvector 2: [1, -1] -> [1, -1]
        drawVector(ctx, ox, oy, ...toS(1.4, -1.4), C.PINK, { width: 3.8, label: 'v₂ (λ₂=1)', labelOffset: [14, 14] });

        const rx = 768;
        const rw = W - rx - 46;
        drawCard(ctx, rx, 92, rw, 540, { fill: 'rgba(10,14,23,0.92)', stroke: C.YELLOW, radius: 14 });
        drawSerif(ctx, 'Definisi Inti Eigen', rx + rw / 2, 138, { size: 26, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.eigenDef, rx + rw / 2, 236, { maxWidth: rw - 36, reveal: subP(p, 0.14, 0.42) });

        const notes = [
          ['• Av (transformasi matriks 2D)', C.WHITE],
          ['• λv (sekadar skala angka biasa!)', C.CYAN],
          ['• v₁ = [1, 1]ᵀ → memanjang 3×', C.YELLOW],
          ['• v₂ = [1, −1]ᵀ → tetap 1×', C.PINK],
        ];
        notes.forEach(([t, col], i) => {
          drawSerif(ctx, t, rx + 28, 344 + i * 54, { size: 19, color: col, align: 'left', alpha: smooth(subP(p, 0.35 + i * 0.1, 0.55 + i * 0.1)) });
        });
      },
    },
    {
      id: 'contradiction_proof',
      chapter: '02 · Bukti Geometris det(A − λI) = 0',
      narration:
        'Pertanyaan terpentingnya: dari mana muncul rumus terkenal determinan A minus lambda I sama dengan nol? Jangan pernah sekadar menghafalnya! Pindahkan lambda v ke ruas kiri sehingga kita mendapat matriks baru A minus lambda I dikali v sama dengan nol. Karena kita mencari eigenvector yang tidak nol, artinya matriks baru ini harus memetakan sebuah vektor hidup tepat ke titik nol! Secara geometris, satu-satunya cara matriks mampu mengempiskan vektor tak-nol menjadi nol adalah ketika seluruh ruang dua dimensi digepengkan menjadi satu garis—yaitu saat luas jajargenjangnya nol! Andai determinannya tidak nol, matriks itu bisa diinvers dan memaksa v sama dengan nol—sebuah kontradiksi!',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.37;
        const cy = H * 0.54;
        const sc = 56;
        // Morph (A - lambda*I) as lambda sweeps from 0 -> 3! At lambda = 3, A - 3I = [[-1,1],[1,-1]] (det = 0!)
        const lam = lerp(0, 3, smoother(subP(p, 0.18, 0.72)));
        const M = [
          [2 - lam, 1],
          [1, 2 - lam],
        ];
        const det = (2 - lam) * (2 - lam) - 1;

        drawCoordinatePlane(ctx, cx, cy, sc, { range: 8, M, clipRect: { x: 48, y: 66, w: 690, h: 600 }, originDot: true });
        drawUnitSquareTransform(ctx, cx, cy, sc, M, { alpha: 0.9, showDetLabel: true });
        // Watch v1 = [1, 1] collapse straight to (0,0) when lam hits 3!
        const vx = (2 - lam) * 1 + 1 * 1;
        const vy = 1 * 1 + (2 - lam) * 1;
        drawVector(ctx, cx, cy, cx + vx * sc, cy - vy * sc, C.YELLOW, { width: 4, label: '(A−λI)v₁' });

        const rx = 768;
        const rw = W - rx - 46;
        drawCard(ctx, rx, 92, rw, 540, { fill: 'rgba(10,14,23,0.92)', stroke: Math.abs(det) < 0.15 ? C.RED : C.CYAN, radius: 14 });
        drawSerif(ctx, 'Mengapa Harus Singular?', rx + rw / 2, 136, { size: 25, color: C.WHITE, weight: 'bold' });
        drawSerif(ctx, `Uji λ = ${lam.toFixed(2)}  →  det(A − λI) = ${det.toFixed(2)}`, rx + rw / 2, 198, {
          size: 22,
          color: Math.abs(det) < 0.15 ? C.RED : C.YELLOW,
          weight: 'bold',
        });
        drawSprite(ctx, sprites.proofStep, rx + rw / 2, 314, {
          maxWidth: rw - 32,
          reveal: subP(p, 0.25, 0.58),
          box: { color: C.RED, progress: subP(p, 0.65, 0.85) },
        });
        drawSerif(ctx, 'Bukti Kontradiksi:', rx + 26, 424, { size: 19, color: C.YELLOW, align: 'left', weight: 'bold' });
        drawSerif(ctx, 'Jika det ≠ 0, maka (A−λI)⁻¹ ada →', rx + 26, 464, { size: 18, color: C.WHITE, align: 'left' });
        drawSerif(ctx, 'v = (A−λI)⁻¹ · 0 = 0 (melanggar v ≠ 0!).', rx + 26, 500, { size: 18, color: C.RED, align: 'left' });
        drawSerif(ctx, 'Maka mutlak det(A − λI) = 0.', rx + 26, 546, { size: 19, color: C.GREEN, align: 'left', weight: 'bold' });
      },
    },
    {
      id: 'pause_shortcut',
      chapter: '03 · Trik Cepat Trace & Determinan',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: jumlah diagonal = jumlah eigenvalue, determinan = hasil kalinya...',
      postPad: 2.3,
      narration:
        'Sebelum menghitung studi kasus, ada satu rahasia indah yang selalu menyelamatkanmu saat ujian. Untuk matriks dua kali dua, jumlah seluruh eigenvalue selalu persis sama dengan trace atau jumlah elemen diagonal utama, sedangkan hasil perkalian seluruh eigenvalue selalu sama dengan determinan matriksnya. Dengan dua sifat ini, kamu bisa mengecek jawaban eigen dalam tiga detik tanpa ragu. Berhenti sejenak dan ingat pasangan sifat ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 88, 96, W - 176, 210, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2.2, radius: 14 });
        drawSerif(ctx, 'Invarian Ajaib Eigenvalue (Berlaku untuk Semua Matriks!)', W / 2, 138, { size: 24, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.traceDet, W / 2, 224, {
          maxWidth: W - 220,
          reveal: subP(p, 0.06, 0.36),
        });

        const a2 = smooth(subP(p, 0.34, 0.66));
        drawCard(ctx, 88, 344, (W - 208) / 2, 230, { fill: 'rgba(131,193,103,0.08)', stroke: C.GREEN, radius: 12, alpha: a2 });
        drawSerif(ctx, 'Trace = Jumlah Diagonal', 88 + (W - 208) / 4, 392, { size: 23, color: C.GREEN, weight: 'bold', alpha: a2 });
        drawSerif(ctx, 'a₁₁ + a₂₂ = λ₁ + λ₂', 88 + (W - 208) / 4, 456, { size: 28, color: C.WHITE, alpha: a2 });
        drawSerif(ctx, 'Jika satu akar ditemukan, akar lain langsung ketebak!', 88 + (W - 208) / 4, 520, { size: 17, color: C.MUTED, italic: true, alpha: a2 });

        const rx = 88 + (W - 208) / 2 + 32;
        drawCard(ctx, rx, 344, (W - 208) / 2, 230, { fill: 'rgba(247,208,70,0.08)', stroke: C.YELLOW, radius: 12, alpha: a2 });
        drawSerif(ctx, 'Determinan = Hasil Kali', rx + (W - 208) / 4, 392, { size: 23, color: C.YELLOW, weight: 'bold', alpha: a2 });
        drawSerif(ctx, 'a₁₁a₂₂ − a₁₂a₂₁ = λ₁ · λ₂', rx + (W - 208) / 4, 456, { size: 28, color: C.WHITE, alpha: a2 });
        drawSerif(ctx, 'Jika det(A) = 0, pasti ada minimal satu λ = 0.', rx + (W - 208) / 4, 520, { size: 17, color: C.MUTED, italic: true, alpha: a2 });
      },
    },
    {
      id: 'case_solve',
      chapter: '04 · Studi Kasus: Eigen Matriks A = [[2,1],[1,2]]',
      narration:
        'Mari kita selesaikan secara runtut matriks simetris A dengan baris pertama dua satu dan baris kedua satu dua. Langkah pertama, kurangkan lambda pada diagonal utamanya lalu hitung determinannya: dua minus lambda kuadrat dikurangi satu menghasilkan polinomial karakteristik lambda kuadrat minus empat lambda tambah tiga sama dengan nol. Kita faktorkan menjadi lambda minus tiga dikali lambda minus satu, sehingga diperoleh lambda satu sama dengan tiga dan lambda dua sama dengan satu. Cek cepat dengan trik tadi: tiga tambah satu sama dengan empat, cocok dengan trace! Tiga kali satu sama dengan tiga, cocok dengan determinan! Terakhir, substitusikan tiap lambda kembali ke persamaan A minus lambda I kali v sama dengan nol untuk memperoleh vektor eigen satu satu dan satu minus satu.',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Visual eigenbasis coordinates showing orthogonal eigenvectors of symmetric matrix!
        const cx = 310;
        const cy = 370;
        const sc = 56;
        const M = [[2, 1], [1, 2]];
        drawCoordinatePlane(ctx, cx, cy, sc, { range: 4, M: [[1, 0], [0, 1]], clipRect: { x: 48, y: 76, w: 524, h: 556 }, showGhost: false });
        const toS = (x, y) => [cx + x * sc, cy - y * sc];
        const p1 = smooth(subP(p, 0.50, 0.72));
        const p2 = smooth(subP(p, 0.72, 0.92));
        drawVector(ctx, cx, cy, ...toS(1, 1), C.YELLOW, { progress: p1, width: 3.5, label: 'v₁=[1,1]ᵀ' });
        drawVector(ctx, cx, cy, ...toS(3, 3), C.YELLOW, { progress: subP(p, 0.60, 0.80), dashed: true, width: 2.2, label: '3v₁' });
        drawVector(ctx, cx, cy, ...toS(1, -1), C.PINK, { progress: p2, width: 3.5, label: 'v₂=[1,-1]ᵀ' });
        // Right-angle marker showing orthogonal eigenvectors (special property of symmetric matrices!)
        if (p2 > 0.5) {
          ctx.strokeStyle = C.GREEN;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(...toS(0.35, 0.35));
          ctx.lineTo(...toS(0.70, 0));
          ctx.lineTo(...toS(0.35, -0.35));
          ctx.stroke();
          drawSerif(ctx, '90° (Simetris!)', cx + 82, cy + 4, { size: 15, color: C.GREEN, align: 'left' });
        }

        drawStepList(
          ctx,
          { x: 596, y: 76, w: W - 648, h: 556 },
          [
            { label: '1 · Bentuk Matriks (A − λI)', spriteKey: 'caseA', color: C.CYAN, scale: 0.78 },
            { label: '2 · Polinomial Karakteristik det = 0', spriteKey: 'casePoly', color: C.WHITE, scale: 0.76 },
            { label: '3 · Eigenvalue & Eigenvector', spriteKey: 'caseRoots', color: C.YELLOW, scale: 0.76 },
            { label: '4 · Verifikasi Trace & Determinan', spriteKey: 'caseCheck', color: C.GREEN, scale: 0.80 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: A = [[2,1],[1,2]]' }
        );
      },
    },
    {
      id: 'physical_modes',
      chapter: '05 · Makna Fisis: 3 Mode Getaran Sistem',
      narration:
        'Nah, mengapa insinyur begitu tergila-gila pada eigenvalue? Karena pada sistem dinamis seperti suspensi kendaraan atau rangkaian RLC, eigenvalue dari matriks A menentukan nasib alami sistem dari waktu ke waktu! Jika semua eigenvalue bernilai real negatif, sistem meluruh halus tanpa memantul—disebut overdamped. Jika eigenvalue berupa bilangan kompleks konjugat dengan bagian real negatif, sistem bergetar meredam indah—disebut underdamped. Namun waspada: begitu ada satu saja eigenvalue dengan bagian real positif, getaran akan tumbuh eksponensial tak terkendali hingga sistem rusak atau tidak stabil!',
      draw(ctx, { W, H, p }) {
        const pw = 368;
        const gap = 26;
        const startX = (W - (pw * 3 + gap * 2)) / 2;

        // 1. Overdamped (real negative)
        drawFunctionPlot(
          ctx,
          { x: startX, y: 112, w: pw, h: 320 },
          [{ fn: (t) => 1.4 * Math.exp(-0.7 * t) - 0.4 * Math.exp(-2.2 * t), color: C.GREEN, progress: smooth(subP(p, 0.08, 0.40)), width: 3.2 }],
          { xRange: [0, 6], yRange: [-0.8, 1.4], title: '1 · Overdamped (λ = −1, −2)' }
        );
        drawSerif(ctx, 'Real Negatif → Meluruh tenang', startX + pw / 2, 466, { size: 19, color: C.GREEN, weight: 'bold', alpha: smooth(subP(p, 0.16, 0.34)) });

        // 2. Underdamped (complex conjugate, Re < 0)
        drawFunctionPlot(
          ctx,
          { x: startX + pw + gap, y: 112, w: pw, h: 320 },
          [{ fn: (t) => Math.exp(-0.45 * t) * Math.cos(3.4 * t), color: C.CYAN, progress: smooth(subP(p, 0.36, 0.68)), width: 3.2 }],
          { xRange: [0, 6], yRange: [-1.1, 1.2], title: '2 · Underdamped (λ = −0.5 ± j3.4)' }
        );
        drawSerif(ctx, 'Kompleks (Re < 0) → Osilasi meredam', startX + pw + gap + pw / 2, 466, { size: 19, color: C.CYAN, weight: 'bold', alpha: smooth(subP(p, 0.44, 0.62)) });

        // 3. Unstable (Re > 0)
        drawFunctionPlot(
          ctx,
          { x: startX + 2 * (pw + gap), y: 112, w: pw, h: 320 },
          [{ fn: (t) => 0.14 * Math.exp(0.45 * t) * Math.cos(3.2 * t), color: C.RED, progress: smooth(subP(p, 0.64, 0.94)), width: 3.2 }],
          { xRange: [0, 6], yRange: [-1.5, 1.5], title: '3 · Tidak Stabil (λ = +0.45 ± j3.2)' }
        );
        drawSerif(ctx, 'Re(λ) > 0 → Meledak eksponensial!', startX + 2 * (pw + gap) + pw / 2, 466, { size: 19, color: C.RED, weight: 'bold', alpha: smooth(subP(p, 0.72, 0.90)) });

        // Bottom summary bar
        drawCard(ctx, 72, 520, W - 144, 108, { fill: 'rgba(247,208,70,0.07)', stroke: C.YELLOW, radius: 12, alpha: smooth(subP(p, 0.78, 0.95)) });
        drawSerif(ctx, 'Kunci Emas:  Bagian Real Re(λ) mengatur Laju Peluruhan/Ledakan  ·  Bagian Imajiner Im(λ) mengatur Frekuensi Osilasi!', W / 2, 574, {
          size: 20,
          color: C.YELLOW,
          weight: 'bold',
          alpha: smooth(subP(p, 0.78, 0.95)),
        });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Sekarang kita tahu mode alami sistem ditentukan langsung oleh eigenvalue dan eigenvector. Di Bab Empat, kita akan memakai eigenvector tersebut untuk memecah matriks eksponensial e pangkat A t menjadi sebaris eksponensial sederhana, sehingga kita mampu menghitung solusi lengkap sistem kapan pun waktunya. Sampai jumpa di Bab Empat.',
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
            title: 'Bab 04 · Solusi Lengkap State-Space & Matriks Eksponensial eᴬᵗ',
            subtitle: 'Diagonalisasi P eᴰᵗ P⁻¹ serta Superposisi Respons Homogen + Paksa',
          },
          (c, box, tp) => {
            drawFunctionPlot(
              c,
              { x: box.x + 24, y: box.y + 24, w: box.w - 48, h: box.h - 48 },
              [
                { fn: (t) => Math.exp(-0.8 * t), color: C.CYAN, progress: tp, dashed: true, width: 2.2 },
                { fn: (t) => 0.7 * (1 - Math.exp(-0.8 * t)), color: C.PINK, progress: tp, dashed: true, width: 2.2 },
                { fn: (t) => Math.exp(-0.8 * t) + 0.7 * (1 - Math.exp(-0.8 * t)), color: C.YELLOW, progress: tp, width: 3.4 },
              ],
              { xRange: [0, 6], yRange: [0, 1.3], title: 'x(t) = Homogen + Paksa' }
            );
          }
        );
      },
    },
  ],
};
