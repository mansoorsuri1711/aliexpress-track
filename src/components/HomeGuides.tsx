import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/lib/siteConfig";

export default function HomeGuides() {
  return (
    <section className="border-y border-slate-200 bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="section-kicker">Guides & tips</p>
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Tracking guides</h2>
          <p className="mt-2 text-ink-mute">
            Step-by-step help for common AliExpress shipping and tracking questions.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <Link
              key={a.slug}
              href={`/${a.slug}`}
              className="group block overflow-hidden rounded-2xl border border-slate-200 bg-paper shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-soft"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={a.image}
                  alt={a.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent opacity-60" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-ink group-hover:text-teal-800 line-clamp-2">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-mute line-clamp-2">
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
          ))}
        </div>
      </div>
    </section>
  );
}
