"use client";

import {
  FormEvent,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { createPortal } from "react-dom";
import {
  CARRIERS,
  carrierLogoFallback,
  carrierLogoUrl,
  sortCarriersForPicker,
  type Carrier,
} from "@/lib/carriers";

export type TrackingEvent = {
  date?: string;
  status?: string;
  location?: string;
  description?: string;
};

export type TrackingResult = {
  carrier?: string;
  status?: string;
  events?: TrackingEvent[];
  origin?: string;
  destination?: string;
  latest_summary?: string;
  days_in_transit?: string;
  sync_time?: string;
};

const ALL_SORTED = sortCarriersForPicker(CARRIERS);
const CARRIER_PAGE_SIZE = 40;

function CarrierLogo({ code, size = 28, name }: { code: string; name?: string; size?: number }) {
  const [src, setSrc] = useState(() => carrierLogoUrl(code, name));

  useEffect(() => {
    setSrc(carrierLogoUrl(code, name));
  }, [code, name]);

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className="rounded object-contain bg-white"
      style={{ width: size, height: size }}
      loading="lazy"
      decoding="async"
      onError={() => setSrc(carrierLogoFallback(code, name))}
    />
  );
}

export default function TrackingWidget() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrier, setCarrier] = useState<Carrier | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [trackedNumber, setTrackedNumber] = useState("");
  const [, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [visibleCount, setVisibleCount] = useState(CARRIER_PAGE_SIZE);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const trackingInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setShowAllEvents(false);
  }, [trackedNumber]);

  // Keep mobile keyboard from shoving the page without position:fixed (that blanks scroll)
  useEffect(() => {
    const input = trackingInputRef.current;
    if (!input) return;

    const isMobileView = () => window.matchMedia("(max-width: 767px)").matches;
    const { body, documentElement } = document;
    let scrollY = 0;
    let locked = false;
    let timers: number[] = [];
    let prev = { htmlOverflow: "", bodyOverflow: "" };

    const pinScroll = () => {
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, left: 0, behavior: "auto" });
      }
    };

    const unlock = () => {
      if (!locked) return;
      locked = false;
      documentElement.classList.remove("tracking-focus");
      documentElement.style.overflow = prev.htmlOverflow;
      body.style.overflow = prev.bodyOverflow;
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
      window.visualViewport?.removeEventListener("resize", pinScroll);
      window.visualViewport?.removeEventListener("scroll", pinScroll);
      window.scrollTo({ top: scrollY, left: 0, behavior: "auto" });
    };

    const lock = () => {
      if (locked || !isMobileView()) return;
      locked = true;
      scrollY = window.scrollY;
      prev = {
        htmlOverflow: documentElement.style.overflow,
        bodyOverflow: body.style.overflow,
      };
      documentElement.classList.add("tracking-focus");
      documentElement.style.overflow = "hidden";
      body.style.overflow = "hidden";
      pinScroll();
      timers = [50, 150, 350].map((ms) => window.setTimeout(pinScroll, ms));
      window.visualViewport?.addEventListener("resize", pinScroll);
      window.visualViewport?.addEventListener("scroll", pinScroll);
    };

    const onFocus = () => lock();
    const onBlur = () => unlock();

    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);
    return () => {
      unlock();
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    if (!result) return;
    const id = window.setTimeout(() => {
      document.getElementById("tracking-result")?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 80);
    return () => window.clearTimeout(id);
  }, [result]);

  useEffect(() => {
    if (!modalOpen) return;

    const { body, documentElement } = document;
    const scrollY = window.scrollY;
    const prev = {
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      htmlOverflow: documentElement.style.overflow,
      htmlOverscroll: documentElement.style.overscrollBehavior,
    };

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    documentElement.style.overflow = "hidden";
    documentElement.style.overscrollBehavior = "none";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const focusId = window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 120);

    return () => {
      window.clearTimeout(focusId);
      body.style.overflow = prev.bodyOverflow;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      documentElement.style.overflow = prev.htmlOverflow;
      documentElement.style.overscrollBehavior = prev.htmlOverscroll;
      window.removeEventListener("keydown", onKey);
      window.scrollTo(0, scrollY);
    };
  }, [modalOpen]);

  const filtered = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    if (!q) return ALL_SORTED;
    return sortCarriersForPicker(
      CARRIERS.filter(
        (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
      )
    );
  }, [deferredSearch]);

  useEffect(() => {
    if (!modalOpen) return;
    setVisibleCount(CARRIER_PAGE_SIZE);
    listRef.current?.scrollTo({ top: 0 });
  }, [modalOpen, deferredSearch]);

  useEffect(() => {
    if (!modalOpen) return;
    const node = loadMoreRef.current;
    const root = listRef.current;
    if (!node || !root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setVisibleCount((count) => Math.min(count + CARRIER_PAGE_SIZE, filtered.length));
      },
      { root, rootMargin: "120px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [modalOpen, filtered.length, visibleCount]);

  const visibleCarriers = filtered.slice(0, visibleCount);

  async function trackPackage(e?: FormEvent) {
    e?.preventDefault();
    const number = trackingNumber.trim();
    if (!number) {
      setError("Please enter a tracking number");
      return;
    }
    if (!/^[A-Za-z0-9]{8,40}$/.test(number)) {
      setError("Please enter a valid tracking number");
      return;
    }

    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tracking_number: number,
          carrier_code: carrier?.code || "",
          carrier_name: carrier?.name || "",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json?.message || json?.data?.message || "Unable to track package");
        return;
      }
      startTransition(() => {
        setTrackedNumber(number);
        const data = json.data as TrackingResult;
        if (carrier?.name) {
          data.carrier = carrier.name;
        }
        setResult(data);
      });
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function selectCarrier(c: Carrier) {
    setCarrier(c);
    setModalOpen(false);
    setSearch("");
  }

  function clearCarrier() {
    setCarrier(null);
  }

  const modal =
    mounted && modalOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[2147483646] flex items-end justify-center overflow-hidden overscroll-none bg-ink/55 p-0 sm:items-center sm:p-4"
            onClick={() => setModalOpen(false)}
            onTouchMove={(e) => {
              if (e.target === e.currentTarget) e.preventDefault();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="carrier-modal-title"
          >
            <div
              className="flex max-h-[min(90dvh,90vh)] w-full max-w-2xl flex-col rounded-t-2xl bg-white shadow-lift sm:max-h-[85vh] sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3.5">
                <h3 id="carrier-modal-title" className="font-display text-lg font-bold text-ink">
                  Choose carrier
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-2xl leading-none text-ink-mute hover:bg-slate-100 focus-ring"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <div className="shrink-0 border-b border-slate-100 px-4 py-3">
                <input
                  ref={searchInputRef}
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search carriers (Cainiao, DHL, Yun Express…)"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-base text-ink focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  enterKeyHint="search"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
                <p className="mt-2 text-xs text-ink-mute">
                  {filtered.length} carrier{filtered.length === 1 ? "" : "s"}
                  {!deferredSearch.trim() ? " · popular AliExpress carriers listed first" : ""}
                </p>
              </div>

              <div
                ref={listRef}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 [-webkit-overflow-scrolling:touch]"
              >
                {filtered.length === 0 ? (
                  <p className="px-3 py-10 text-center text-sm text-ink-mute">No carriers found</p>
                ) : (
                  <>
                    <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {visibleCarriers.map((c) => {
                        const selected = carrier?.code === c.code;
                        return (
                          <li key={c.code}>
                            <button
                              type="button"
                              onClick={() => selectCarrier(c)}
                              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                                selected
                                  ? "bg-teal-100 ring-1 ring-teal-300"
                                  : "active:bg-teal-50"
                              }`}
                            >
                              <CarrierLogo code={c.code} name={c.name} size={32} />
                              <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
                                {c.name}
                              </span>
                              {selected && (
                                <span className="text-xs font-semibold text-teal-800">Selected</span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {visibleCount < filtered.length ? (
                      <div
                        ref={loadMoreRef}
                        className="flex items-center justify-center py-4 text-xs font-medium text-ink-mute"
                      >
                        Loading more…
                      </div>
                    ) : null}
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="w-full max-w-xl mx-auto">
      <form onSubmit={trackPackage} className="space-y-3" noValidate>
        <div className="flex overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-black/5">
          <label htmlFor="tracking-number" className="sr-only">
            Enter tracking number
          </label>
          <input
            ref={trackingInputRef}
            id="tracking-number"
            type="text"
            value={trackingNumber}
            onChange={(e) => {
              setTrackingNumber(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter tracking number"
            required
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            inputMode="text"
            className="min-w-0 flex-1 border-0 bg-transparent px-5 py-4 text-base text-ink placeholder:text-slate-400 focus:outline-none focus:ring-0"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex shrink-0 items-center justify-center bg-[#E62D02] px-5 text-white transition hover:bg-[#C42602] disabled:opacity-70 focus-ring"
            aria-label="Track package"
          >
            {loading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!carrier ? (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FD9900] px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#E08800] focus-ring"
            >
              Choose Carrier
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-medium text-ink shadow-sm ring-1 ring-black/5">
              <CarrierLogo code={carrier.code} name={carrier.name} size={22} />
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="hover:text-teal-800 focus-ring rounded"
              >
                {carrier.name}
              </button>
              <button
                type="button"
                onClick={clearCarrier}
                className="ml-1 flex h-6 w-6 items-center justify-center rounded-full text-ink-mute hover:bg-slate-100 hover:text-ink focus-ring"
                aria-label="Clear carrier"
              >
                ×
              </button>
            </div>
          )}
        </div>
      </form>

      {error ? (
        <p
          className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-100"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      {result ? (
        <div
          id="tracking-result"
          className="mt-4 overflow-hidden rounded-2xl bg-white text-left shadow-lift ring-1 ring-black/5"
        >
          {/* Compact status summary — visible at a glance */}
          <div className="px-4 py-3 sm:px-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-mono text-xs font-semibold tracking-wide text-ink-mute">
                  {trackedNumber}
                </p>
                <p
                  className={`mt-1 font-display text-xl font-extrabold leading-tight ${
                    /delivered/i.test(result.status || "")
                      ? "text-emerald-600"
                      : /out for delivery|transit|shipped|picked/i.test(result.status || "")
                        ? "text-teal-700"
                        : "text-ink"
                  }`}
                >
                  {result.status || "Status unknown"}
                </p>
              </div>
              {result.carrier && result.carrier !== "Unknown" ? (
                <span className="shrink-0 rounded-full bg-teal-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-teal-900">
                  {result.carrier}
                </span>
              ) : null}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-mute">
              {(result.origin || result.destination) && (
                <span className="inline-flex items-center gap-1.5 font-medium text-ink-soft">
                  <span className="max-w-[9rem] truncate">{result.origin || "—"}</span>
                  <span aria-hidden className="text-coral">
                    →
                  </span>
                  <span className="max-w-[9rem] truncate">{result.destination || "—"}</span>
                </span>
              )}
              {result.days_in_transit ? (
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-ink-soft">
                  {result.days_in_transit}
                </span>
              ) : null}
            </div>

            {result.latest_summary ? (
              <p className="mt-2 line-clamp-2 text-sm leading-snug text-ink-soft">
                {result.latest_summary}
              </p>
            ) : null}
          </div>

          {result.events && result.events.length > 0 ? (
            <div className="border-t border-slate-100">
              <div className="flex items-center justify-between px-4 py-2 sm:px-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-mute">
                  Timeline · {result.events.length} updates
                </p>
                {result.events.length > 4 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllEvents((v) => !v)}
                    className="text-[11px] font-bold text-teal-700 hover:text-teal-900 focus-ring rounded"
                  >
                    {showAllEvents ? "Show less" : "Show all"}
                  </button>
                ) : null}
              </div>

              <ol
                className={`space-y-0 px-4 pb-3 sm:px-5 ${
                  showAllEvents
                    ? "max-h-[min(40vh,280px)] overflow-y-auto overscroll-contain"
                    : ""
                }`}
              >
                {(showAllEvents ? result.events : result.events.slice(0, 4)).map((ev, i) => {
                  const isLatest = i === 0;
                  return (
                    <li
                      key={`${ev.date}-${i}`}
                      className="relative flex gap-2.5 border-l-2 border-slate-100 py-1.5 pl-3 first:pt-0 last:pb-0"
                      style={{ marginLeft: 5 }}
                    >
                      <span
                        className={`absolute -left-[5px] top-2.5 h-2 w-2 rounded-full ${
                          isLatest ? "bg-coral ring-2 ring-coral/25" : "bg-slate-300"
                        }`}
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-[13px] leading-snug ${
                            isLatest ? "font-semibold text-ink" : "font-medium text-ink-soft"
                          }`}
                        >
                          {ev.status || ev.description || "Update"}
                        </p>
                        {(ev.location || ev.date) && (
                          <p className="mt-0.5 text-[11px] leading-tight text-ink-mute">
                            {[ev.location, ev.date].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>

              {!showAllEvents && result.events.length > 4 ? (
                <button
                  type="button"
                  onClick={() => setShowAllEvents(true)}
                  className="w-full border-t border-slate-100 py-2 text-center text-xs font-semibold text-teal-700 hover:bg-teal-50/60 focus-ring"
                >
                  +{result.events.length - 4} more updates
                </button>
              ) : null}
            </div>
          ) : (
            <p className="border-t border-slate-100 px-4 py-3 text-sm text-ink-mute sm:px-5">
              No scan events yet. International parcels often go quiet between airports and customs.
            </p>
          )}
        </div>
      ) : null}

      {modal}
    </div>
  );
}
