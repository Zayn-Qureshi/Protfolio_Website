import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, Volume2, VolumeX, ExternalLink } from "lucide-react";
import { FlagshipVideoProject } from "@/data/portfolio";
import { formatTimecode, safeSeek } from "./InteractiveVideoPlayer";

interface CinemaModalProps {
  project: FlagshipVideoProject | null;
  initialTime: number;
  initialRate: number;
  onClose: (syncBack: {
    id: string;
    currentTime: number;
    playbackRate: number;
    muted: boolean;
    wasPlaying: boolean;
  }) => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

export const CinemaModal = ({
  project,
  initialTime,
  initialRate,
  onClose,
}: CinemaModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(() => {
    const idx = SPEED_OPTIONS.indexOf(initialRate as (typeof SPEED_OPTIONS)[number]);
    return idx === -1 ? 0 : idx;
  });
  const [currentTime, setCurrentTime] = useState(initialTime);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const syncRateIndex = useCallback((rate: number) => {
    const idx = SPEED_OPTIONS.indexOf(rate as (typeof SPEED_OPTIONS)[number]);
    setSpeedIndex(idx === -1 ? 0 : idx);
  }, []);

  useEffect(() => {
    if (!project) return;
    syncRateIndex(initialRate);
    setCurrentTime(initialTime);
    setIsMuted(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project, initialRate, initialTime, syncRateIndex]);

  const handleClose = useCallback(() => {
    if (!project) return;
    const video = videoRef.current;
    const time = video && Number.isFinite(video.currentTime) ? video.currentTime : currentTime;
    const wasPlaying = video ? !video.paused : false;
    const rate = SPEED_OPTIONS[speedIndex];
    const muted = video ? video.muted : isMuted;
    if (video && !video.paused) {
      video.pause();
    }
    onClose({
      id: project.id,
      currentTime: time,
      playbackRate: rate,
      muted,
      wasPlaying,
    });
  }, [project, currentTime, speedIndex, isMuted, onClose]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const cycleSpeed = useCallback(() => {
    const video = videoRef.current;
    const nextIdx = (speedIndex + 1) % SPEED_OPTIONS.length;
    setSpeedIndex(nextIdx);
    if (video) {
      video.playbackRate = SPEED_OPTIONS[nextIdx];
    }
  }, [speedIndex]);

  // Keyboard shortcuts (Esc, Space, ArrowLeft/Right, M)
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === " " && !e.repeat) {
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "BUTTON" && tag !== "A") {
          e.preventDefault();
          togglePlay();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (videoRef.current) safeSeek(videoRef.current, videoRef.current.currentTime + 5);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (videoRef.current) safeSeek(videoRef.current, videoRef.current.currentTime - 5);
      } else if ((e.key === "m" || e.key === "M") && !e.repeat) {
        e.preventDefault();
        toggleMute();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, handleClose, togglePlay, toggleMute]);

  const seekAtClientX = useCallback((clientX: number) => {
    const bar = scrubRef.current;
    const video = videoRef.current;
    if (!bar || !video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const target = ratio * video.duration;
    if (safeSeek(video, target)) {
      setCurrentTime(target);
    }
  }, []);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} cinema walkthrough`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-4 sm:p-8 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl space-y-4"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 text-alabaster">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl tracking-tight text-alabaster">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-alabaster/70">{project.discipline}</p>
              </div>
              <div className="flex items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-alabaster hover:bg-white/15 active:scale-[0.97] transition-all duration-150"
                  >
                    Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close cinema view"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-alabaster hover:bg-white/20 active:scale-[0.96] transition-all duration-150 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Video surface */}
            <div className="relative aspect-video w-full max-h-[72vh] overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl">
              <video
                ref={videoRef}
                key={project.id}
                src={project.videoSrc}
                poster={project.posterSrc}
                playsInline
                loop
                preload="auto"
                onClick={togglePlay}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (Number.isFinite(v.duration)) setDuration(v.duration);
                  safeSeek(v, initialTime);
                  v.playbackRate = SPEED_OPTIONS[speedIndex];
                  v.muted = false;
                  setIsMuted(false);
                  v.play().catch(() => {
                    // Fallback to muted play if browser blocks autoplay with audio
                    v.muted = true;
                    setIsMuted(true);
                    v.play().catch(() => {});
                  });
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full cursor-pointer object-contain"
              />
            </div>

            {/* Cinema controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-alabaster backdrop-blur-md">
              <div className="flex flex-1 items-center gap-3 min-w-[220px]">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-alabaster text-espresso hover:bg-alabaster/90 active:scale-[0.96] transition-transform duration-100 cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                </button>

                <span className="font-mono text-xs tabular-nums text-alabaster/80 shrink-0">
                  {formatTimecode(currentTime)} / {duration > 0 ? formatTimecode(duration) : project.durationHint}
                </span>

                <div
                  ref={scrubRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek cinema video"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration || 100)}
                  aria-valuenow={Math.round(currentTime)}
                  onPointerDown={(e) => {
                    setIsDragging(true);
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {
                      // Ignore
                    }
                    seekAtClientX(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (isDragging) seekAtClientX(e.clientX);
                  }}
                  onPointerUp={(e) => {
                    setIsDragging(false);
                    try {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    } catch {
                      // Ignore
                    }
                  }}
                  onPointerCancel={() => setIsDragging(false)}
                  className="group relative flex h-7 flex-1 cursor-pointer items-center touch-none"
                >
                  <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-goldaccent"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={cycleSpeed}
                  className="rounded-lg border border-white/15 px-2.5 py-1 font-mono text-xs tabular-nums text-alabaster hover:bg-white/10 active:scale-[0.96] transition-transform duration-100 cursor-pointer"
                >
                  {SPEED_OPTIONS[speedIndex]}x
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-alabaster hover:bg-white/10 active:scale-[0.96] transition-transform duration-100 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-goldaccent" />}
                </button>
                <span className="hidden md:inline font-mono text-[11px] text-alabaster/50 pl-2">
                  Space play · ←/→ seek · Esc close
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
