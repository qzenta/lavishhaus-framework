"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * A short silent clip made from the client's photos (scripts/render-clips.mjs).
 * Nothing downloads until it is close to the screen. It stays on its first
 * picture for visitors who ask for less motion or less data, and it can always
 * be paused. Fills its positioned parent.
 */
export function MotionClip({ name, description }: { name: string; description: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Once the visitor presses the button, scrolling no longer decides.
  const chosen = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (chosen.current && video.paused) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    chosen.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <Image src={`/videos/${name}.jpg`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <video
        ref={ref}
        src={`/videos/${name}.mp4`}
        aria-label={description}
        role="img"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the clip" : "Play the clip"}
        className="absolute top-3 right-3 flex size-11 items-center justify-center bg-warm-black/75 text-ivory hover:bg-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
      </button>
    </>
  );
}
