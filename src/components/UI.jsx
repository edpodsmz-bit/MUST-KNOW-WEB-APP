import React, { useState, useEffect, useMemo } from 'react';
import {
  Flame,
  Play,
  Pause,
  Clock,
  Check,
  X,
  CheckCircle2,
  Repeat,
  Volume2,
  Sparkles,
  Layers,
  CheckSquare,
} from 'lucide-react';

export function ProgressRing({ percentage, size = 84, strokeWidth = 8, label }) {
  const safePct = Math.max(0, Math.min(100, Number.isFinite(percentage) ? percentage : 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (safePct / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#1E3354"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="url(#edPodsCyanGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <defs>
          <linearGradient id="edPodsCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-white leading-none">{Math.round(safePct)}%</span>
        {label && <span className="text-[10px] text-slate-400 mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

export function SubjectBadge({ subject }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
      {subject}
    </span>
  );
}

export function ExamTag({ exam }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide bg-slate-800 text-slate-200 border border-slate-700">
      {exam}
    </span>
  );
}

export function MustKnowBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-red-500/20 text-red-400 border border-red-500/35">
      <Flame className="w-3 h-3" /> Must Know
    </span>
  );
}

export function VideoThumbnail({ video, completed, onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group text-left w-full rounded-2xl overflow-hidden bg-[#0F1E36] border border-[#1E3354] hover:border-cyan-400/60 transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-cyan-400/50 ${
        compact ? 'flex flex-col' : ''
      }`}
    >
      <div
        className={`relative w-full ${compact ? 'h-28' : 'h-36'} flex items-center justify-center overflow-hidden`}
        style={{
          background: `linear-gradient(135deg, ${video.accentFrom} 0%, #0A1628 65%, ${video.accentTo} 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, rgba(34,211,238,0.6) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(239,68,68,0.5) 0%, transparent 50%)',
          }}
        />
        {/* Subtle ECG pulse decorative line */}
        <svg
          className="absolute inset-x-0 bottom-2 w-full h-10 opacity-30"
          viewBox="0 0 300 40"
          preserveAspectRatio="none"
        >
          <path
            d="M0,22 L70,22 L82,22 L90,8 L100,34 L110,4 L120,26 L130,22 L200,22 L212,14 L222,22 L300,22"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2"
          />
        </svg>
{video.thumbnail && (
  <>
    <img
      src={video.thumbnail}
      alt={video.title}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/85 via-[#0A1628]/35 to-[#0A1628]/25" />
  </>
)}
        <div className="relative z-10 w-12 h-12 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-500/80 transition-all">
          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
        </div>

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {video.mustKnow && <MustKnowBadge />}
        </div>

        <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 text-[11px] font-semibold text-white flex items-center gap-1">
          <Clock className="w-3 h-3 text-cyan-300" />
          {video.duration}
        </div>

        {completed && (
          <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        )}
      </div>

      <div className="p-3.5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <SubjectBadge subject={video.subject} />
          <ExamTag exam={video.exam} />
        </div>
        <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {video.title}
        </h3>
        <div className="mt-2 pt-2 border-t border-[#1E3354]/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{video.topic}</span>
          <span className={completed ? 'text-emerald-400 font-medium' : 'text-cyan-400 font-medium'}>
            {completed ? 'Completed' : 'Watch Pod →'}
          </span>
        </div>
      </div>
    </button>
  );
}

/* ============================================================================
 * VIDEO PLAYER MODAL
 * Embedded iframe (when embedUrl is set) + Interactive Pod Companion Player
 * ============================================================================ */
export function VideoPlayerModal({
  video,
  isCompleted,
  onClose,
  onToggleComplete,
  onAddToRevision,
  inRevision,
  hasFlashcard,
  mcqCount = 0,
  onOpenFlashcard,
  onOpenMcqs,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTimestamp, setActiveTimestamp] = useState(0);
  const [simSeconds, setSimSeconds] = useState(0);

  const totalSeconds = useMemo(() => {
    const [m, s] = video.duration.split(':').map(Number);
    return (m || 10) * 60 + (s || 0);
  }, [video.duration]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSimSeconds((prev) => {
        if (prev >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSeconds]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const jumpToTimestamp = (ts, idx) => {
    setActiveTimestamp(idx);
    const [m, s] = ts.time.split(':').map(Number);
    setSimSeconds((m || 0) * 60 + (s || 0));
    setIsPlaying(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-2xl max-h-[92vh] bg-[#0A1628] border border-[#1E3354] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E3354] bg-[#0D1B32]">
          <div className="flex items-center gap-2 min-w-0">
            <SubjectBadge subject={video.subject} />
            <span className="text-xs text-slate-400 truncate">{video.topic}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close player"
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Embedded Video Surface */}
         {video.embedUrl && video.embedUrl.includes('instagram.com') ? (
            <div
              className="relative w-full aspect-video flex flex-col items-center justify-center p-5 text-center"
              style={{
                background: `linear-gradient(145deg, ${video.accentFrom} 0%, #071020 70%, #060E1E 100%)`,
              }}
            >
              <MustKnowBadge />
              <p className="text-sm sm:text-base font-bold text-white mt-3 max-w-sm">
                Subscriber-Only Reel on Instagram
              </p>
              <p className="text-xs text-slate-300 mt-1 max-w-xs">
                Opens in the Instagram app so subscribed students can watch seamlessly.
              </p>
              <a
                href={video.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-500 to-cyan-500 hover:opacity-90 text-white font-bold text-sm shadow-lg active:scale-95 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch on Instagram
              </a>
            </div>
          ) : video.embedUrl ? (
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={video.embedUrl}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div
              className="relative w-full aspect-video flex flex-col justify-between p-4 sm:p-5 select-none"
              style={{
                background: `linear-gradient(145deg, ${video.accentFrom} 0%, #071020 70%, #060E1E 100%)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MustKnowBadge />
                  <span className="px-2 py-0.5 rounded-full bg-black/50 text-[10px] font-semibold text-cyan-200 border border-white/10">
                    ED PODS Preview Player
                  </span>
                </div>
                <span className="text-[11px] font-mono text-white/80 bg-black/40 px-2 py-0.5 rounded">
                  {formatTime(simSeconds)} / {video.duration}
                </span>
              </div>

              <div className="text-center my-auto py-3">
                <p className="text-[11px] uppercase tracking-widest text-cyan-300 font-semibold mb-1">
                  Now Playing Chapter {activeTimestamp + 1}
                </p>
                <p className="text-sm sm:text-base font-bold text-white max-w-md mx-auto">
                  {video.timestamps[activeTimestamp]?.label || video.title}
                </p>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg active:scale-95"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  {isPlaying ? 'Pause Pod' : simSeconds > 0 ? 'Resume Pod' : 'Play Pod'}
                </button>
              </div>

              {/* Scrubber */}
              <div>
                <input
                  type="range"
                  min={0}
                  max={totalSeconds}
                  value={simSeconds}
                  onChange={(e) => setSimSeconds(Number(e.target.value))}
                  aria-label="Seek video timeline"
                  className="w-full accent-cyan-400 cursor-pointer h-1.5"
                />
                <div className="flex items-center justify-between text-[10px] text-slate-300 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Volume2 className="w-3 h-3 text-cyan-300" />
                    Add your YouTube embed URL in <code className="text-cyan-300">medicalContent.js</code>
                  </span>
                  <span>{Math.round((simSeconds / totalSeconds) * 100)}%</span>
                </div>
              </div>
            </div>
          )}

          {/* Body */}
          <div className="p-4 sm:p-5 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white leading-snug">{video.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{video.summary}</p>
            </div>

            {/* Primary Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onToggleComplete(video.id)}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Completed (Tap to Undo)' : 'Mark Lesson Completed'}
              </button>

              <button
                type="button"
                onClick={() => onAddToRevision(video)}
                disabled={inRevision}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all border ${
                  inRevision
                    ? 'bg-slate-800/70 text-slate-400 border-slate-700 cursor-default'
                    : 'bg-red-500/15 hover:bg-red-500/25 text-red-300 border-red-500/40'
                }`}
              >
                <Repeat className="w-4 h-4" />
                {inRevision ? 'In 3–7–21 Programme' : 'Add to 3–7–21 Revision'}
              </button>
            </div>

            {/* Linked Flashcard & MCQ Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onOpenFlashcard && onOpenFlashcard(video)}
                disabled={!hasFlashcard}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all border ${
                  hasFlashcard
                    ? 'bg-[#0F1E36] hover:border-cyan-400/60 text-cyan-300 border-cyan-500/35 active:scale-[0.98]'
                    : 'bg-slate-800/50 text-slate-500 border-slate-700 cursor-not-allowed'
                }`}
              >
                <Layers className="w-4 h-4" />
                {hasFlashcard ? 'Open Flashcard' : 'Flashcard Coming Soon'}
              </button>

              <button
                type="button"
                onClick={() => onOpenMcqs && onOpenMcqs(video)}
                disabled={mcqCount === 0}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all border ${
                  mcqCount > 0
                    ? 'bg-[#0F1E36] hover:border-emerald-400/60 text-emerald-300 border-emerald-500/35 active:scale-[0.98]'
                    : 'bg-slate-800/50 text-slate-500 border-slate-700 cursor-not-allowed'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                {mcqCount > 0 ? `Practice MCQs (${mcqCount})` : 'MCQs Coming Soon'}
              </button>
            </div>

            {/* Timestamps */}
            <div className="bg-[#0F1E36] rounded-2xl p-3.5 border border-[#1E3354]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Lesson Chapters
              </h3>
              <div className="space-y-1.5">
                {video.timestamps.map((ts, idx) => (
                  <button
                    key={ts.time}
                    type="button"
                    onClick={() => jumpToTimestamp(ts, idx)}
                    className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left text-xs transition-colors ${
                      activeTimestamp === idx
                        ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                        : 'hover:bg-slate-800/60 text-slate-300 border border-transparent'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-semibold text-cyan-400 shrink-0">
                      {ts.time}
                    </span>
                    <span className="truncate">{ts.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* High-Yield Pearls */}
            <div className="bg-red-950/25 rounded-2xl p-3.5 border border-red-500/30">
              <h3 className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Must-Know Exam Pearls
              </h3>
              <ul className="space-y-2">
                {video.pearls.map((pearl, i) => (
                  <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                    <span>{pearl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * MAIN APPLICATION
 * ============================================================================ */
