import type { ReactNode } from "react";

const diagrams: Record<string, ReactNode> = {
  "web-development": <>
    <rect x="10" y="10" width="76" height="48" rx="6" />
    <path d="M10 22H86M17 16h1m5 0h1m5 0h1" />
    <path className="trace" pathLength="1" d="M34 32l-10 8 10 8m17-19-7 22m17-19 10 8-10 8" />
  </>,
  "ecommerce-engineering": <>
    <path d="M13 13h10l8 34h40M27 23h54l-7 17H30" />
    <circle cx="36" cy="55" r="3" /><circle cx="67" cy="55" r="3" />
    <path className="trace" pathLength="1" d="M41 22l9 9 20-21" />
  </>,
  "mobile-development": <>
    <rect x="32" y="5" width="32" height="57" rx="7" />
    <path d="M44 11h8m-7 45h6M18 23h6v23h-6m60-23h-6v23h6" />
    <g className="swipe"><rect x="39" y="21" width="18" height="18" rx="4" /><path d="M39 45h13" /></g>
  </>,
  "game-development-webgl": <g className="spin">
    <path d="M48 5 76 20V48L48 63 20 48V20ZM20 20l28 15 28-15M48 35v28" />
    <path className="trace" pathLength="1" d="M20 48l28-15V5m0 28 28 15" />
  </g>,
  "branding-ui-ux": <>
    <path d="M15 47L35 12M61 56l20-35" />
    <path className="trace" pathLength="1" d="M15 47C35 12 61 56 81 21" />
    <path d="M11 43h8v8h-8zm66-26h8v8h-8z" />
    <circle cx="35" cy="12" r="3" /><circle cx="61" cy="56" r="3" />
  </>,
  "ai-automation": <>
    <path d="M18 34h19m22 0h19M26 14l14 12m16 16 14 12M26 54l14-12m16-16 14-12" />
    {[[14,34],[82,34],[24,12],[72,12],[24,56],[72,56]].map(([x,y]) =>
      <circle key={x + "-" + y} cx={x} cy={y} r="3" />)}
    <circle className="pulse" cx="48" cy="34" r="11" />
  </>,
  "growth-marketing": <>
    {[14,25,21,37,44].map((h, i) => <rect className="rise" key={h} x={14+i*15} y={59-h} width="7" height={h} rx="2" style={{ animationDelay: i * 90 + "ms" }} />)}
    <path className="trace" pathLength="1" d="M14 34l17-13 14 5L70 7m-10 0h10v10" />
  </>,
  "cloud-devops": <>
    <path d="M33 49h-8a13 13 0 0 1 0-26 21 21 0 0 1 41-1 14 14 0 1 1 5 27h-8" />
    <path className="lift" d="M48 60V29m-11 11 11-11 11 11" />
  </>,
  "cyber-security": <>
    <path d="M48 6 70 15v16q0 20-22 31Q26 51 26 31V15Z" />
    <path className="trace" pathLength="1" d="m37 33 8 8 14-16" />
  </>,
};

export function ServiceMotion({ id }: { id: string }) {
  return (
    <svg className="service-diagram" viewBox="0 0 96 68" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {diagrams[id]}
    </svg>
  );
}
