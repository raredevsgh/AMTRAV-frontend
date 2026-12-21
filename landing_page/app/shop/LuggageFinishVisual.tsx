"use client";

import { useEffect, useRef } from "react";

const BASE_IMAGE = "/images/trace/case-studio.png";

/** Recolour only the shell of the transparent concept render, leaving the handle, locks and wheels intact. */
export default function LuggageFinishVisual({
  color,
  name,
  count = 1,
  className = "",
  baseImage = BASE_IMAGE,
}: {
  color: string;
  name: string;
  count?: number;
  className?: string;
  baseImage?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    let cancelled = false;
    const source = new window.Image();
    source.onload = () => {
      if (cancelled) return;
      canvas.width = source.naturalWidth;
      canvas.height = source.naturalHeight;
      context.drawImage(source, 0, 0);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;
      const target = [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));

      for (let y = Math.floor(canvas.height * 0.26); y < Math.floor(canvas.height * 0.9); y++) {
        for (let x = Math.floor(canvas.width * 0.22); x < Math.floor(canvas.width * 0.79); x++) {
          const index = (y * canvas.width + x) * 4;
          if (pixels[index + 3] < 16) continue;
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const lightness = (red + green + blue) / 3;
          if (lightness < 95 || Math.max(red, green, blue) - Math.min(red, green, blue) > 28) continue;
          const shade = Math.pow(lightness / 175, 0.78);
          for (let channel = 0; channel < 3; channel++) {
            pixels[index + channel] = Math.max(0, Math.min(255, target[channel] * shade));
          }
        }
      }
      context.putImageData(frame, 0, 0);
      canvas.parentElement?.querySelectorAll("canvas").forEach((copy) => {
        if (copy === canvas) return;
        copy.width = canvas.width;
        copy.height = canvas.height;
        copy.getContext("2d")?.drawImage(canvas, 0, 0);
      });
    };
    source.src = baseImage;
    return () => { cancelled = true; };
  }, [color, baseImage]);

  return (
    <div role="img" aria-label={`${name} finish concept render`} className={`relative size-full ${className}`}>
      {Array.from({ length: Math.min(count, 4) }, (_, index) => (
        <canvas
          key={index}
          ref={index === 0 ? canvasRef : undefined}
          aria-hidden="true"
          className={`absolute h-full w-full object-contain ${count > 1 ? index % 2 === 0 ? "-translate-x-[16%] scale-75" : "translate-x-[16%] scale-90" : ""} ${index > 1 ? "-translate-y-[12%]" : ""}`}
        />
      ))}
    </div>
  );
}
