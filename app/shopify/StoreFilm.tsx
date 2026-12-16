"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function StoreFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const video = ref.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!paused.current && !reduce.matches) video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="shop-film">
      <div className="shop-device">
        <video ref={ref} playsInline muted loop preload="none" poster="/images/commerce/store-poster.jpg"
          width={720} height={1440} src="/images/commerce/store-demo.mp4"
          aria-label="Store design demo showing a size selection, the item in the cart and a delivery estimate"
          onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
      </div>
      <figcaption>Urban Noise / Demo</figcaption>
      <button type="button" aria-label={playing ? "Pause store demo" : "Play store demo"} onClick={() => {
        const video = ref.current!;
        paused.current = !video.paused;
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      }}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
    </figure>
  );
}
