import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";

export const MUTE_OTHERS_EVENT = "portfolio-video-mute-others";

interface InteractiveVideoPlayerProps {
  id: string;
  src: string;
  poster: string;
  title: string;
  durationHint?: string;
  onOpenCinema: (state: {
    id: string;
    currentTime: number;
    playbackRate: number;
    wasPlaying: boolean;
  }) => void;
  cinemaSyncState?: {
    id: string;
    currentTime: number;
    playbackRate: number;
    muted: boolean;
    wasPlaying: boolean;
    nonce: number;
  } | null;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

export function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function safeSeek(video: HTMLVideoElement | null, targetTime: number) {
  if (!video || !Number.isFinite(targetTime)) return false;
  if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) {
    return false;
  }
  const clamped = Math.max(0, Math.min(video.duration, targetTime));
  video.currentTime = clamped;
  return true;
}

export const InteractiveVideoPlayer = ({
  id,
  src,
  poster,
  title,
  durationHint = "0:00",
  onOpenCinema,
  cinemaSyncState,
}: InteractiveVideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const userPausedRef = useRef(false);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  // Listen for other players unmuting so only one video has sound at once
  useEffect(() => {
    const handleMuteOthers = (e: Event) => {
      const detail = (e as CustomEvent<{ activeId: string }>).detail;
      if (detail?.activeId !== id && videoRef.current) {
        videoRef.current.muted = true;
        setIsMuted(true);
      }
    };
    window.addEventListener(MUTE_OTHERS_EVENT, handleMuteOthers);
    return () => window.removeEventListener(MUTE_OTHERS_EVENT, handleMuteOthers);
  }, [id]);

  // Smooth scroll-in-view muted auto-preview (respects prefers-reduced-motion & manual pause)
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          if (!prefersReduced && !userPausedRef.current && videoRef.current.paused) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
        } else if (!videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { threshold: [0.15, 0.45, 0.8] }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Sync playback time/rate/play state back when Cinema Modal closes
  useEffect(() => {
    if (!cinemaSyncState || cinemaSyncState.id !== id) return;
    const video = videoRef.current;
    if (!video) return;

    safeSeek(video, cinemaSyncState.currentTime);
    setCurrentTime(cinemaSyncState.currentTime);

    const rateIdx = SPEED_OPTIONS.indexOf(cinemaSyncState.playbackRate as (typeof SPEED_OPTIONS)[number]);
    if (rateIdx !== -1) {
      setSpeedIndex(rateIdx);
      video.playbackRate = cinemaSyncState.playbackRate;
    }

    video.muted = cinemaSyncState.muted;
    setIsMuted(cinemaSyncState.muted);

    if (cinemaSyncState.wasPlaying) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, [cinemaSyncState, id]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent(MUTE_OTHERS_EVENT, { detail: { activeId: id } }));
    }
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    }
  }, [id]);

  const cycleSpeed = useCallback(() => {
    const video = videoRef.current;
    const nextIdx = (speedIndex + 1) % SPEED_OPTIONS.length;
    setSpeedIndex(nextIdx);
    if (video) {
      video.playbackRate = SPEED_OPTIONS[nextIdx];
    }
  }, [speedIndex]);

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

  const handleScrubPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
    seekAtClientX(e.clientX);
  };

  const handleScrubPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    seekAtClientX(e.clientX);
  };

  const handleScrubPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.stopPropagation();
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handleScrubKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      safeSeek(video, video.currentTime + 5);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      safeSeek(video, video.currentTime - 5);
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      safeSeek(video, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      safeSeek(video, video.duration);
    }
  };

  const handleOpenCinema = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    const snapTime = video ? video.currentTime : 0;
    const wasPlaying = video ? !video.paused : false;
    if (video && !video.paused) {
      video.pause();
    }
    onOpenCinema({
      id,
      currentTime: snapTime,
      playbackRate: SPEED_OPTIONS[speedIndex],
      wasPlaying,
    });
  };

  const controlsVisible = isHovered || !isPlaying || isDragging;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-video w-full overflow-hidden rounded-xl bg-espresso border border-hairline shadow-[0_24px_48px_-24px_rgba(21,20,18,0.28)]"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        muted
        loop
        preload="metadata"
        aria-label={`${title} product walkthrough video`}
        onClick={handleOpenCinema}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (Number.isFinite(v.duration)) setDuration(v.duration);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="h-full w-full cursor-pointer object-cover"
      />

      {/* Subtle bottom vignette only when controls are shown */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-opacity duration-200 ease-emil-out ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Center play badge when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title} preview`}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-alabaster/95 text-espresso shadow-lg backdrop-blur-md transition-transform duration-150 ease-emil-out hover:scale-105 active:scale-[0.95] cursor-pointer"
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </button>
      )}

      {/* Whisper-clean bottom playback controls */}
      <div
        className={`absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-lg border border-white/15 bg-espresso/85 px-3 py-2 text-alabaster backdrop-blur-md transition-all duration-200 ease-emil-out ${
          controlsVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-1 opacity-0 pointer-events-none focus-within:translate-y-0 focus-within:opacity-100 focus-within:pointer-events-auto"
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-alabaster/90 hover:bg-white/10 active:scale-[0.95] transition-transform duration-100 cursor-pointer"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
        </button>

        <span className="font-mono text-[11px] tabular-nums text-alabaster/80 shrink-0 hidden sm:inline">
          {formatTimecode(currentTime)} / {duration > 0 ? formatTimecode(duration) : durationHint}
        </span>

        {/* Interactive Scrub Bar */}
        <div
          ref={scrubRef}
          role="slider"
          tabIndex={0}
          aria-label={`Seek ${title} video`}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration || 100)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTimecode(currentTime)} of ${duration > 0 ? formatTimecode(duration) : durationHint}`}
          onPointerDown={handleScrubPointerDown}
          onPointerMove={handleScrubPointerMove}
          onPointerUp={handleScrubPointerUp}
          onPointerCancel={handleScrubPointerUp}
          onKeyDown={handleScrubKeyDown}
          onClick={(e) => e.stopPropagation()}
          className="group/scrub relative flex h-6 flex-1 cursor-pointer items-center touch-none"
        >
          <div className="relative h-1 w-full rounded-full bg-white/20 overflow-hidden group-hover/scrub:h-1.5 transition-[height] duration-150">
            <div
              className="h-full rounded-full bg-goldaccent"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            cycleSpeed();
          }}
          aria-label={`Playback speed ${SPEED_OPTIONS[speedIndex]}x`}
          className="px-1.5 py-0.5 rounded font-mono text-[11px] tabular-nums text-alabaster/85 hover:bg-white/10 active:scale-[0.95] transition-transform duration-100 cursor-pointer shrink-0"
        >
          {SPEED_OPTIONS[speedIndex]}x
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleMute();
          }}
          aria-label={isMuted ? `Unmute ${title}` : `Mute ${title}`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-alabaster/90 hover:bg-white/10 active:scale-[0.95] transition-transform duration-100 cursor-pointer"
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-goldaccent" />}
        </button>

        <button
          type="button"
          onClick={handleOpenCinema}
          aria-label={`Expand ${title} to cinema view`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-alabaster/90 hover:bg-white/10 active:scale-[0.95] transition-transform duration-100 cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
