import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const RENDERER =
  'C:\\Users\\Zufar\\.gemini\\config\\plugins\\learning-media-studio\\skills\\3b1b-math-explainer-video\\scripts\\render_episode.mjs';
const EP_DIR = 'C:\\Users\\Zufar\\.gemini\\antigravity\\scratch\\sislin-studio\\video-studio\\episodes';
const OUT_DIR = 'C:\\Users\\Zufar\\.gemini\\antigravity\\scratch\\sislin-studio\\video-studio\\dist';

const targets = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['modul-02', 'modul-03', 'modul-04', 'modul-05', 'modul-06', 'modul-07', 'modul-08', 'modul-09', 'modul-10'];

const CONCURRENCY = 3;

function runOne(id) {
  return new Promise((resolve, reject) => {
    const epPath = path.join(EP_DIR, `${id}.mjs`);
    const child = spawn(
      process.execPath,
      [
        RENDERER,
        '--episode', epPath,
        '--out', OUT_DIR,
        '--width', '1280',
        '--height', '720',
        '--fps', '30',
        '--preview-frames',
        '--subtitles',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );
    let log = '';
    child.stdout.on('data', (d) => {
      const s = d.toString();
      log += s;
      if (s.includes('DONE ->') || s.includes('Timeline locked:')) {
        process.stdout.write(`[${id}] ${s.trim()}\n`);
      }
    });
    child.stderr.on('data', (d) => { log += d.toString(); });
    child.on('close', (code) => {
      if (code === 0) resolve({ id, ok: true });
      else reject(new Error(`[${id}] failed (code ${code}):\n${log}`));
    });
  });
}

async function main() {
  const start = Date.now();
  const queue = [...targets];
  const results = [];
  const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length) {
      const id = queue.shift();
      console.log(`>> Starting ${id}...`);
      const res = await runOne(id);
      results.push(res);
    }
  });
  await Promise.all(workers);

  // Aggregate manifest of all 10 rendered videos
  const manifest = [];
  for (let i = 1; i <= 10; i++) {
    const id = `modul-${String(i).padStart(2, '0')}`;
    const metaPath = path.join(OUT_DIR, `${id}.meta.json`);
    if (fs.existsSync(metaPath)) {
      manifest.push(JSON.parse(fs.readFileSync(metaPath, 'utf8')));
    }
  }
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  const totalSec = manifest.reduce((a, m) => a + m.durationSec, 0);
  const totalMB = manifest.reduce((a, m) => a + m.sizeMB, 0);
  console.log(
    `\nALL DONE in ${((Date.now() - start) / 1000).toFixed(1)}s! ${manifest.length} videos, total ${(totalSec / 60).toFixed(1)} min, ${totalMB.toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
