"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";

export default function ProductFilm({ src, poster, title }: { src: string; poster: string; title: string }) {
  const { tr } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (reducedMotion.matches || connection.connection?.saveData) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.35 });
    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (video.getBoundingClientRect().top < window.innerHeight && video.getBoundingClientRect().bottom > 0) void video.play().catch(() => {});
    };
    observer.observe(video);
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); video.pause(); };
  }, [src]);

  return (
    <section className="overflow-hidden bg-[#f7f6f4]" aria-label={title}>
      <video ref={videoRef} key={src} className="aspect-video max-h-[620px] w-full bg-navy object-cover" controls muted loop playsInline preload="metadata" poster={poster} aria-label={title}>
        <source src={src} type="video/mp4" />
        {tr("Your browser cannot play this concept film.")}
      </video>
      <p className="px-5 py-3 text-caption text-mid sm:px-8">{tr("Visual concept preview. Product details and availability remain subject to confirmation.")}</p>
    </section>
  );
}
