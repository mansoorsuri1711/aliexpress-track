export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="hero-gradient relative -mt-[5.25rem] overflow-hidden pt-[5.25rem] text-white">
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pb-8 pt-6 text-center md:min-h-[calc(100svh-5.25rem)] md:justify-center md:px-6 md:py-16">
          <div className="mb-5 h-[88px] w-[88px] rounded-2xl bg-white/20" />
          <div className="h-10 w-[min(100%,18rem)] rounded-lg bg-white/25 sm:h-12 sm:w-[22rem]" />
          <div className="mt-3 h-5 w-52 rounded bg-white/15" />
          <div className="mt-3 h-4 w-28 rounded bg-white/10" />
          <div className="mt-8 w-full max-w-xl">
            <div className="h-14 w-full rounded-2xl bg-white shadow-lift" />
            <div className="mt-3 h-10 w-40 rounded-xl bg-[#FD9900]/80" />
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="h-3 w-36 rounded bg-slate-200" />
          <div className="mt-3 h-8 w-48 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-full max-w-xl rounded bg-slate-100" />
          <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-36 rounded-2xl border border-slate-200 bg-white" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
