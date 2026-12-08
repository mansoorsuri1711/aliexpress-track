/**
 * Parcel-box hero backdrop.
 * Packages drift a short distance around the edges so the center stays clear for tracking.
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
      {/* Box body */}
      <path
        d="M8 22 L40 6 L72 22 L72 52 L40 68 L8 52 Z"
        fill="rgba(255,255,255,0.1)"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Top flap / lid plane */}
      <path
        d="M8 22 L40 38 L72 22 L40 6 Z"
        fill="rgba(255,255,255,0.14)"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Center seam */}
      <path d="M40 38 L40 68" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      {/* Tape strip */}
      <path
        d="M28 16 L40 22 L52 16"
        stroke="rgba(224,122,95,0.55)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 22 L40 48"
        stroke="rgba(224,122,95,0.45)"
        strokeWidth="3"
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
        fill="rgba(255,255,255,0.09)"
        stroke="rgba(255,255,255,0.26)"
        strokeWidth="1.5"
      />
      <path d="M6 24 H58" stroke="rgba(255,255,255,0.18)" strokeWidth="1.25" />
      <path
        d="M32 10 V46"
        stroke="rgba(224,122,95,0.5)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M6 28 H58"
        stroke="rgba(224,122,95,0.4)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Label */}
      <rect
        x="38"
        y="14"
        width="14"
        height="8"
        rx="1"
        fill="rgba(255,255,255,0.2)"
      />
    </svg>
  );
}

const PARCELS = [
  // Keep parcels on the far edges so they never sit under the tracking CTA.
  { Comp: ParcelIcon, className: "absolute left-[2%] top-[10%] w-14 opacity-35 md:left-[4%] md:top-[14%] md:w-20 md:opacity-45", rotate: -12, x: 8, y: -10, dur: "7.2s", delay: "0s" },
  { Comp: FlatParcel, className: "absolute right-[2%] top-[12%] w-12 opacity-30 md:right-[6%] md:top-[18%] md:w-[4.5rem] md:opacity-40", rotate: 14, x: -6, y: 9, dur: "8.4s", delay: "0.4s" },
  { Comp: ParcelIcon, className: "absolute left-[1%] bottom-[8%] w-12 opacity-28 md:left-[8%] md:bottom-[14%] md:w-16 md:opacity-35", rotate: 8, x: 5, y: -7, dur: "6.8s", delay: "1.1s" },
  { Comp: FlatParcel, className: "absolute right-[1%] bottom-[10%] w-12 opacity-28 md:right-[5%] md:bottom-[18%] md:w-20 md:opacity-40", rotate: -10, x: -8, y: -6, dur: "9s", delay: "0.2s" },
  { Comp: ParcelIcon, className: "absolute left-[18%] top-[8%] hidden w-12 opacity-30 md:block", rotate: 18, x: 6, y: 10, dur: "7.8s", delay: "1.6s" },
  { Comp: FlatParcel, className: "absolute right-[16%] top-[10%] hidden w-12 opacity-30 lg:block", rotate: -8, x: -7, y: -11, dur: "8.8s", delay: "0.8s" },
  { Comp: ParcelIcon, className: "absolute bottom-[8%] left-[42%] hidden w-11 opacity-25 md:block", rotate: -6, x: 9, y: -6, dur: "10s", delay: "1.3s" },
  { Comp: FlatParcel, className: "absolute left-0 top-[38%] hidden w-14 opacity-30 md:block", rotate: -18, x: 6, y: 6, dur: "7.4s", delay: "0.6s" },
  { Comp: ParcelIcon, className: "absolute right-0 top-[40%] hidden w-14 opacity-30 md:block", rotate: 16, x: -7, y: -5, dur: "8.1s", delay: "1.8s" },
] as const;

export default function HoneycombBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 hero-gradient" />

      <div className="absolute -right-16 top-0 h-72 w-72 rounded-full bg-white/12 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-96 w-96 rounded-full bg-teal-950/40 blur-3xl" />
      <div className="absolute left-1/2 top-[30%] h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-200/10 blur-3xl" />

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
            <Comp className="h-auto w-full drop-shadow-sm" />
          </div>
        </div>
      ))}

      {/* Soft center veil so floating parcels never look “selected” behind the CTA */}
      <div className="absolute inset-[12%_8%] rounded-[40%] bg-teal-900/25 blur-2xl md:inset-[18%_16%]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-teal-950/30 to-transparent" />
    </div>
  );
}
