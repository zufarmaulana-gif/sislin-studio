import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Generate a crisp 256x256 RGBA PNG + ICO desktop icon for SISLIN Studio
// Design: Graphite dark rounded tile (#141415) with hairline rim, muted baseline,
// off-white damped sinusoidal step response (#ededed), and oscilloscope amber peak dot (#e5a94c).
const W = 256;
const H = 256;
const rgba = Buffer.alloc(W * H * 4);

function blendPixel(x, y, r, g, b, alpha) {
  if (x < 0 || x >= W || y < 0 || y >= H || alpha <= 0) return;
  const a = Math.min(1, alpha);
  const idx = (y * W + x) * 4;
  const dstA = rgba[idx + 3] / 255;
  const outA = a + dstA * (1 - a);
  if (outA <= 0) return;
  rgba[idx] = Math.round((r * a + rgba[idx] * dstA * (1 - a)) / outA);
  rgba[idx + 1] = Math.round((g * a + rgba[idx + 1] * dstA * (1 - a)) / outA);
  rgba[idx + 2] = Math.round((b * a + rgba[idx + 2] * dstA * (1 - a)) / outA);
  rgba[idx + 3] = Math.round(outA * 255);
}

// Signed distance to rounded box centered at (cx, cy) with half-extents (hx, hy) and radius r
function sdRoundedBox(x, y, cx, cy, hx, hy, rad) {
  const qx = Math.abs(x - cx) - hx + rad;
  const qy = Math.abs(y - cy) - hy + rad;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
}

// Distance from point (px, py) to line segment (ax, ay)-(bx, by)
function distToSegment(px, py, ax, ay, bx, by) {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return Math.hypot(px - ax, py - ay);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(px - bx, py - by);
  const t = c1 / c2;
  return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
}

// Cubic Bezier helper matching SislinMark scaled to 256x256
function evalCubic(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

// Scale factor from 24x24 viewBox to 256x256 tile with generous inner padding
const scale = (v) => 20 + (v / 24) * 216;
const waveSegments = [
  [[3, 16.5], [5.2, 16.5], [6.4, 5.5], [8.8, 5.5]],
  [[8.8, 5.5], [11.2, 5.5], [11.6, 18.5], [13.8, 18.5]],
  [[13.8, 18.5], [15.8, 18.5], [16.4, 13.0], [18.2, 13.0]],
  [[18.2, 13.0], [19.5, 13.0], [20.2, 15.2], [21.0, 15.2]],
];

const polyPts = [];
for (const [p0, p1, p2, p3] of waveSegments) {
  const s0 = [scale(p0[0]), scale(p0[1])];
  const s1 = [scale(p1[0]), scale(p1[1])];
  const s2 = [scale(p2[0]), scale(p2[1])];
  const s3 = [scale(p3[0]), scale(p3[1])];
  const steps = 40;
  for (let i = 0; i < steps; i++) {
    polyPts.push(evalCubic(s0, s1, s2, s3, i / steps));
  }
}
polyPts.push([scale(21.0), scale(15.2)]);

const baselineY = scale(16.5);
const baselineX0 = scale(3);
const baselineX1 = scale(21);
const peakX = scale(8.8);
const peakY = scale(5.5);

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    // 1. Rounded graphite tile (#141415 -> subtle top highlight #1c1c1f)
    const sd = sdRoundedBox(x + 0.5, y + 0.5, 128, 128, 112, 112, 50);
    if (sd < 1.2) {
      const tileCov = Math.max(0, Math.min(1, 0.7 - sd));
      const vGrad = (y - 16) / 224;
      const baseR = Math.round(25 - vGrad * 6);
      const baseG = Math.round(25 - vGrad * 6);
      const baseB = Math.round(27 - vGrad * 6);
      blendPixel(x, y, baseR, baseG, baseB, tileCov);

      // Hairline rim (3px wide inner border)
      if (sd > -3.5 && sd < 0.8) {
        const rimAlpha = Math.max(0, Math.min(1, 1 - Math.abs(sd + 1.4) / 1.8)) * 0.16 * tileCov;
        blendPixel(x, y, 237, 237, 237, rimAlpha);
      }

      // 2. Subtle baseline axis
      const dAxis = distToSegment(x + 0.5, y + 0.5, baselineX0, baselineY, baselineX1, baselineY);
      if (dAxis < 4.5) {
        const cov = Math.max(0, Math.min(1, 3.0 - dAxis)) * 0.28;
        blendPixel(x, y, 237, 237, 237, cov);
      }

      // 3. Damped sinusoid polyline (#ededed, radius 7.5px)
      let minWaveDist = 999;
      for (let i = 0; i < polyPts.length - 1; i++) {
        const d = distToSegment(
          x + 0.5,
          y + 0.5,
          polyPts[i][0],
          polyPts[i][1],
          polyPts[i + 1][0],
          polyPts[i + 1][1]
        );
        if (d < minWaveDist) minWaveDist = d;
      }
      if (minWaveDist < 9.0) {
        const cov = Math.max(0, Math.min(1, 7.6 - minWaveDist));
        blendPixel(x, y, 237, 237, 237, cov);
      }

      // 4. Peak oscilloscope amber dot (#e5a94c) with clean graphite separation ring
      const dPeak = Math.hypot(x + 0.5 - peakX, y + 0.5 - peakY);
      if (dPeak < 20.5) {
        const ringCov = Math.max(0, Math.min(1, 19.2 - dPeak));
        blendPixel(x, y, 21, 21, 23, ringCov);
      }
      if (dPeak < 15.0) {
        const dotCov = Math.max(0, Math.min(1, 13.8 - dPeak));
        blendPixel(x, y, 229, 169, 76, dotCov);
      }
    }
  }
}

// Encode PNG manually with CRC32
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

const rawRows = Buffer.alloc(H * (1 + W * 4));
for (let y = 0; y < H; y++) {
  rawRows[y * (1 + W * 4)] = 0;
  rgba.copy(rawRows, y * (1 + W * 4) + 1, y * W * 4, (y + 1) * W * 4);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;
ihdr[9] = 6;
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  makeChunk('IHDR', ihdr),
  makeChunk('IDAT', zlib.deflateSync(rawRows)),
  makeChunk('IEND', Buffer.alloc(0)),
]);

// Build Vista+ PNG-in-ICO 256x256 container (22-byte header + PNG payload)
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // type: ICO
icoHeader.writeUInt16LE(1, 4); // count: 1 image
icoHeader[6] = 0; // width 256 (0 = 256)
icoHeader[7] = 0; // height 256 (0 = 256)
icoHeader[8] = 0; // color palette
icoHeader[9] = 0; // reserved
icoHeader.writeUInt16LE(1, 10); // color planes
icoHeader.writeUInt16LE(32, 12); // bits per pixel
icoHeader.writeUInt32LE(png.length, 14); // image size
icoHeader.writeUInt32LE(22, 18); // offset to image data
const ico = Buffer.concat([icoHeader, png]);

const outDir = path.resolve('build');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon.png'), png);
fs.writeFileSync(path.join(outDir, 'icon.ico'), ico);
console.log('Generated build/icon.png:', png.length, 'bytes & build/icon.ico:', ico.length, 'bytes');
