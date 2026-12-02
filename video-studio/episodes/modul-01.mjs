import {
  C,
  clamp,
  lerp,
  smooth,
  smoother,
  subP,
  thereAndBack,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawNextPreviewCard,
  drawCoordinatePlane,
  drawVector,
  drawFunctionPlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-01',
  moduleId: 'mod-1-linearity-norms',
  number: 1,
  title: 'Sistem, Linearitas, Ruang Vektor & Norma',
  subtitle: 'Mengapa prinsip superposisi dan geometri ruang vektor menjadi fondasi seluruh Sistem Linier',
  language: 'id',
  formulas: {
    superpos: {
      tex: 'T\\{\\textcolor{#83C167}{\\alpha}\\,\\textcolor{#F7D046}{x_1(t)} + \\textcolor{#FC6255}{\\beta}\\,\\textcolor{#F472B6}{x_2(t)}\\} = \\textcolor{#83C167}{\\alpha}\\,T\\{\\textcolor{#F7D046}{x_1(t)}\\} + \\textcolor{#FC6255}{\\beta}\\,T\\{\\textcolor{#F472B6}{x_2(t)}\\}',
      fontSize: 34,
    },
    homo: {
      tex: '\\underbrace{T\\{\\textcolor{#83C167}{\\alpha} x\\} = \\textcolor{#83C167}{\\alpha} T\\{x\\}}_{\\text{Homogenitas (Skala)}}',
      fontSize: 32,
    },
    addit: {
      tex: '\\underbrace{T\\{x_1 + x_2\\} = T\\{x_1\\} + T\\{x_2\\}}_{\\text{Aditivitas (Penjumlahan)}}',
      fontSize: 32,
    },
    zeroRule: {
      tex: 'T\\{0\\} = 0 \\quad \\text{(Syarat perlu linearitas!)}',
      fontSize: 30,
      color: '#F7D046',
    },
    linCombo: {
      tex: '\\textcolor{#F7D046}{\\vec{v}} = \\textcolor{#83C167}{3\\,\\hat{\\imath}} + \\textcolor{#FC6255}{2\\,\\hat{\\jmath}}',
      fontSize: 38,
    },
    normsAll: {
      tex: '\\textcolor{#58C4DD}{\\|e\\|_1 = \\sum |e_i|}, \\qquad \\textcolor{#F7D046}{\\|e\\|_2 = \\sqrt{\\sum e_i^2}}, \\qquad \\textcolor{#FC6255}{\\|e\\|_\\infty = \\max_i |e_i|}',
      fontSize: 30,
    },
    ohmCase: {
      tex: 'y_1(t) = \\textcolor{#83C167}{5}\\,x(t) \\implies \\text{Lulus } T\\{0\\}=0 \\text{ \\& Superposisi}',
      fontSize: 27,
    },
    offsetCase: {
      tex: 'y_2(t) = 2x(t) + \\textcolor{#FC6255}{3} \\implies T\\{0\\} = \\textcolor{#FC6255}{3 \\neq 0} \\;(\\text{Nonlinear!})',
      fontSize: 27,
    },
    diodeCase: {
      tex: 'I = I_s\\!\\left(e^{\\frac{V_d}{\\eta V_T}} - 1\\right) \\implies \\text{Kurva eksponensial (Nonlinear)}',
      fontSize: 27,
    },
    errVec: {
      tex: '\\vec{e} = \\begin{bmatrix} 3 \\\\ -4 \\\\ 1 \\end{bmatrix} \\quad \\text{(vektor galat sinyal)}',
      fontSize: 30,
    },
    errL1: {
      tex: '\\textcolor{#58C4DD}{\\|e\\|_1} = |3| + |-4| + |1| = \\textcolor{#58C4DD}{8}',
      fontSize: 29,
    },
    errL2: {
      tex: '\\textcolor{#F7D046}{\\|e\\|_2} = \\sqrt{3^2 + (-4)^2 + 1^2} = \\sqrt{26} \\approx \\textcolor{#F7D046}{5.10}',
      fontSize: 29,
    },
    errLinf: {
      tex: '\\textcolor{#FC6255}{\\|e\\|_\\infty} = \\max(3, 4, 1) = \\textcolor{#FC6255}{4}',
      fontSize: 29,
    },
  },
  scenes: [
    // 0. Brand Iris Intro
    {
      id: 'intro',
      hideHeader: true,
      minDuration: 4.8,
      musicMood: 'swell',
      draw(ctx, { W, H, p, episode }) {
        drawSislinIrisIntro(ctx, W, H, p, episode.number, episode.title);
      },
    },

    // 1. Opening Quote
    {
      id: 'quote',
      hideHeader: true,
      minDuration: 9.0,
      musicMood: 'swell',
      narration: 'Matematika bukan sekadar tentang menghitung angka, melainkan seni melihat pola yang tersembunyi di balik perubahan.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Alam semesta berbicara dalam ' },
              { text: 'superposisi', color: C.CYAN },
              { text: ';' },
            ],
            [
              { text: 'memecah masalah rumit menjadi ' },
              { text: 'potongan sederhana', color: C.YELLOW },
              { text: '.”' },
            ],
          ],
          author: 'Semangat Analisis Sistem Linier',
        });
      },
    },

    // 2. Intuition Hook — Why Linearity Matters
    {
      id: 'hook',
      chapter: '01 · Mengapa Linearitas?',
      narration:
        'Pernahkah kamu bertanya, mengapa hampir seluruh teknologi modern—dari audio di ponselmu, suspensi kendaraan, hingga radar—selalu dimulai dengan satu kata ajaib: sistem linier? Di permukaan, sistem hanyalah kotak yang menerima sinyal masukan, lalu mengeluarkan sinyal keluaran. Tetapi, apa yang membuat sebuah sistem pantas disebut linier? Bukan sekadar garis lurus di kertas grafik, melainkan sebuah janji geometris yang sangat elegan.',
      draw(ctx, { W, H, p }) {
        const aIn = smooth(subP(p, 0, 0.14));
        drawSerif(ctx, 'Apa sebenarnya makna "Sistem Linier"?', W / 2, 86, {
          size: 34,
          color: C.WHITE,
          alpha: aIn,
        });

        // Signal Input -> System Black Box -> Signal Output animation
        const boxW = 240;
        const boxH = 128;
        const bx = W / 2 - boxW / 2;
        const by = H * 0.44 - boxH / 2;

        // Input waveform plot on left
        drawFunctionPlot(
          ctx,
          { x: 64, y: by - 26, w: 340, h: 180 },
          [
            {
              fn: (t) => 0.7 * Math.sin(2.4 * t) + 0.35 * Math.sin(5.5 * t),
              color: C.YELLOW,
              progress: smooth(subP(p, 0.12, 0.55)),
              dotAtEnd: true,
            },
          ],
          { xRange: [0, 6], yRange: [-1.3, 1.3], title: 'Masukan  x(t)', xLabel: 't', yLabel: 'x', alpha: smooth(subP(p, 0.08, 0.25)) }
        );

        // Arrow into system
        drawVector(ctx, 412, H * 0.44, bx - 10, H * 0.44, C.CYAN, {
          progress: smooth(subP(p, 0.22, 0.42)),
          width: 3,
        });

        // Glowing System T{} box
        const boxP = smooth(subP(p, 0.26, 0.46));
        drawCard(ctx, bx, by, boxW, boxH, {
          fill: 'rgba(88, 196, 221, 0.09)',
          stroke: C.CYAN,
          lineWidth: 2.4,
          radius: 14,
          alpha: boxP,
        });
        drawSerif(ctx, 'Sistem  T{ · }', W / 2, H * 0.44 - 12, { size: 30, color: C.CYAN, weight: 'bold', alpha: boxP });
        drawSerif(ctx, 'Hukum fisika / rangkaian', W / 2, H * 0.44 + 26, { size: 17, color: C.MUTED, italic: true, alpha: boxP });

        // Arrow out of system
        drawVector(ctx, bx + boxW + 10, H * 0.44, W - 412, H * 0.44, C.GREEN, {
          progress: smooth(subP(p, 0.44, 0.62)),
          width: 3,
        });

        // Output waveform plot on right (smoothed/filtered response)
        drawFunctionPlot(
          ctx,
          { x: W - 404, y: by - 26, w: 340, h: 180 },
          [
            {
              fn: (t) => 0.85 * Math.sin(2.4 * t - 0.5) + 0.12 * Math.sin(5.5 * t - 1.1),
              color: C.GREEN,
              progress: smooth(subP(p, 0.50, 0.88)),
              dotAtEnd: true,
            },
          ],
          { xRange: [0, 6], yRange: [-1.3, 1.3], title: 'Keluaran  y(t) = T{x(t)}', xLabel: 't', yLabel: 'y', alpha: smooth(subP(p, 0.42, 0.58)) }
        );

        // Bottom intuition hook banner
        const hookA = smooth(subP(p, 0.68, 0.86));
        drawCard(ctx, W / 2 - 390, H - 150, 780, 78, {
          fill: 'rgba(247, 208, 70, 0.07)',
          stroke: C.YELLOW,
          radius: 12,
          alpha: hookA,
        });
        drawSerif(ctx, 'Kunci sistem linier: jika sinyal rumit dipecah jadi komponen kecil,', W / 2, H - 124, {
          size: 21,
          color: C.WHITE,
          alpha: hookA,
        });
        drawSerif(ctx, 'keluarannya persis sama dengan menjumlahkan respons tiap komponen.', W / 2, H - 94, {
          size: 21,
          color: C.YELLOW,
          italic: true,
          alpha: hookA,
        });
      },
    },

    // 3. Geometric Intuition A: Homogeneity & Additivity visually
    {
      id: 'superposition_visual',
      chapter: '02 · Intuisi Superposisi',
      narration:
        'Janji sistem linier hanya terdiri dari dua syarat mutlak. Pertama, homogenitas: jika kita memperbesar amplitudo masukan dua kali lipat, keluarannya juga ikut membesar tepat dua kali lipat. Kedua, aditivitas: jika dua sinyal masuk bersamaan, keluarannya adalah penjumlahan murni dari masing-masing keluaran secara terpisah. Perhatikan bagaimana kedua gelombang kuning dan merah muda di kiri bergabung, dan sistem memprosesnya tanpa menciptakan distorsi silang sedikit pun.',
      draw(ctx, { W, H, p, sprites }) {
        const leftX = 64;
        const wPlot = 530;

        // Top-left: two separate input waves + scaled/summed
        const mixP = smooth(subP(p, 0.42, 0.72));
        drawFunctionPlot(
          ctx,
          { x: leftX, y: 74, w: wPlot, h: 250 },
          [
            { fn: (t) => 0.65 * Math.sin(1.9 * t), color: C.YELLOW, progress: smooth(subP(p, 0.04, 0.35)), width: 2.4 },
            { fn: (t) => 0.45 * Math.cos(3.8 * t), color: C.PINK, progress: smooth(subP(p, 0.25, 0.52)), width: 2.4 },
            {
              fn: (t) => 0.65 * Math.sin(1.9 * t) + 0.45 * Math.cos(3.8 * t),
              color: C.CYAN,
              progress: mixP,
              width: 3.2,
            },
          ],
          { xRange: [0, 6.5], yRange: [-1.4, 1.4], title: 'Masukan:  x₁(t) [kuning] + x₂(t) [pink] = Gabungan [biru]' }
        );

        // Bottom-left: linear system response matches exact sum
        drawFunctionPlot(
          ctx,
          { x: leftX, y: 362, w: wPlot, h: 270 },
          [
            { fn: (t) => 0.9 * Math.sin(1.9 * t - 0.35), color: C.YELLOW, dashed: true, progress: smooth(subP(p, 0.18, 0.45)), width: 1.9 },
            { fn: (t) => 0.55 * Math.cos(3.8 * t - 0.6), color: C.PINK, dashed: true, progress: smooth(subP(p, 0.35, 0.60)), width: 1.9 },
            {
              fn: (t) => 0.9 * Math.sin(1.9 * t - 0.35) + 0.55 * Math.cos(3.8 * t - 0.6),
              color: C.GREEN,
              progress: smooth(subP(p, 0.55, 0.92)),
              width: 3.4,
            },
          ],
          { xRange: [0, 6.5], yRange: [-1.7, 1.7], title: 'Keluaran Linier:  T{x₁ + x₂}  =  T{x₁} + T{x₂}' }
        );

        // Right side: Color-coded KaTeX axioms revealed in sync
        const rx = 640;
        const rw = W - rx - 56;
        drawCard(ctx, rx, 74, rw, 558, { fill: 'rgba(10,14,23,0.9)', stroke: C.BORDER, radius: 14 });
        drawSerif(ctx, 'Dua Syarat Mutlak Linearitas', rx + rw / 2, 118, { size: 26, color: C.WHITE, weight: 'bold' });

        drawSprite(ctx, sprites.homo, rx + rw / 2, 224, {
          maxWidth: rw - 48,
          reveal: subP(p, 0.08, 0.28),
        });
        drawSprite(ctx, sprites.addit, rx + rw / 2, 360, {
          maxWidth: rw - 48,
          reveal: subP(p, 0.34, 0.54),
        });
        drawSprite(ctx, sprites.zeroRule, rx + rw / 2, 496, {
          maxWidth: rw - 48,
          reveal: subP(p, 0.68, 0.84),
          box: { color: C.YELLOW, progress: subP(p, 0.78, 0.94) },
        });
        drawSerif(ctx, 'Uji cepat: masukkan x = 0. Jika hasil ≠ 0, pasti nonlinear!', rx + rw / 2, 578, {
          size: 17,
          color: C.MUTED,
          italic: true,
          alpha: smooth(subP(p, 0.78, 0.92)),
        });
      },
    },

    // 4. Geometric Intuition B: Linear Grid vs Nonlinear Distortion + Vector Space Basis
    {
      id: 'vector_space_grid',
      chapter: '03 · Ruang Vektor & Basis',
      narration:
        'Sekarang bayangkan secara geometris. Dalam sudut pandang ruang vektor, setiap sinyal atau titik data adalah sebuah vektor yang dibangun dari kombinasi linier vektor-vektor basis: i topi berwarna hijau dan j topi berwarna merah. Ketika sistem bersifat linier, seluruh garis grid koordinat tetap lurus, sejajar, dan titik nol tetap diam di tempatnya. Bandingkan ketika muncul komponen nonlinear—seperti geseran konstan atau pangkat kuadrat: grid langsung melengkung dan titik nol ikut bergeser!',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.38;
        const cy = H * 0.53;
        const scale = 58;

        // First half: pure linear combo & clean grid; second half: brief nonlinear warp comparison
        const showWarp = subP(p, 0.62, 0.92);
        const warpAmt = thereAndBack(showWarp);

        drawCoordinatePlane(ctx, cx, cy, scale, {
          range: 5,
          clipRect: { x: 48, y: 66, w: 720, h: 600 },
          originDot: true,
          nonlinearMap:
            warpAmt > 0.005
              ? (x, y) => [x + 0.16 * warpAmt * y * y + 0.55 * warpAmt, y + 0.14 * warpAmt * Math.sin(x * 1.4)]
              : null,
        });

        // Basis vectors i-hat (green) and j-hat (red) + linear combination v = 3i + 2j (yellow)
        const toS = (x, y) => [cx + x * scale, cy - y * scale];
        const [ox, oy] = toS(0, 0);

        const basisP = smooth(subP(p, 0.10, 0.30));
        const comboP = smooth(subP(p, 0.28, 0.54));

        if (warpAmt < 0.25) {
          const dim = 1 - warpAmt * 4;
          drawVector(ctx, ox, oy, ...toS(1, 0), C.GREEN, { progress: basisP, alpha: dim, label: 'î', labelOffset: [8, 18] });
          drawVector(ctx, ox, oy, ...toS(0, 1), C.RED, { progress: basisP, alpha: dim, label: 'ĵ', labelOffset: [-20, -6] });

          // Scaled components 3i and 2j head-to-tail
          drawVector(ctx, ox, oy, ...toS(3, 0), C.GREEN, { progress: comboP, alpha: dim * 0.8, dashed: true, width: 2.5, label: '3î', labelOffset: [4, 20] });
          drawVector(ctx, ...toS(3, 0), ...toS(3, 2), C.RED, { progress: subP(comboP, 0.3, 1), alpha: dim * 0.8, dashed: true, width: 2.5, label: '2ĵ', labelOffset: [16, 4] });
          drawVector(ctx, ox, oy, ...toS(3, 2), C.YELLOW, { progress: subP(comboP, 0.5, 1), alpha: dim, width: 3.8, label: 'v', labelOffset: [12, -12] });
        }

        // Right floating explanatory card
        const rx = 796;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 96, rw, 530, { fill: 'rgba(10,14,23,0.92)', stroke: warpAmt > 0.15 ? C.RED : C.CYAN, radius: 14 });
        drawSerif(ctx, warpAmt > 0.15 ? 'Transformasi Nonlinear!' : 'Kombinasi Linier Basis', rx + rw / 2, 142, {
          size: 24,
          color: warpAmt > 0.15 ? C.RED : C.CYAN,
          weight: 'bold',
        });

        drawSprite(ctx, sprites.linCombo, rx + rw / 2, 232, {
          maxWidth: rw - 36,
          reveal: subP(p, 0.25, 0.45),
        });

        const bulletY = 330;
        const lines =
          warpAmt > 0.15
            ? [
                ['• Garis lurus melengkung', C.RED],
                ['• Titik asal (0,0) bergeser', C.RED],
                ['• Prinsip superposisi gugur!', C.YELLOW],
              ]
            : [
                ['• Basis î & ĵ merentang ruang', C.GREEN],
                ['• Semua sinyal = vektor kombinasi', C.WHITE],
                ['• Garis lurus tetap lurus & sejajar', C.CYAN],
                ['• Titik asal tetap diam: T{0} = 0', C.YELLOW],
              ];
        lines.forEach(([txt, col], idx) => {
          drawSerif(ctx, txt, rx + 26, bulletY + idx * 52, {
            size: 19,
            color: col,
            align: 'left',
            alpha: smooth(subP(p, 0.18 + idx * 0.08, 0.35 + idx * 0.08)),
          });
        });
      },
    },

    // 5. Pause & Ponder + Master Superposition Theorem & Vector Norms
    {
      id: 'pause_theorem',
      chapter: '04 · Teorema Utama & Norma',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: bayangkan bagaimana L1, L2, dan L∞ mengukur "besar" galat secara berbeda...',
      postPad: 2.3,
      narration:
        'Gabungkan kedua aksioma tadi, dan kita memperoleh Persamaan Master Superposisi. Inilah tulang punggung seluruh kuliah Sistem Linier. Dan begitu sinyal hidup di dalam ruang vektor, kita juga butuh penggaris untuk mengukur besar energi atau error-nya—itulah norma vektor: L1 menjumlahkan nilai mutlak, L2 adalah jarak Euclidean dan akar energi, sementara L tak hingga langsung menunjuk satu lonjakan galat terburuk. Berhenti sejenak dan resapi perbedaan ketiganya.',
      draw(ctx, { W, H, p, sprites }) {
        // Top master boxed Superposition formula
        drawCard(ctx, 72, 68, W - 144, 152, { fill: 'rgba(10,14,23,0.92)', stroke: C.YELLOW, lineWidth: 2, radius: 14 });
        drawSerif(ctx, 'Prinsip Superposisi (Uji Tunggal Sistem Linier)', W / 2, 100, { size: 21, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.superpos, W / 2, 160, {
          maxWidth: W - 200,
          reveal: subP(p, 0.03, 0.24),
        });

        // Bottom: 3 visual Unit Balls of L1 (diamond), L2 (circle), L_inf (square) side by side!
        const normP = smooth(subP(p, 0.32, 0.68));
        const cards = [
          { title: 'Norma L1 (Manhattan)', sub: 'Jumlah mutlak |x| + |y|', color: C.CYAN, kind: 'l1' },
          { title: 'Norma L2 (Euclidean)', sub: 'Jarak & Energi √(x² + y²)', color: C.YELLOW, kind: 'l2' },
          { title: 'Norma L∞ (Chebyshev)', sub: 'Puncak error terburuk max|xᵢ|', color: C.RED, kind: 'linf' },
        ];
        const cw = 356;
        const gap = 28;
        const startX = (W - (cw * 3 + gap * 2)) / 2;
        const cyTop = 250;
        const ch = 264;

        cards.forEach((c, idx) => {
          const lp = smooth(subP(normP, idx * 0.22, idx * 0.22 + 0.55));
          const x = startX + idx * (cw + gap);
          drawCard(ctx, x, cyTop, cw, ch, { fill: 'rgba(10,14,23,0.9)', stroke: c.color, radius: 12, alpha: lp });
          drawSerif(ctx, c.title, x + cw / 2, cyTop + 28, { size: 20, color: c.color, weight: 'bold', alpha: lp });
          drawSerif(ctx, c.sub, x + cw / 2, cyTop + 54, { size: 15, color: C.MUTED, alpha: lp });

          // Unit ball ||v|| = 1 geometry!
          const bx = x + cw / 2;
          const by = cyTop + 162;
          const R = 68;
          ctx.save();
          ctx.globalAlpha = lp;
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(bx - R - 18, by); ctx.lineTo(bx + R + 18, by);
          ctx.moveTo(bx, by - R - 18); ctx.lineTo(bx, by + R + 18);
          ctx.stroke();

          ctx.strokeStyle = c.color;
          ctx.fillStyle = c.kind === 'l1' ? 'rgba(88,196,221,0.15)' : c.kind === 'l2' ? 'rgba(247,208,70,0.16)' : 'rgba(252,98,85,0.16)';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          if (c.kind === 'l1') {
            ctx.moveTo(bx, by - R); ctx.lineTo(bx + R, by); ctx.lineTo(bx, by + R); ctx.lineTo(bx - R, by);
            ctx.closePath();
          } else if (c.kind === 'l2') {
            ctx.arc(bx, by, R, 0, Math.PI * 2);
          } else {
            ctx.rect(bx - R, by - R, R * 2, R * 2);
          }
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });

        // Formula strip underneath
        drawSprite(ctx, sprites.normsAll, W / 2, 574, {
          maxWidth: W - 140,
          reveal: subP(p, 0.56, 0.78),
        });
      },
    },

    // 6. Animated Worked Case Study Part 1: Testing 3 Real Systems (Ohm vs Offset vs Diode)
    {
      id: 'case_linearity',
      chapter: '05 · Studi Kasus 1: Uji Linearitas',
      narration:
        'Mari kita uji intuisi ini pada studi kasus klasik ujian: bandingkan tiga sistem nyata. Pertama, resistor ideal Hukum Ohm: y sama dengan lima kali x. Kurvanya lurus tepat melewati titik nol, lulus penuh uji superposisi—maka ia linier. Kedua, sensor dengan offset: y sama dengan dua x ditambah tiga. Hati-hati! Meski grafiknya terlihat seperti garis lurus di SMA, saat masukan nol keluarannya justru tiga! Syarat T nol sama dengan nol langsung dilanggar, jadi sistem ini nonlinear. Ketiga, kurva eksponensial dioda yang jelas melengkung—juga nonlinear.',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Live 3-curve Input-Output characteristic plot
        const p1 = smooth(subP(p, 0.08, 0.34));
        const p2 = smooth(subP(p, 0.38, 0.66));
        const p3 = smooth(subP(p, 0.68, 0.92));

        drawFunctionPlot(
          ctx,
          { x: 56, y: 80, w: 540, h: 552 },
          [
            { fn: (x) => 1.2 * x, color: C.GREEN, progress: p1, width: 3.4 },
            { fn: (x) => 0.8 * x + 1.4, color: C.RED, progress: p2, width: 3.2, dashed: true },
            { fn: (x) => 0.35 * (Math.exp(1.15 * x) - 1), color: C.PINK, progress: p3, width: 3.2 },
          ],
          {
            xRange: [-2.5, 2.8],
            yRange: [-3.5, 4.5],
            xLabel: 'Masukan x',
            yLabel: 'Keluaran y',
            title: 'Karakteristik Masukan → Keluaran (Perhatikan Titik Asal!)',
          }
        );

        // Highlight Origin (0,0) vs Offset (0, 1.4)
        const ox = 56 + 48 + ((0 - -2.5) / 5.3) * (540 - 68);
        const oy0 = 80 + 36 + (552 - 70) - ((0 - -3.5) / 8.0) * (552 - 70);
        const oyOff = 80 + 36 + (552 - 70) - ((1.4 - -3.5) / 8.0) * (552 - 70);
        if (p1 > 0.4) {
          ctx.fillStyle = C.GREEN;
          ctx.beginPath(); ctx.arc(ox, oy0, 6.5, 0, Math.PI * 2); ctx.fill();
        }
        if (p2 > 0.4) {
          ctx.fillStyle = C.RED;
          ctx.beginPath(); ctx.arc(ox, oyOff, 7.5, 0, Math.PI * 2); ctx.fill();
          drawSerif(ctx, 'T{0} = 3 ≠ 0!', ox + 16, oyOff - 4, { size: 17, color: C.RED, align: 'left', weight: 'bold' });
        }

        // Right: Step-by-step worked verdict cards
        drawStepList(
          ctx,
          { x: 626, y: 80, w: W - 682, h: 552 },
          [
            { label: '1 · Hukum Ohm [LINIER]', spriteKey: 'ohmCase', color: C.GREEN, scale: 0.78 },
            { label: '2 · Sistem Offset [JEBAKAN NONLINEAR]', spriteKey: 'offsetCase', color: C.RED, scale: 0.78 },
            { label: '3 · Dioda Semikonduktor [NONLINEAR]', spriteKey: 'diodeCase', color: C.PINK, scale: 0.78 },
          ],
          p,
          sprites,
          { title: 'Hasil Uji Formal 3 Sistem Fisik' }
        );
      },
    },

    // 7. Animated Worked Case Study Part 2: Computing L1, L2, L_inf for Error Vector e = [3, -4, 1]
    {
      id: 'case_norms',
      chapter: '06 · Studi Kasus 2: Norma Galat Sinyal',
      narration:
        'Sekarang mari kita hitung langsung sebuah vektor galat sinyal tiga sampel: e sama dengan tiga, minus empat, dan satu. Untuk norma L1, kita jumlahkan seluruh nilai mutlaknya: tiga tambah empat tambah satu menghasilkan delapan. Untuk norma L2, kita kuadratkan tiap elemen lalu diakarkan: akar dari sembilan tambah enam belas tambah satu, yaitu akar dua puluh enam, sekitar lima koma satu nol—kuadratnya, dua puluh enam, tepat menyatakan total energi galat. Sedangkan norma L tak hingga langsung mengambil lonjakan terbesar mutlaknya, yaitu empat.',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Stem bar visualization of e = [3, -4, 1] + comparison bars for L1=8, L2=5.10, Linf=4
        drawFunctionPlot(
          ctx,
          { x: 56, y: 80, w: 530, h: 268 },
          [
            {
              stems: [[1, 3], [2, -4], [3, 1]],
              color: C.YELLOW,
              progress: smooth(subP(p, 0.04, 0.25)),
            },
          ],
          { xRange: [0, 4], yRange: [-5, 4.5], xLabel: 'Sampel ke-i', yLabel: 'e[i]', title: 'Vektor Galat Sinyal  e = [3, -4, 1]ᵀ' }
        );

        // Bar chart comparing ||e||_1 = 8, ||e||_2 = 5.10, ||e||_inf = 4
        drawCard(ctx, 56, 372, 530, 260, { fill: 'rgba(10,14,23,0.9)', stroke: C.BORDER, radius: 12 });
        drawSerif(ctx, 'Perbandingan Besar Norma:  ||e||∞  ≤  ||e||2  ≤  ||e||1', 56 + 265, 404, { size: 18, color: C.WHITE });
        const bars = [
          { lbl: 'L1 = 8.00', val: 8.0, color: C.CYAN, prog: smooth(subP(p, 0.25, 0.45)) },
          { lbl: 'L2 = 5.10', val: 5.1, color: C.YELLOW, prog: smooth(subP(p, 0.48, 0.70)) },
          { lbl: 'L∞ = 4.00', val: 4.0, color: C.RED, prog: smooth(subP(p, 0.74, 0.90)) },
        ];
        bars.forEach((b, i) => {
          const y = 448 + i * 56;
          drawSerif(ctx, b.lbl, 80, y + 15, { size: 18, color: b.color, align: 'left', weight: 'bold' });
          const maxW = 340;
          const bw = (b.val / 8.5) * maxW * b.prog;
          drawCard(ctx, 196, y, Math.max(4, bw), 30, { fill: b.color, stroke: null, radius: 6, alpha: 0.85 });
        });

        // Right: Worked step list with exact KaTeX derivations
        drawStepList(
          ctx,
          { x: 616, y: 80, w: W - 672, h: 552 },
          [
            { label: 'DIKETAHUI', spriteKey: 'errVec', color: C.WHITE, scale: 0.82 },
            { label: '1 · Norma L1 (Total Deviasi Mutlak)', spriteKey: 'errL1', color: C.CYAN, scale: 0.82 },
            { label: '2 · Norma L2 (Akar Energi = √26)', spriteKey: 'errL2', color: C.YELLOW, scale: 0.82 },
            { label: '3 · Norma L∞ (Lonjakan Terburuk)', spriteKey: 'errLinf', color: C.RED, scale: 0.82 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: 3 Norma Vektor Galat' }
        );
      },
    },

    // 8. Engineering Takeaway & Exam Trap
    {
      id: 'takeaway',
      chapter: '07 · Makna Fisis & Jebakan Ujian',
      narration:
        'Jadi ingat selalu dua hal emas dari bab pertama ini. Pertama, jangan pernah tertipu oleh persamaan yang sekadar berbentuk garis lurus seperti y sama dengan m x tambah c—selalu jalankan uji cepat T nol sama dengan nol. Kedua, ketika nanti kamu mendesain kontroler atau filter, pilihan norma menentukan prioritas rekayasamu: L2 menjaga total energi tetap hemat, sedangkan L tak hingga melindungi komponen agar tidak pernah melewati batas aman tegangan puncak.',
      draw(ctx, { W, H, p }) {
        drawSerif(ctx, 'Ringkasan Intuisi Bab 01', W / 2, 92, { size: 34, color: C.WHITE, alpha: smooth(subP(p, 0, 0.14)) });

        const a1 = smooth(subP(p, 0.10, 0.34));
        drawCard(ctx, 90, 154, W - 180, 195, { fill: 'rgba(252,98,85,0.08)', stroke: C.RED, radius: 14, alpha: a1 });
        drawSerif(ctx, 'Jebakan Klasik Ujian: Garis Lurus ≠ Sistem Linier!', 126, 196, { size: 24, color: C.RED, align: 'left', weight: 'bold', alpha: a1 });
        drawSerif(ctx, 'Fungsi affine y = mx + c dengan c ≠ 0 gagal memenuhi T{0} = 0.', 126, 244, { size: 21, color: C.WHITE, align: 'left', alpha: a1 });
        drawSerif(ctx, 'Selalu buktikan DUA syarat: Homogenitas & Aditivitas sekaligus via Superposisi.', 126, 286, { size: 20, color: C.MUTED, align: 'left', italic: true, alpha: a1 });

        const a2 = smooth(subP(p, 0.48, 0.72));
        drawCard(ctx, 90, 386, W - 180, 210, { fill: 'rgba(88,196,221,0.08)', stroke: C.CYAN, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Kapan Pakai Norma L1, L2, atau L∞ di Dunia Nyata?', 126, 428, { size: 24, color: C.CYAN, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• L1 → Kompresi sinyal jarang (sparse) & ketahanan terhadap outlier', 126, 476, { size: 20, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• L2 → Meminimalkan daya/energi galat rata-rata (least-squares)', 126, 514, { size: 20, color: C.YELLOW, align: 'left', alpha: a2 });
        drawSerif(ctx, '• L∞ → Menjamin lonjakan error terburuk tidak merusak perangkat keras', 126, 552, { size: 20, color: C.GREEN, align: 'left', alpha: a2 });
      },
    },

    // 9. Next Episode Preview Card
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Di video berikutnya, kita akan melihat bagaimana seluruh transformasi linier ruang ini diringkas ke dalam satu benda ajaib: matriks, dan bagaimana ia melahirkan model ruang keadaan atau State-Space dari sistem mekanik dan listrik. Sampai jumpa di Bab Dua.',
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
            title: 'Bab 02 · Matriks, Transformasi Linier & Model State-Space',
            subtitle: 'Menyaksikan kolom matriks menggerakkan ruang & menurunkan ẋ = Ax + Bu',
          },
          (c, box, tp) => {
            const mP = smoother(subP(tp, 0.1, 0.8));
            const M = [
              [lerp(1, 1.8, mP), lerp(0, 0.9, mP)],
              [lerp(0, 0.5, mP), lerp(1, 1.2, mP)],
            ];
            const cx = box.x + box.w / 2;
            const cy = box.y + box.h / 2;
            const sc = 46;
            drawCoordinatePlane(c, cx, cy, sc, { range: 8, M, showTicks: false, clipRect: box });
            drawVector(c, cx, cy, cx + M[0][0] * sc, cy - M[1][0] * sc, C.GREEN, { width: 3.2 });
            drawVector(c, cx, cy, cx + M[0][1] * sc, cy - M[1][1] * sc, C.RED, { width: 3.2 });
          }
        );
      },
    },
  ],
};
