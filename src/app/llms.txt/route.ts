import { ARTICLES, BRAND, HOME_FAQS, ROUTES, SITE_ORIGIN } from "@/lib/siteConfig";

export function GET() {
  const articleLinks = ARTICLES.map(
    (a) => `- [${a.title}](${SITE_ORIGIN}/${a.slug}): ${a.description}`
  ).join("\n");

  const directAnswers = HOME_FAQS.slice(0, 6)
    .map((f) => `- ${f.q} ${f.a}`)
    .join("\n");

  const body = `# ${BRAND.name}

> Independent free AliExpress package tracking and delivery help. Not affiliated with AliExpress or Alibaba Group.

## Primary pages

- [AliExpress Tracking](${SITE_ORIGIN}/): Free AliExpress order tracker
- [Blog](${SITE_ORIGIN}${ROUTES.blog}): Guides on tracking, shipping, and delivery issues
${articleLinks}
- [About Us](${SITE_ORIGIN}${ROUTES.about}): Who runs this tracking site
- [Contact Us](${SITE_ORIGIN}${ROUTES.contact}): Support and feedback
- [Privacy Policy](${SITE_ORIGIN}${ROUTES.privacy}): Privacy details
- [Disclaimer](${SITE_ORIGIN}${ROUTES.disclaimer}): Independence and liability notice

## Direct answers

${directAnswers}

## Official sources

- https://www.aliexpress.com/
- https://sale.aliexpress.com/__pc/help_center.htm

## Agent entry

- ${SITE_ORIGIN}/sitemap-index.xml
- ${SITE_ORIGIN}/index.xml

## Contact

- ${SITE_ORIGIN}${ROUTES.contact}
- ${BRAND.email}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
