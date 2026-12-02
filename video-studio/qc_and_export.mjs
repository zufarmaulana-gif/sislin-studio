import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { getTools } from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/env.mjs';

const { ffprobe } = getTools();
const distDir = 'C:/Users/Zufar/.gemini/antigravity/scratch/sislin-studio/video-studio/dist';
const BASE_URL = 'https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1';

const lessons = [];
let totalSec = 0;
let totalMB = 0;

for (let i = 1; i <= 10; i++) {
  const id = 'modul-' + String(i).padStart(2, '0');
  const mp4 = path.join(distDir, id + '.mp4');
  const meta = JSON.parse(fs.readFileSync(path.join(distDir, id + '.meta.json'), 'utf8'));
  const probeJson = JSON.parse(
    execFileSync(
      ffprobe,
      [
        '-v', 'error',
        '-show_entries', 'stream=codec_type,codec_name,width,height,pix_fmt,sample_rate,channels',
        '-show_entries', 'format=duration,size',
        '-of', 'json',
        mp4,
      ],
      { encoding: 'utf8' }
    )
  );
  const v = probeJson.streams.find((s) => s.codec_type === 'video');
  const a = probeJson.streams.find((s) => s.codec_type === 'audio');
  if (!v || v.codec_name !== 'h264' || v.pix_fmt !== 'yuv420p' || !a || a.codec_name !== 'aac') {
    throw new Error('QC FAILED for ' + id + ': ' + JSON.stringify(probeJson.streams));
  }
  const dur = Number(probeJson.format.duration);
  const mb = Number((Number(probeJson.format.size) / (1024 * 1024)).toFixed(2));
  totalSec += dur;
  totalMB += mb;
  console.log(`QC PASS ${id} | ${v.width}x${v.height} ${v.codec_name} (${v.pix_fmt}) | ${a.codec_name} ${a.sample_rate}Hz ${a.channels}ch | ${dur.toFixed(1)}s | ${mb} MB`);

  lessons.push({
    id: meta.id,
    moduleId: meta.moduleId,
    number: meta.number,
    title: meta.title,
    subtitle: meta.subtitle,
    durationSec: Math.round(dur),
    sizeMB: mb,
    videoUrl: `${BASE_URL}/${id}.mp4`,
    localFallbackUrl: `./videos/${id}.mp4`,
    downloadUrl: `${BASE_URL}/${id}.mp4`,
    chapters: meta.chapters,
    transcript: meta.transcript,
  });
}

const outTs = 'C:/Users/Zufar/.gemini/antigravity/scratch/sislin-studio/src/data/videoLessons.ts';
const content = [
  "import { VideoLesson } from './types';",
  '',
  '/**',
  ' * Generated directly from rendered 3Blue1Brown-style SISLIN Studio explainer videos (Modules 01–10).',
  ' * Videos are hosted on GitHub Releases (tag: videos-v1) for fast HTTP Range streaming & lightweight repo.',
  ' */',
  `export const VIDEO_LESSONS: VideoLesson[] = ${JSON.stringify(lessons, null, 2)};`,
  '',
  'export function getVideoByModuleId(moduleId: string): VideoLesson | undefined {',
  '  return VIDEO_LESSONS.find((v) => v.moduleId === moduleId);',
  '}',
  '',
].join('\n');

fs.writeFileSync(outTs, content, 'utf8');
console.log(`\nWrote ${outTs} | Total: ${(totalSec / 60).toFixed(1)} min | ${totalMB.toFixed(2)} MB`);
