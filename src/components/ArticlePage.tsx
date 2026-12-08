import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import type { Metadata } from "next";
import MarkdownContent from "@/components/MarkdownContent";
import { getMarkdown, stripLeadingH1 } from "@/lib/content";
import { ARTICLES, BRAND, IMAGES, SITE_ORIGIN } from "@/lib/siteConfig";

type ArticleMeta = (typeof ARTICLES)[number];

export function articleMetadata(article: ArticleMeta): Metadata {
  const url = `${SITE_ORIGIN}/${article.slug}`;
  const metaTitle = article.metaTitle;
  return {
    title: { absolute: metaTitle },
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: metaTitle,
      description: article.description,
      url,
      siteName: BRAND.name,
      type: "article",
      publishedTime: article.date,
      images: [{ url: `${SITE_ORIGIN}${article.image}`, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: article.description,
      images: [`${SITE_ORIGIN}${article.image}`],
    },
  };
}

export default function ArticlePage({
  article,
  contentSlug,
}: {
  article: ArticleMeta;
  contentSlug?: string;
}) {
  const raw = getMarkdown(contentSlug || article.slug);
  const content = stripLeadingH1(raw);
  const url = `${SITE_ORIGIN}/${article.slug}`;
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: [`${SITE_ORIGIN}${article.image}`],
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: BRAND.name, url: SITE_ORIGIN },
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}${IMAGES.logo}` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_ORIGIN}/category/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  return (
    <>
      <Script id={`article-schema-${article.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Script id={`breadcrumb-${article.slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <article className="bg-paper">
        {/* Clean editorial header — no honeycomb pattern, no overlapping hero card */}
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-3xl px-4 pb-8 pt-8 md:px-6 md:pb-10 md:pt-12">
            <nav className="mb-5 text-sm text-ink-mute" aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="transition hover:text-teal-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden className="text-slate-300">
                  /
                </li>
                <li>
                  <Link href="/category/blog" className="transition hover:text-teal-700">
                    Blog
                  </Link>
                </li>
                <li aria-hidden className="text-slate-300">
                  /
                </li>
                <li className="line-clamp-1 text-ink-soft">Guide</li>
              </ol>
            </nav>

            <p className="section-kicker">Tracking guide</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink md:text-[2.35rem] md:leading-[1.15]">
              {article.title}
            </h1>
            <p className="mt-4 text-sm text-ink-mute md:text-base">
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="mx-2 text-slate-300">·</span>
              <span>{BRAND.name}</span>
              <span className="mx-2 text-slate-300">·</span>
              <span>{BRAND.domain}</span>
            </p>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
              {article.description}
            </p>
          </div>

          <div className="mx-auto max-w-4xl px-4 pb-10 md:px-6 md:pb-12">
            <div className="relative aspect-[1200/630] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                className="object-contain"
                sizes="(max-width:1024px) 100vw, 896px"
              />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
          <MarkdownContent content={content} />
        </div>

        {related.length > 0 && (
          <aside className="border-t border-slate-200 bg-white py-12 md:py-14">
            <div className="mx-auto max-w-6xl px-4 md:px-6">
              <p className="section-kicker">Keep reading</p>
              <h2 className="font-display text-2xl font-bold text-ink">Related guides</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/${a.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-slate-200 bg-paper transition hover:border-teal-200 hover:shadow-soft"
                  >
                    <div className="relative aspect-[1200/630] overflow-hidden bg-slate-100">
                      <Image
                        src={a.image}
                        alt=""
                        fill
                        className="object-contain transition duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width:768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-base font-semibold text-ink group-hover:text-teal-800 line-clamp-2">
                        {a.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        )}
      </article>
    </>
  );
}
