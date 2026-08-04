import type { ReactNode } from "react";
import { BRAND } from "@/lib/siteConfig";

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
};

/** Shared chrome for About / Contact / Privacy / Disclaimer */
export default function ContentPageShell({
  title,
  description,
  children,
  wide = false,
}: Props) {
  return (
    <div className="bg-paper">
      <header className="border-b border-slate-200 bg-white">
        <div className={`mx-auto px-4 py-10 md:px-6 md:py-14 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
          <p className="section-kicker">{BRAND.domain}</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-mute md:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-6 h-1 w-14 rounded-full bg-gradient-to-r from-teal-600 to-coral" aria-hidden />
        </div>
      </header>

      <div className={`mx-auto px-4 py-10 md:px-6 md:py-14 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
        {children}
      </div>
    </div>
  );
}
