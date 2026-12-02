import Link from "next/link";
import type { Article } from "@/data/articles";
import { CategoryBadge } from "@/components/shared/CategoryBadge";
import { PostMeta } from "@/components/shared/PostMeta";
import { ShareBar } from "./ShareBar";

export function ArticleBreadcrumbs({ article }: { article: Article }) {
  return (
    <div className="breadcrumbs">
      <div className="site-container">
        <Link href="/">Inicio</Link> /{" "}
        <Link href={`/category/${article.category}`}>{article.categoryName}</Link> /{" "}
        {article.title}
      </div>
    </div>
  );
}

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <header className="article-header">
      <CategoryBadge slug={article.category} name={article.categoryName} color={article.categoryColor} />
      <h1>{article.title}</h1>
      <PostMeta author={article.author} date={article.date} views={article.views} />
      <ShareBar title={article.title} slug={article.slug} />
      <img className="article-hero" src={article.image} alt={article.title} />
    </header>
  );
}
