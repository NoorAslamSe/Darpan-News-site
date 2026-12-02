import Link from "next/link";
import type { Article } from "@/data/articles";

export function RelatedPosts({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="article-related" aria-labelledby="article-related-title">
      <h2 id="article-related-title" className="article-related-title">
        También te puede gustar
      </h2>
      <div className="article-related-grid">
        {articles.slice(0, 3).map((article) => (
          <article key={article.slug}>
            <Link href={`/${article.slug}`} className="article-related-image">
              <img src={article.image} alt={article.title} loading="lazy" />
            </Link>
            <span className="article-related-date">
              <i className="fa fa-calendar-days" aria-hidden="true" />
              {article.date}
            </span>
            <h3>
              <Link href={`/${article.slug}`}>{article.title}</Link>
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
