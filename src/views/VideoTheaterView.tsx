import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Compass,
  Download,
  FileText,
  Film,
  MessageSquare,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { VIDEO_LESSONS } from '../data/videoLessons';
import { LabId } from '../data/types';
import { MathTex } from '../components/MathTex';

interface VideoTheaterViewProps {
  selectedVideoId: string;
  onSelectVideo: (videoId: string) => void;
  watchedVideoIds: string[];
  onToggleWatched: (videoId: string) => void;
  onMarkWatched: (videoId: string) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onOpenAiForModule: (moduleId: string) => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 1.75];

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export const VideoTheaterView: React.FC<VideoTheaterViewProps> = ({
  selectedVideoId,
  onSelectVideo,
  watchedVideoIds,
  onToggleWatched,
  onMarkWatched,
  onOpenModule,
  onOpenLab,
  onOpenAiForModule,
}) => {
  const [trackFilter, setTrackFilter] = useState<'all' | 'core-uas' | 'extended'>('all');
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [useFallbackSrc, setUseFallbackSrc] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const currentIdx = Math.max(
    0,
    VIDEO_LESSONS.findIndex((v) => v.id === selectedVideoId)
  );
  const lesson = VIDEO_LESSONS[currentIdx] ?? VIDEO_LESSONS[0];
  const prevLesson = currentIdx > 0 ? VIDEO_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < VIDEO_LESSONS.length - 1 ? VIDEO_LESSONS[currentIdx + 1] : null;

  const linkedModule = useMemo(
    () => CURRICULUM_MODULES.find((m) => m.id === lesson.moduleId) ?? CURRICULUM_MODULES[0],
    [lesson.moduleId]
  );

  const filteredLessons = useMemo(() => {
    if (trackFilter === 'all') return VIDEO_LESSONS;
    return VIDEO_LESSONS.filter((v) => {
      const m = CURRICULUM_MODULES.find((cm) => cm.id === v.moduleId);
      return m?.track === trackFilter;
    });
  }, [trackFilter]);

  const isWatched = watchedVideoIds.includes(lesson.id);

  // Reset player state cleanly when switching episodes
  useEffect(() => {
    setCurrentTime(0);
    setMediaError(null);
    setUseFallbackSrc(false);
    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      el.playbackRate = playbackRate;
    }
  }, [lesson.id]);

  // Apply playback speed changes live
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const activeChapterIdx = useMemo(() => {
    let idx = -1;
    for (let i = 0; i < lesson.chapters.length; i++) {
      if (currentTime >= lesson.chapters[i].startSec - 0.5) idx = i;
    }
    return idx;
  }, [lesson.chapters, currentTime]);

  const totalDurationMin = useMemo(
    () => (VIDEO_LESSONS.reduce((acc, v) => acc + v.durationSec, 0) / 60).toFixed(0),
    []
  );

  const activeSrc = useFallbackSrc ? lesson.localFallbackUrl : lesson.videoUrl;

  const seekTo = (sec: number, autoPlay = true) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(sec, el.duration || lesson.durationSec));
    setCurrentTime(el.currentTime);
    if (autoPlay && el.paused) {
      el.play().catch(() => {
        // Autoplay blocked until direct click
      });
    }
  };

  const skipBy = (delta: number) => {
    const el = videoRef.current;
    if (!el) return;
    seekTo(el.currentTime + delta, false);
  };

  const selectEpisode = (id: string) => {
    onSelectVideo(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sticky Playlist Column — locked while scrolling theater notes & transcript */}
      <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[76px] self-start lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:pr-1 space-y-3">
        <div className="flex gap-1 p-1 rounded-lg bg-[#0f0f10] border border-white/[0.08]">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'core-uas', label: 'Inti UAS' },
            { id: 'extended', label: 'Pengayaan' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setTrackFilter(f.id as 'all' | 'core-uas' | 'extended')}
              className={`flex-1 min-h-[32px] rounded-md text-[13.5px] cursor-pointer transition-colors duration-150 ${
                trackFilter === f.id
                  ? 'bg-[#232325] text-[#ededed] font-medium'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {filteredLessons.map((v) => {
            const active = v.id === lesson.id;
            const watched = watchedVideoIds.includes(v.id);
            const mod = CURRICULUM_MODULES.find((m) => m.id === v.moduleId);
            return (
              <button
                key={v.id}
                onClick={() => selectEpisode(v.id)}
                className={`w-full min-h-[46px] px-3 py-2 rounded-lg flex items-center gap-2.5 text-left cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'nav-active-row text-[#ededed]'
                    : 'border border-transparent text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-[12.5px] tabular-nums text-[#85858b] w-5 shrink-0">
                  {String(v.number).padStart(2, '0')}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: mod?.track === 'core-uas' ? '#e5a94c' : '#52525b' }}
                />
                <span className="text-[14px] truncate flex-1">
                  {mod?.shortTitle ?? v.title}
                </span>
                <span className="font-mono text-[11.5px] tabular-nums text-[#85858b] shrink-0">
                  {formatClock(v.durationSec)}
                </span>
                {watched ? (
                  <Check className="w-4 h-4 text-[#4cc38a] shrink-0" strokeWidth={1.75} />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                )}
              </button>
            );
          })}
        </div>

        {/* Quiet playlist progress summary */}
        <div className="surface-card rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#85858b]">Progres tonton</span>
            <span className="font-mono tabular-nums text-[#ededed]">
              {watchedVideoIds.length}/{VIDEO_LESSONS.length} video
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full bg-[#4cc38a] transition-[width] duration-300"
              style={{ width: `${Math.round((watchedVideoIds.length / VIDEO_LESSONS.length) * 100)}%` }}
            />
          </div>
          <div className="text-[12px] text-[#85858b]">
            Seri lengkap · ~{totalDurationMin} menit animasi 3Blue1Brown
          </div>
        </div>
      </div>

      {/* Main Theater Column */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* 1. Episode Header */}
        <div className="surface-card rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-[13.5px] font-mono text-[#85858b]">
              <span className="inline-flex items-center gap-1.5 text-[#e5a94c] font-medium">
                <Film className="w-3.5 h-3.5" strokeWidth={1.75} />
                Video Bab {String(lesson.number).padStart(2, '0')}
              </span>
              <span>·</span>
              <span className="tabular-nums">{formatClock(lesson.durationSec)}</span>
              <span>·</span>
              <span className="tabular-nums">{lesson.sizeMB.toFixed(1)} MB · HD 720p</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={lesson.downloadUrl}
                download={`${lesson.id}.mp4`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary min-h-[36px] px-3.5 rounded-lg text-[13.5px] flex items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
                <span>Unduh MP4</span>
              </a>
              <button
                onClick={() => onToggleWatched(lesson.id)}
                className={`min-h-[36px] px-3.5 rounded-lg text-[13.5px] font-medium flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                  isWatched
                    ? 'bg-[#4cc38a]/15 border border-[#4cc38a]/40 text-[#4cc38a]'
                    : 'btn-primary'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
                <span>{isWatched ? 'Sudah ditonton' : 'Tandai selesai'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="type-display text-[#ededed]">{lesson.title}</h1>
            <p className="type-body prose-measure text-[#a1a1a6]">{lesson.subtitle}</p>
          </div>
        </div>

        {/* 2. Cinema 16:9 Video Player + Controls */}
        <div className="surface-card rounded-xl overflow-hidden">
          <div className="relative w-full aspect-video bg-black">
            <video
              ref={videoRef}
              key={`${lesson.id}-${useFallbackSrc ? 'local' : 'cdn'}`}
              src={activeSrc}
              controls
              playsInline
              preload="metadata"
              onTimeUpdate={(e) => {
                const el = e.currentTarget;
                setCurrentTime(el.currentTime);
                if (!isWatched && el.duration > 30 && el.currentTime / el.duration >= 0.85) {
                  onMarkWatched(lesson.id);
                }
              }}
              onEnded={() => onMarkWatched(lesson.id)}
              onError={() => {
                if (!useFallbackSrc) {
                  setUseFallbackSrc(true);
                } else {
                  setMediaError(
                    'Video belum dapat dimuat (pastikan koneksi internet aktif untuk streaming dari GitHub Releases, atau unduh file MP4 langsung).'
                  );
                }
              }}
              className="w-full h-full object-contain bg-black"
            />

            {mediaError && (
              <div className="absolute inset-0 bg-black/88 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <p className="type-body max-w-md text-[#ededed]">{mediaError}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setMediaError(null);
                      setUseFallbackSrc(false);
                    }}
                    className="btn-primary min-h-[38px] px-4 rounded-lg text-[14px] cursor-pointer"
                  >
                    Coba muat ulang
                  </button>
                  <a
                    href={lesson.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary min-h-[38px] px-4 rounded-lg text-[14px] inline-flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.5} />
                    <span>Buka tautan MP4 langsung</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sleek theater toolbar underneath player */}
          <div className="px-5 py-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => skipBy(-10)}
                className="btn-secondary h-8 px-2.5 rounded-md text-[13px] flex items-center gap-1 cursor-pointer"
                title="Mundur 10 detik"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span className="font-mono tabular-nums">-10d</span>
              </button>
              <button
                onClick={() => skipBy(10)}
                className="btn-secondary h-8 px-2.5 rounded-md text-[13px] flex items-center gap-1 cursor-pointer"
                title="Maju 10 detik"
              >
                <span className="font-mono tabular-nums">+10d</span>
                <RotateCw className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/[0.1] mx-1" />
              <span className="hidden sm:inline-block font-mono text-[13px] tabular-nums text-[#85858b]">
                {formatClock(currentTime)} / {formatClock(lesson.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[13px] text-[#85858b] mr-1">Kecepatan</span>
              {SPEED_OPTIONS.map((sp) => (
                <button
                  key={sp}
                  onClick={() => setPlaybackRate(sp)}
                  className={`h-8 px-2.5 rounded-md font-mono text-[12.5px] tabular-nums cursor-pointer transition-colors duration-150 ${
                    playbackRate === sp
                      ? 'bg-[#e5a94c]/20 text-[#e5a94c] border border-[#e5a94c]/40 font-medium'
                      : 'text-[#85858b] hover:text-[#ededed] hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  {sp}×
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Interactive Chapter Jump Markers */}
        <div className="surface-card rounded-xl p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="type-h3 text-[#ededed]">Babak & lompat waktu</h2>
            <span className="text-[13px] text-[#85858b]">Klik babak untuk langsung melompat</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {lesson.chapters.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={`${ch.label}-${ch.startSec}`}
                  onClick={() => seekTo(ch.startSec, true)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-lg text-left flex items-center gap-2.5 cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'bg-[#e5a94c]/12 border border-[#e5a94c]/45 text-[#ededed]'
                      : 'bg-[#141415] border border-white/[0.07] text-[#a1a1a6] hover:text-[#ededed] hover:border-white/[0.16]'
                  }`}
                >
                  <span className="font-mono text-[12.5px] tabular-nums text-[#e5a94c] shrink-0">
                    {formatClock(ch.startSec)}
                  </span>
                  <span className="text-[14px] truncate">{ch.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Key Formulas Referenced in This Episode */}
        <div className="surface-card rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="type-h3 text-[#ededed]">Rumus inti yang divisualisasikan</h2>
            <span className="font-mono text-[12.5px] text-[#85858b]">{linkedModule.slides}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {linkedModule.formulas.slice(0, 4).map((f) => (
              <div
                key={f.label}
                className="rounded-lg bg-[#141415] border border-white/[0.07] p-4 space-y-1.5"
              >
                <div className="text-[13.5px] font-medium text-[#e5a94c]">{f.label}</div>
                <div className="overflow-x-auto">
                  <MathTex tex={f.tex} block className="my-1!" />
                </div>
                <p className="text-[14px] text-[#a1a1a6] leading-relaxed">{f.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Collapsible Timestamped Mentor Narration Transcript */}
        <div className="surface-card rounded-xl overflow-hidden">
          <button
            onClick={() => setShowTranscript((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.6} />
              <span className="type-h3 text-[#ededed]">Transkrip narasi lengkap (klik waktu untuk putar)</span>
            </div>
            {showTranscript ? (
              <ChevronUp className="w-4 h-4 text-[#85858b]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#85858b]" />
            )}
          </button>

          {showTranscript && (
            <div className="px-5 pb-5 pt-1 border-t border-white/[0.06] space-y-3">
              {lesson.transcript.map((seg, idx) => (
                <button
                  key={idx}
                  onClick={() => seekTo(seg.startSec, true)}
                  className="w-full text-left rounded-lg bg-[#141415] border border-white/[0.06] hover:border-white/[0.16] p-4 space-y-1.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-[13px] font-mono">
                    <span className="text-[#e5a94c] tabular-nums">{formatClock(seg.startSec)}</span>
                    <span className="text-[#85858b]">·</span>
                    <span className="text-[#a1a1a6]">{seg.chapter}</span>
                  </div>
                  <p className="type-body prose-measure text-[#ededed]">{seg.text}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 6. Point-of-Need Action Bridge (Module, 3D Lab, AI Tutor & Next Video) */}
        <div className="surface-card rounded-xl p-5 space-y-4">
          <div className="text-[13.5px] font-mono text-[#85858b]">
            Langkah lanjutan setelah menonton Bab {String(lesson.number).padStart(2, '0')}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onOpenModule(lesson.moduleId)}
              className="btn-secondary min-h-[40px] px-4 rounded-lg text-[14px] flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.6} />
              <span>Buka modul &amp; latihan soal Bab {String(lesson.number).padStart(2, '0')}</span>
            </button>
            <button
              onClick={() => onOpenLab(linkedModule.recommendedLab)}
              className="btn-secondary min-h-[40px] px-4 rounded-lg text-[14px] flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#4cc38a]" strokeWidth={1.6} />
              <span>{linkedModule.recommendedLabLabel}</span>
            </button>
            <button
              onClick={() => onOpenAiForModule(lesson.moduleId)}
              className="btn-secondary min-h-[40px] px-4 rounded-lg text-[14px] flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.6} />
              <span>Diskusi dengan Tutor AI</span>
            </button>
          </div>

          <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            {prevLesson ? (
              <button
                onClick={() => selectEpisode(prevLesson.id)}
                className="btn-secondary min-h-[40px] px-4 rounded-lg text-[14px] flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                <span>Bab {String(prevLesson.number).padStart(2, '0')} sebelumnya</span>
              </button>
            ) : (
              <span />
            )}

            {nextLesson && (
              <button
                onClick={() => selectEpisode(nextLesson.id)}
                className="btn-primary min-h-[40px] px-4.5 rounded-lg text-[14px] font-medium flex items-center gap-2 cursor-pointer"
              >
                <span>Lanjut Video Bab {String(nextLesson.number).padStart(2, '0')}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
