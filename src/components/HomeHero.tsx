import Image from "next/image";
import HoneycombBackground from "@/components/HoneycombBackground";
import TrackingWidget from "@/components/TrackingWidget";
import { AFFILIATE_URL, IMAGES } from "@/lib/siteConfig";

export default function HomeHero() {
  return (
    <section className="hero-gradient relative -mt-[5.25rem] min-h-svh overflow-hidden pt-[5.25rem] text-white">
      <HoneycombBackground />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-start px-4 pb-14 pt-4 text-center max-md:min-h-0 md:min-h-[calc(100svh-5.25rem)] md:justify-center md:px-6 md:py-16">
        <Image
          src={IMAGES.brandLogo}
          alt="AliExpress Tracking logo"
          width={88}
          height={88}
          priority
          className="mb-3 drop-shadow-lg md:mb-5"
        />

        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-6xl">
          AliExpress Tracking
        </h1>

        <p className="mt-2 max-w-lg text-base text-white/90 md:mt-3 md:text-xl">
          Track your packages worldwide
        </p>

        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-white/85 underline decoration-white/40 underline-offset-4 hover:text-white md:mt-3"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          aliexpress.com
        </a>

        <div className="mt-5 w-full max-w-xl md:mt-8">
          <TrackingWidget />
        </div>
      </div>
    </section>
  );
}
