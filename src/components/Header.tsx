"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BRAND, IMAGES, ROUTES } from "@/lib/siteConfig";

const navLinks = [
  { href: ROUTES.home, label: "AliExpress Tracking" },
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
            className="fixed inset-0 z-[100] flex flex-col bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 px-4">
              <Link
                href="/"
                className="flex min-w-0 items-center gap-2.5"
                aria-label={`${BRAND.name} home`}
                onClick={() => setOpen(false)}
              >
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-sm ring-1 ring-slate-200">
                  <Image
                    src={IMAGES.logo}
                    alt={`${BRAND.name} logo`}
                    width={36}
                    height={36}
                    className="object-cover"
                  />
                </span>
                <span className="truncate font-display text-lg font-bold tracking-tight text-ink">
                  {BRAND.name}
                </span>
              </Link>
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-slate-100 focus-ring"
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
                  className={`rounded-xl px-4 py-3.5 text-base font-semibold transition ${
                    isActive(href)
                      ? "bg-teal-100 text-teal-900"
                      : "text-ink hover:bg-slate-50"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="shrink-0 border-t border-slate-200/80 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/#tracking-number"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-[#E62D02] px-4 py-3.5 text-base font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#C42602] focus-ring"
              >
                Track
              </Link>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 md:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 group" aria-label={`${BRAND.name} home`}>
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg shadow-sm ring-1 ring-slate-200">
            <Image
              src={IMAGES.logo}
              alt={`${BRAND.name} logo`}
              width={36}
              height={36}
              className="object-cover"
              priority
            />
          </span>
          <span className="truncate font-display text-lg font-bold tracking-tight text-ink group-hover:text-teal-800 transition-colors md:text-xl">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`relative pb-0.5 text-sm font-semibold transition-colors ${
                isActive(href) ? "text-teal-800" : "text-ink-soft hover:text-teal-700"
              }`}
            >
              {label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-coral transition-all duration-300 ${
                  isActive(href) ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-slate-100 lg:hidden focus-ring"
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

      {mobileMenu}
    </header>
  );
}
