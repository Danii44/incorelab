"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Reel } from "./projectReel";

interface Props {
  sources: string[];
  position: number;
}

export function HeroWebGL({ sources, position }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reel = useRef<Reel | null>(null);
  const [ready, setReady] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const surface = canvas.current;
    if (!surface || reduceMotion) return;
    const desktop = window.matchMedia("(min-width: 961px)");
    let active = true;

    function fallback() {
      reel.current?.dispose();
      reel.current = null;
      if (active) setReady(false);
    }

    function update() {
      if (!desktop.matches) {
        fallback();
        return;
      }
      import("./projectReel").then(({ createReel }) => {
        if (!active || !desktop.matches || !surface || reel.current) return;
        reel.current = createReel(surface, sources, () => setReady(true), fallback);
      }).catch(fallback);
    }

    surface.addEventListener("webglcontextlost", fallback);
    desktop.addEventListener("change", update);
    update();

    return () => {
      active = false;
      desktop.removeEventListener("change", update);
      surface.removeEventListener("webglcontextlost", fallback);
      fallback();
    };
  }, [sources, reduceMotion]);

  useEffect(() => {
    reel.current?.move(position);
  }, [position, ready]);

  return (
    <div aria-hidden="true">
      <canvas ref={canvas} hidden={reduceMotion || !ready} />
      {(!ready || reduceMotion) && (
        <div className="reel-poster">
          {[-1, 0, 1].map(offset => (
            <Image
              key={position + offset}
              style={{ transform: `translateZ(calc(-1 * var(--radius))) rotateX(${-offset * 45}deg) translateZ(var(--radius))` }}
              src={sources[((position + offset) % sources.length + sources.length) % sources.length]}
              width={1080}
              height={532}
              alt=""
              loading={offset === 0 ? "eager" : "lazy"}
              fetchPriority={offset === 0 ? "high" : "low"}
              draggable={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
