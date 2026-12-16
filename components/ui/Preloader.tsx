"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Preloader() {
  const path = usePathname();
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("incorelab_loaded")) {
        intro.current?.setAttribute("hidden", "");
      }
      sessionStorage.setItem("incorelab_loaded", "1");
    } catch {
      // The CSS animation still finishes when storage is unavailable.
    }
  }, []);

  if (path.startsWith("/shopify")) return null;
  return (
    <div ref={intro} className="studio-intro-screen" aria-hidden="true">
      <Image src="/logo/incorelab-logo.png" alt="" width={260} height={56} loading="eager" />
      <div className="intro-meter"><span /></div>
    </div>
  );
}
