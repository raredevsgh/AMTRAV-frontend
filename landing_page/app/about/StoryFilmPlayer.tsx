"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function StoryFilmPlayer() {
  const { tr } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(78);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!hasStarted) setHasStarted(true);
    if (video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const total = video.duration || duration;
    video.currentTime = ratio * total;
    setProgress(ratio * 100);
  };

  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!document.fullscreenElement) {
      void video.requestFullscreen().catch(() => {});
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy shadow-card group">
      <video
        ref={videoRef}
        playsInline
        preload="metadata"
        poster="/video/trace-film-poster.png"
        onClick={togglePlay}
        onPlay={() => {
          setHasStarted(true);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (!video) return;
          const total = video.duration || 78;
          setCurrentTime(video.currentTime);
          setProgress((video.currentTime / total) * 100);
        }}
        onLoadedMetadata={() => {
          if (videoRef.current?.duration) setDuration(videoRef.current.duration);
        }}
        onEnded={() => setIsPlaying(false)}
        className="size-full cursor-pointer object-cover"
      >
        <source src="/video/amortrav-concept-film.mp4" type="video/mp4" />
        <source src="/video/trace-film.mp4" type="video/mp4" />
      </video>

      {/* Initial / Paused Center Overlay */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={tr("Play AMORTRAV Company Story Film")}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy-deep/35 transition-colors hover:bg-navy-deep/25"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-white text-navy shadow-lifted transition-transform duration-300 group-hover:scale-108">
            <Play className="ml-1 size-6 fill-navy" />
          </span>
          <span className="rounded-full bg-navy/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            {hasStarted ? tr("Resume Brand Story") : tr("Watch Our Story Film")}
          </span>
        </button>
      )}

      {/* Minimal Bottom Player Controls (visible once started) */}
      {hasStarted && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-8 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <div
            onClick={handleSeek}
            className="h-1 w-full cursor-pointer rounded-full bg-white/30 transition-all hover:h-1.5"
          >
            <div className="h-full rounded-full bg-sky" style={{ width: `${progress}%` }} />
          </div>

          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? tr("Pause film") : tr("Play film")}
                className="flex size-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white hover:text-navy transition-colors"
              >
                {isPlaying ? <Pause className="size-3.5" /> : <Play className="ml-0.5 size-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? tr("Unmute") : tr("Mute")}
                className="flex size-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm hover:bg-white hover:text-navy transition-colors"
              >
                {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
              </button>
              <span className="font-mono text-[11px] text-white/85">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={tr("Fullscreen")}
              className="flex size-8 items-center justify-center rounded-full bg-white/15 hover:bg-white hover:text-navy transition-colors"
            >
              <Maximize className="size-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
