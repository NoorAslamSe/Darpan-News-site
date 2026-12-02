import Link from "next/link";
import { articles, getPopularArticles } from "@/data/articles";
import { PostCard } from "@/components/shared/PostCard";
import { PopularWidget, CategoriesWidget } from "@/components/home/SidebarWidgets";
import { Pagination } from "@/components/shared/Pagination";

export const metadata = { title: "Blog | Darpan", description: "Todas las noticias y reportajes publicados en Darpan." };

export default function BlogPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Blog
        </div>
      </div>
      <section className="site-container section-space">
        <div className="section-heading">
          <h2>
            <span className="accent-bar" />
            Todas las noticias
          </h2>
        </div>
        <div className="article-layout">
          <div>
            <div className="archive-grid">
              {articles.slice(0, 24).map((article) => (
                <PostCard key={article.slug} article={article} />
              ))}
            </div>
            <Pagination basePath="/blog" total={4} />
          </div>
          <aside>
            <PopularWidget articles={getPopularArticles(6)} />
            <CategoriesWidget />
          </aside>
        </div>
      </section>
    </>
  );
}
