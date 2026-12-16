"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

// Brand marks from Simple Icons.
const tools = [
  ["nextdotjs", "Next.js"], ["shopify", "Shopify"], ["react", "React"],
  ["figma", "Figma"], ["threedotjs", "Three.js"], ["swift", "Swift"],
  ["typescript", "TypeScript"], ["framer", "Framer"], ["webflow", "Webflow"],
  ["nodedotjs", "Node.js"],
];

export function MarqueeSection() {
  const [paused, setPaused] = useState(false);
  return (
    <div id="marquee-section" className="studio-tools" role="region" aria-label="Tools we use">
      <div className="tool-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {tools.map(([slug, name]) => (
              <li key={slug}>
                <span style={{ maskImage: `url(/tech/${slug}.svg)` }} aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play technology list" : "Pause technology list"}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
