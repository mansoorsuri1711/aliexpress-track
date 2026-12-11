"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BRAND, IMAGES, ROUTES } from "@/lib/siteConfig";

const navLinks = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.blog, label: "Blog" },
  { href: ROUTES.about, label: "About Us" },
  { href: ROUTES.contact, label: "Contact Us" },
  { href: ROUTES.disclaimer, label: "Disclaimer" },
  { href: ROUTES.privacy, label: "Privacy Policy" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const mobileMenu =
    mounted && open
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] flex flex-col bg-white/95 backdrop-blur-xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-4">
              <Link
                href="/"
                className="flex min-w-0 items-center gap-2.5"
                aria-label={`${BRAND.name} home`}
                onClick={() => setOpen(false)}
              >
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-black/5">
                  <Image
                    src={IMAGES.logo}
                    alt={`${BRAND.name} logo`}
                    width={36}
                    height={36}
                    className="object-cover"
                  />
                </span>
                <span className="truncate font-display text-lg font-bold tracking-tight">
                  <span className="text-[#E62D02]">AliExpress</span>{" "}
                  <span className="text-ink">Tracking</span>
                </span>
              </Link>
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink hover:bg-slate-100 focus-ring"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5" aria-label="Mobile">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-4 py-3.5 text-base font-semibold transition ${
                    isActive(href)
                      ? "bg-slate-100 text-ink"
                      : "text-ink-soft hover:bg-slate-50 hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="shrink-0 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/#tracking-number"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-[#E62D02] px-4 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#C42602] focus-ring"
              >
                Track
              </Link>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <header className="sticky top-0 z-40 h-0 overflow-visible">
      <div className="absolute inset-x-0 top-0 px-3 pt-3 md:px-4 md:pt-4">
        <div className="site-header mx-auto flex h-[3.75rem] max-w-6xl items-center gap-2 rounded-full px-2.5 pl-3 sm:gap-3 sm:px-3 md:h-16 md:pl-4 md:pr-3">
          <Link
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 group"
            aria-label={`${BRAND.name} home`}
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-black/5 md:h-10 md:w-10">
              <Image
                src={IMAGES.logo}
                alt={`${BRAND.name} logo`}
                width={40}
                height={40}
                className="object-cover"
                priority
              />
            </span>
            <span className="truncate font-display text-[0.95rem] font-bold tracking-tight md:text-lg">
              <span className="text-[#E62D02] transition-colors group-hover:text-[#C42602]">AliExpress</span>{" "}
              <span className="text-ink">Tracking</span>
            </span>
          </Link>

          <nav
            className="mx-2 hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex"
            aria-label="Primary"
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
                  isActive(href)
                    ? "bg-slate-100 text-ink"
                    : "text-slate-500 hover:bg-slate-50 hover:text-ink"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 xl:ml-0">
            <Link
              href="/#tracking-number"
              className="hidden items-center justify-center rounded-full bg-[#E62D02] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#C42602] focus-ring xl:inline-flex"
            >
              Track
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink hover:bg-slate-100 xl:hidden focus-ring"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenu}
    </header>
  );
}
