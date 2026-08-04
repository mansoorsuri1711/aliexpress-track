import ArticlePage, { articleMetadata } from "@/components/ArticlePage";
import { ARTICLES } from "@/lib/siteConfig";

const article = ARTICLES.find(
  (a) => a.slug === "how-to-track-your-aliexpress-order-with-aliexpresstracking-2025-guide"
)!;

export const metadata = articleMetadata(article);

export default function Page() {
  return <ArticlePage article={article} />;
}
