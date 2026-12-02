import Link from "next/link";
import { getLatestArticles, getPopularArticles } from "@/data/articles";

const flickrImages = [
  "/assets/uploads/2019/09/28-600x400.jpg",
  "/assets/uploads/2019/09/29-600x400.jpg",
  "/assets/uploads/2019/09/3-600x400.jpg",
  "/assets/uploads/2019/09/5-600x400.jpg",
  "/assets/uploads/2019/09/life-style-600x400.jpg",
  "/assets/uploads/2019/09/music_1-720x570.jpg",
  "/assets/uploads/2018/12/19-720x570.jpg",
  "/assets/uploads/2018/12/20-720x570.jpg",
];

export function ArticleSidebar() {
  const popular = getPopularArticles(4);
  const recent = getLatestArticles(5);

  return (
    <div className="article-sidebar-inner">
      <Link href="/blog" className="article-sidebar-ad" aria-label="Publicidad">
        <img
          src="/assets/uploads/2019/09/small-ads.png"
          alt="Publicidad"
          loading="lazy"
        />
      </Link>

      <section className="article-sidebar-section" aria-labelledby="article-popular-title">
        <h2 id="article-popular-title" className="article-sidebar-title">
          Entradas populares
        </h2>
        <div className="article-popular-grid">
          {popular.map((post) => (
            <article className="article-popular-card" key={post.slug}>
              <Link href={`/${post.slug}`} className="article-popular-image">
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>
              <h3>
                <Link href={`/${post.slug}`}>{post.title}</Link>
              </h3>
              <span className="article-sidebar-date">
                <i className="fa fa-calendar-days" aria-hidden="true" />
                {post.date}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="article-sidebar-section" aria-labelledby="article-flickr-title">
        <h2 id="article-flickr-title" className="article-sidebar-title">
          Lo último de Flickr
        </h2>
        <ul className="article-flickr-grid">
          {flickrImages.map((src, index) => (
            <li key={src}>
              <Link
                href="/blog"
                aria-label={`Imagen ${index + 1} de la galería de Flickr`}
              >
                <img src={src} alt="" loading="lazy" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="article-sidebar-section" aria-labelledby="article-recent-title">
        <h2 id="article-recent-title" className="article-sidebar-title">
          Entradas recientes
        </h2>
        <ul className="article-recent-list">
          {recent.map((post) => (
            <li key={post.slug}>
              <Link href={`/${post.slug}`} className="article-recent-image">
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>
              <div className="article-recent-body">
                <h3>
                  <Link href={`/${post.slug}`}>{post.title}</Link>
                </h3>
                <span className="article-sidebar-date">
                  <i className="fa fa-calendar-days" aria-hidden="true" />
                  {post.date}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
