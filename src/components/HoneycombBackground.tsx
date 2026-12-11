/**
 * Parcel-box hero backdrop.
 * Packages stay on the far edges as light outlines so nothing looks “selected”.
 */

import type { CSSProperties } from "react";

function ParcelIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8 22 L40 6 L72 22 L72 52 L40 68 L8 52 Z"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 22 L40 38 L72 22 L40 6 Z"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M40 38 L40 68" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
      <path
        d="M28 16 L40 22 L52 16"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 22 L40 48"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FlatParcel({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="6"
        y="10"
        width="52"
        height="36"
        rx="3"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.5"
      />
      <path d="M6 24 H58" stroke="rgba(255,255,255,0.14)" strokeWidth="1.25" />
      <path
        d="M32 10 V46"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M6 28 H58"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PARCELS = [
  // Top corners only on mobile — keep bottom/mid clear of CTA and “selected” blotches.
  { Comp: ParcelIcon, className: "absolute left-[3%] top-[12%] w-12 opacity-25 md:left-[5%] md:top-[14%] md:w-16 md:opacity-30", rotate: -12, x: 6, y: -8, dur: "7.2s", delay: "0s" },
  { Comp: FlatParcel, className: "absolute right-[3%] top-[14%] w-11 opacity-22 md:right-[6%] md:top-[18%] md:w-16 md:opacity-28", rotate: 14, x: -5, y: 7, dur: "8.4s", delay: "0.4s" },
  { Comp: ParcelIcon, className: "absolute left-[6%] bottom-[12%] hidden w-14 opacity-25 md:block", rotate: 8, x: 5, y: -6, dur: "6.8s", delay: "1.1s" },
  { Comp: FlatParcel, className: "absolute right-[5%] bottom-[14%] hidden w-16 opacity-25 md:block", rotate: -10, x: -7, y: -5, dur: "9s", delay: "0.2s" },
  { Comp: ParcelIcon, className: "absolute left-[18%] top-[8%] hidden w-12 opacity-22 md:block", rotate: 18, x: 5, y: 8, dur: "7.8s", delay: "1.6s" },
  { Comp: FlatParcel, className: "absolute right-[16%] top-[10%] hidden w-12 opacity-22 lg:block", rotate: -8, x: -6, y: -9, dur: "8.8s", delay: "0.8s" },
  { Comp: ParcelIcon, className: "absolute bottom-[8%] left-[42%] hidden w-11 opacity-18 md:block", rotate: -6, x: 7, y: -5, dur: "10s", delay: "1.3s" },
] as const;

export default function HoneycombBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 hero-gradient" />

      <div className="absolute -right-24 top-0 hidden h-64 w-64 rounded-full bg-white/8 blur-3xl md:block" />
      <div className="absolute -bottom-28 -left-24 hidden h-80 w-80 rounded-full bg-teal-950/25 blur-3xl md:block" />

      {PARCELS.map(({ Comp, className, rotate, x, y, dur, delay }, i) => (
        <div
          key={i}
          className={`${className} parcel-float`}
          style={
            {
              "--float-x": `${x}px`,
              "--float-y": `${y}px`,
              "--float-dur": dur,
              "--float-delay": delay,
            } as CSSProperties
          }
        >
          <div style={{ transform: `rotate(${rotate}deg)` }}>
            <Comp className="h-auto w-full" />
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-teal-950/20 to-transparent" />
    </div>
  );
}
