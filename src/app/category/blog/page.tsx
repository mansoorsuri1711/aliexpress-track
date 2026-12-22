import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ARTICLES, BRAND, ROUTES, SITE_ORIGIN } from "@/lib/siteConfig";

const PAGE_URL = `${SITE_ORIGIN}${ROUTES.blog}`;
const PAGE_TITLE = "Blog - AliExpress Tracking";
const PAGE_DESCRIPTION =
  "Practical AliExpress tracking guides: tracking numbers, shipping times, Choice, customs, delivery problems, and fixes when tracking stalls.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND.name,
    type: "website",
  },
};

export default function BlogCategoryPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
          <p className="section-kicker">Guides & tips</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Blog
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-mute md:text-lg">
            {PAGE_DESCRIPTION}
          </p>
          <div className="mt-6 h-1 w-14 rounded-full bg-gradient-to-r from-teal-600 to-coral" aria-hidden />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <article
              key={a.slug}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-teal-200 hover:shadow-soft"
            >
              <Link href={`/${a.slug}`} className="block">
                <div className="relative aspect-[1200/630] overflow-hidden bg-slate-100">
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    className="object-contain transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <time
                    className="text-xs font-semibold uppercase tracking-wide text-teal-700"
                    dateTime={a.date}
                  >
                    {new Date(a.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="mt-2 font-display text-xl font-bold text-ink group-hover:text-teal-800 line-clamp-2">
                    {a.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mute line-clamp-3">
                    {a.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral">
                    Read guide
                    <span aria-hidden className="transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
