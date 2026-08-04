/**
 * Still parcel-box hero backdrop — no drifting animation.
 * Soft cardboard packages sit around the edges so the center stays clear for tracking.
 */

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
  { Comp: ParcelIcon, className: "absolute left-[4%] top-[14%] w-16 opacity-50 md:w-20", rotate: -12 },
  { Comp: FlatParcel, className: "absolute right-[6%] top-[18%] w-14 opacity-45 md:w-[4.5rem]", rotate: 14 },
  { Comp: ParcelIcon, className: "absolute left-[8%] bottom-[18%] w-14 opacity-40 md:w-16", rotate: 8 },
  { Comp: FlatParcel, className: "absolute right-[5%] bottom-[22%] w-16 opacity-50 md:w-20", rotate: -10 },
  { Comp: ParcelIcon, className: "absolute left-[18%] top-[8%] hidden w-12 opacity-30 md:block", rotate: 18 },
  { Comp: FlatParcel, className: "absolute right-[16%] top-[10%] hidden w-12 opacity-30 lg:block", rotate: -8 },
  { Comp: ParcelIcon, className: "absolute bottom-[10%] left-[42%] hidden w-11 opacity-25 md:block", rotate: -6 },
  { Comp: FlatParcel, className: "absolute left-[2%] top-[42%] w-11 opacity-35 md:w-14", rotate: -18 },
  { Comp: ParcelIcon, className: "absolute right-[3%] top-[44%] w-12 opacity-35 md:w-14", rotate: 16 },
] as const;

export default function HoneycombBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 hero-gradient" />

      {/* Soft still glow — no motion */}
      <div className="absolute -right-16 top-0 h-72 w-72 rounded-full bg-white/12 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-96 w-96 rounded-full bg-teal-950/40 blur-3xl" />
      <div className="absolute left-1/2 top-[30%] h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-200/10 blur-3xl" />

      {/* Still parcel illustrations */}
      {PARCELS.map(({ Comp, className, rotate }, i) => (
        <div
          key={i}
          className={className}
          style={{ transform: `rotate(${rotate}deg)` }}
        >
          <Comp className="h-auto w-full drop-shadow-sm" />
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-teal-950/30 to-transparent" />
    </div>
  );
}
