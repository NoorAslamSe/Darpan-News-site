"use client";

import { useState } from "react";
import Link from "next/link";
import { articles, imageAspectRatio, type Article } from "@/data/articles";
import { homeImageBaseSlugs } from "@/data/homeImageMap";
import { HeroGrid } from "@/components/home/HeroGrid";
import { SectionCarousel, type SplitSlide } from "@/components/home/SectionCarousel";
import { VideoSection } from "@/components/home/VideoSection";
import {
  CategoriesWidget,
  MostViewsWidget,
  PopularWidget,
  SmallAd,
  SocialLinks,
} from "@/components/home/SidebarWidgets";

const upload = (path: string) => `/assets/uploads/${path}`;
const heroUpload = (path: string) => `/images/uploads/${path}`;
const basePath = (path: string) => path.replace(/-\d+x\d+(?=\.[^./]+$)/, "");

type BadgeName =
  | "Negocios"
  | "Mercados"
  | "Moda"
  | "Salud"
  | "Estilo de vida"
  | "Música"
  | "Política"
  | "Ciencia"
  | "Deportes"
  | "Críquet"
  | "Fútbol"
  | "Esquí"
  | "Guerra política"
  | "Mundo";

const badges: Record<BadgeName, { label: string; color: string }> = {
  Negocios: { label: "Negocios", color: "#00b3eb" },
  Mercados: { label: "Mercados", color: "#fc1515" },
  Moda: { label: "Moda", color: "#e20346" },
  Salud: { label: "Salud", color: "#a007d2" },
  "Estilo de vida": { label: "Estilo de vida", color: "#c8003b" },
  Música: { label: "Música", color: "#fc1616" },
  Política: { label: "Política", color: "#e45d0b" },
  Ciencia: { label: "Ciencia", color: "#0795df" },
  Deportes: { label: "Deportes", color: "#f2b500" },
  Críquet: { label: "Críquet", color: "#28a745" },
  Fútbol: { label: "Fútbol", color: "#a007d2" },
  Esquí: { label: "Esquí", color: "#0795df" },
  "Guerra política": { label: "Guerra política", color: "#0fc6ae" },
  Mundo: { label: "Mundo", color: "#0aa821" },
};

const p = (path: string, badge?: BadgeName): Article => {
  const base = basePath(path);
  const source = articles.find((article) => article.slug === homeImageBaseSlugs[base]) ?? articles[0];
  const selected = badge ? badges[badge] : undefined;
  return {
    ...source,
    image: upload(path),
    categoryName: selected?.label ?? source.categoryName,
    categoryColor: selected?.color ?? source.categoryColor,
  };
};

const hp = (path: string, badge: BadgeName, title?: string): Article => ({
  ...p(path, badge),
  image: heroUpload(path),
  ...(title ? { title } : {}),
});

const slide = (
  lead: string,
  leadBadge: BadgeName,
  items: Array<[string, BadgeName]>,
): SplitSlide => ({
  lead: p(lead, leadBadge),
  items: items.map(([path, badge]) => p(path, badge)),
});

const heroSlides = [
  hp("2018/12/20-690x579.jpg", "Negocios"),
  hp("2018/12/15-690x579.jpg", "Negocios"),
  hp("2018/12/23-690x579.jpg", "Negocios", "El comité vuelve a fijar el plazo"),
  hp("2018/12/33-690x579.jpg", "Negocios", "Toshiba impulsa su negocio"),
  hp("2018/12/32-690x579.jpg", "Negocios"),
  hp("2018/12/41-690x579.jpg", "Negocios", "Eso es algo que de verdad quería conseguir"),
  hp("2018/12/42-690x579.jpg", "Negocios"),
  hp("2018/12/44-690x579.jpg", "Mercados", "El comité fijará el plazo (II)"),
  hp("2018/12/45-690x579.jpg", "Mercados"),
  hp("2018/12/46-690x579.jpg", "Mercados", "Corte croata declara la mayor quiebra"),
  hp("2018/12/39-690x579.jpg", "Mercados"),
];

const heroMini = [
  hp("2018/12/sports_1-1-760x395.jpg", "Críquet"),
  hp("2019/01/6-760x395.jpg", "Política"),
  hp("2019/09/5-760x395.jpg", "Estilo de vida"),
  hp("2019/09/music_1-760x395.jpg", "Música"),
  hp("2018/12/40-760x395.jpg", "Ciencia"),
  hp("2019/09/3-760x395.jpg", "Moda"),
];

const trendingSlides = [
  slide("2018/12/20-760x475.jpg", "Negocios", [
    ["2018/12/15-720x570.jpg", "Negocios"],
    ["2018/12/23-720x570.jpg", "Negocios"],
    ["2018/12/33-720x570.jpg", "Negocios"],
    ["2018/12/32-720x570.jpg", "Negocios"],
  ]),
  slide("2019/01/fashion_3-760x475.jpg", "Moda", [
    ["2019/09/3-720x570.jpg", "Moda"],
    ["2019/09/9-720x570.jpg", "Moda"],
    ["2019/01/11-720x570.jpg", "Moda"],
    ["2019/01/1-2-720x570.jpg", "Moda"],
  ]),
  slide("2018/12/tech4-760x475.jpg", "Salud", [
    ["2018/12/10-720x570.jpg", "Salud"],
    ["2018/12/27-720x570.jpg", "Salud"],
    ["2018/12/37-720x570.jpg", "Salud"],
    ["2018/12/26-720x570.jpg", "Salud"],
  ]),
  slide("2019/09/34-760x475.jpg", "Estilo de vida", [
    ["2019/09/5-720x570.jpg", "Estilo de vida"],
    ["2019/09/life-style-720x570.jpg", "Estilo de vida"],
    ["2019/09/29-720x570.jpg", "Estilo de vida"],
    ["2019/09/28-720x570.jpg", "Estilo de vida"],
  ]),
  slide("2018/12/44-760x475.jpg", "Mercados", [
    ["2018/12/42-720x570.jpg", "Negocios"],
    ["2018/12/45-720x570.jpg", "Mercados"],
    ["2018/12/46-720x570.jpg", "Mercados"],
    ["2018/12/39-720x570.jpg", "Mercados"],
  ]),
  slide("2019/01/music_4-760x475.jpg", "Música", [
    ["2019/09/music_1-720x570.jpg", "Música"],
    ["2019/01/music_2.-720x570.jpg", "Música"],
    ["2019/01/tech1-720x570.jpg", "Música"],
    ["2018/12/music_7-720x570.jpg", "Música"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-720x570.jpg", "Política"],
    ["2018/12/politics_2-1-720x570.jpg", "Política"],
    ["2018/12/politics_3-1-720x570.jpg", "Política"],
    ["2018/12/politics_4-1-720x570.jpg", "Política"],
  ]),
  slide("2018/12/40-760x475.jpg", "Ciencia", [
    ["2018/12/seience_2-720x570.jpg", "Ciencia"],
    ["2018/12/seience_3-720x570.jpg", "Ciencia"],
    ["2018/12/seience_4-720x570.jpg", "Ciencia"],
    ["2018/12/tech2-720x570.jpg", "Ciencia"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-720x570.jpg", "Deportes"],
    ["2018/12/18-720x570.jpg", "Deportes"],
    ["2018/12/sports_3-720x570.jpg", "Deportes"],
    ["2018/12/sports_4-720x570.jpg", "Deportes"],
  ]),
  slide("2019/01/12-760x475.jpg", "Mundo", [
    ["2018/12/world_3-720x570.jpg", "Mundo"],
    ["2018/12/world_4-1-720x570.jpg", "Mundo"],
    ["2018/12/world_5-720x570.jpg", "Mundo"],
    ["2018/12/world_6-1-720x570.jpg", "Mundo"],
  ]),
];

const fashionSlides = [
  slide("2019/01/fashion_3-550x650.jpg", "Moda", [
    ["2019/09/3-600x400.jpg", "Moda"],
    ["2019/09/9-600x400.jpg", "Moda"],
    ["2019/01/11-600x400.jpg", "Moda"],
    ["2019/01/1-2-600x400.jpg", "Moda"],
  ]),
  slide("2019/09/34-550x650.jpg", "Estilo de vida", [
    ["2019/09/5-600x400.jpg", "Estilo de vida"],
    ["2019/09/life-style-600x400.jpg", "Estilo de vida"],
    ["2019/09/29-600x400.jpg", "Estilo de vida"],
    ["2019/09/28-600x400.jpg", "Estilo de vida"],
  ]),
];

const fashionPopular = [
  p("2018/12/19-720x570.jpg", "Moda"),
  p("2018/12/tech2-720x570.jpg", "Moda"),
  p("2018/12/20-720x570.jpg", "Moda"),
  p("2018/12/7-720x570.jpg", "Moda"),
];

const videoPosts = [
  ["2019/01/6-500x600.jpg", "Política"] as const,
  ["2018/12/37-500x600.jpg", "Salud"] as const,
  ["2018/12/sports_1-1-500x600.jpg", "Deportes"] as const,
  ["2018/12/politics_2-1-500x600.jpg", "Política"] as const,
  ["2018/12/tech3-500x600.jpg", "Ciencia"] as const,
].map(([path, badge]) => ({
  ...p(path, badge),
  video: "https://www.youtube.com/watch?v=Cdajfy4voyY",
}));

const sportSlides = [
  slide("2018/12/16-760x475.jpg", "Críquet", [
    ["2018/12/sports_1-1-600x400.jpg", "Críquet"],
    ["2018/12/18-600x400.jpg", "Críquet"],
    ["2018/12/sports_3-600x400.jpg", "Críquet"],
  ]),
  slide("2018/12/sports_9-1-760x475.jpg", "Fútbol", [
    ["2018/12/sports_6-600x400.jpg", "Fútbol"],
    ["2018/12/sports_7-600x400.jpg", "Fútbol"],
    ["2018/12/sports_8-1-600x400.jpg", "Fútbol"],
  ]),
  slide("2018/12/sports_19-1-760x475.jpg", "Esquí", [
    ["2018/12/tech3-600x400.jpg", "Esquí"],
    ["2018/12/sports_18-1-600x400.jpg", "Esquí"],
    ["2018/12/sports_20-600x400.jpg", "Esquí"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-600x400.jpg", "Deportes"],
    ["2018/12/18-600x400.jpg", "Deportes"],
    ["2018/12/sports_3-600x400.jpg", "Deportes"],
  ]),
];

const businessSlides = [
  slide("2018/12/20-760x475.jpg", "Negocios", [
    ["2018/12/15-600x400.jpg", "Negocios"],
    ["2018/12/23-600x400.jpg", "Negocios"],
    ["2018/12/33-600x400.jpg", "Negocios"],
  ]),
  slide("2018/12/44-760x475.jpg", "Mercados", [
    ["2018/12/42-600x400.jpg", "Mercados"],
    ["2018/12/45-600x400.jpg", "Mercados"],
    ["2018/12/46-600x400.jpg", "Mercados"],
  ]),
];

const politicsSlides = [
  slide("2018/12/25-760x475.jpg", "Guerra política", [
    ["2018/12/politics_7-600x400.jpg", "Guerra política"],
    ["2018/12/36-600x400.jpg", "Guerra política"],
    ["2018/12/35-600x400.jpg", "Guerra política"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-600x400.jpg", "Política"],
    ["2018/12/politics_2-1-600x400.jpg", "Política"],
    ["2018/12/politics_3-1-600x400.jpg", "Política"],
  ]),
];

const worldSlides = [
  slide("2018/12/tech4-760x475.jpg", "Salud", [
    ["2018/12/10-720x570.jpg", "Salud"],
    ["2018/12/27-720x570.jpg", "Salud"],
    ["2018/12/37-720x570.jpg", "Salud"],
    ["2018/12/26-720x570.jpg", "Salud"],
  ]),
  slide("2019/09/34-760x475.jpg", "Estilo de vida", [
    ["2019/09/5-720x570.jpg", "Estilo de vida"],
    ["2019/09/life-style-720x570.jpg", "Estilo de vida"],
    ["2019/09/29-720x570.jpg", "Estilo de vida"],
    ["2019/09/28-720x570.jpg", "Estilo de vida"],
  ]),
  slide("2019/01/music_4-760x475.jpg", "Música", [
    ["2019/09/music_1-720x570.jpg", "Música"],
    ["2019/01/music_2.-720x570.jpg", "Música"],
    ["2019/01/tech1-720x570.jpg", "Música"],
    ["2018/12/music_7-720x570.jpg", "Música"],
  ]),
  slide("2018/12/politics_5-1-760x475.jpg", "Política", [
    ["2019/01/6-720x570.jpg", "Política"],
    ["2018/12/politics_2-1-720x570.jpg", "Política"],
    ["2018/12/politics_3-1-720x570.jpg", "Política"],
    ["2018/12/politics_4-1-720x570.jpg", "Política"],
  ]),
  slide("2018/12/40-760x475.jpg", "Ciencia", [
    ["2018/12/seience_2-720x570.jpg", "Ciencia"],
    ["2018/12/seience_3-720x570.jpg", "Ciencia"],
    ["2018/12/seience_4-720x570.jpg", "Ciencia"],
    ["2018/12/tech2-720x570.jpg", "Ciencia"],
  ]),
  slide("2019/08/17-760x475.jpg", "Deportes", [
    ["2018/12/sports_1-1-720x570.jpg", "Deportes"],
    ["2018/12/18-720x570.jpg", "Deportes"],
    ["2018/12/sports_3-720x570.jpg", "Deportes"],
    ["2018/12/sports_4-720x570.jpg", "Deportes"],
  ]),
  slide("2019/01/12-760x475.jpg", "Mundo", [
    ["2018/12/world_3-720x570.jpg", "Mundo"],
    ["2018/12/world_4-1-720x570.jpg", "Mundo"],
    ["2018/12/world_5-720x570.jpg", "Mundo"],
    ["2018/12/world_6-1-720x570.jpg", "Mundo"],
  ]),
];

const worldViews = [
  p("2018/12/20-600x400.jpg", "Salud"),
  p("2018/12/15-600x400.jpg", "Salud"),
  p("2019/09/3-600x400.jpg", "Salud"),
  p("2018/12/19-600x400.jpg", "Salud"),
];

const whatsNewPosts = [
  p("2018/12/20-760x475.jpg", "Salud"),
  p("2018/12/sports_4-760x475.jpg", "Críquet"),
  p("2018/12/sports_10-1-760x475.jpg", "Fútbol"),
  p("2018/12/seience_4-760x475.jpg", "Ciencia"),
  p("2018/12/health_14-760x475.jpg", "Salud"),
  p("2018/12/tech3-760x475.jpg", "Ciencia"),
];

const editorPosts = [
  p("2019/09/3-760x670.jpg", "Negocios"),
  p("2019/01/6-760x670.jpg", "Política"),
  p("2019/01/tech1-760x670.jpg", "Música"),
  p("2018/12/20-760x670.jpg", "Negocios"),
  p("2018/12/world_2-1-760x670.jpg", "Mundo"),
  p("2018/12/10-760x670.jpg", "Salud"),
];

const homeCategories = [
  { slug: "business", name: "Negocios", color: "#00b3eb", count: 11 },
  { slug: "fashion", name: "Moda", color: "#e20346", count: 5 },
  { slug: "health", name: "Salud", color: "#a007d2", count: 17 },
  { slug: "lifestyle", name: "Estilo de vida", color: "#c8003b", count: 5 },
  { slug: "music", name: "Música", color: "#fc1616", count: 9 },
  { slug: "politics", name: "Política", color: "#e45d0b", count: 11 },
  { slug: "science", name: "Ciencia", color: "#0795df", count: 5 },
  { slug: "sports", name: "Deportes", color: "#f2b500", count: 21 },
  { slug: "world", name: "Mundo", color: "#0aa821", count: 16 },
];

function AdRow({ className }: { className: string }) {
  return (
    <section className={className}>
      <div className="container">
        <img className="ref-ad-image" src="/assets/uploads/2019/09/large-ads.png" alt="Publicidad" />
      </div>
    </section>
  );
}

function OverlayGrid({
  posts,
  columns = 2,
}: {
  posts: Article[];
  columns?: 2 | 3;
}) {
  const gridColsClass =
    columns === 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <div className={`grid ${gridColsClass} gap-6`}>
      {posts.map((article, index) => (
        <article
          key={`${article.slug}-overlay-${index}`}
          className="relative overflow-hidden bg-[#141414] group"
        >
          <Link
            href={`/${article.slug}`}
            className="block relative w-full h-[215px] sm:h-[235px] overflow-hidden"
          >
            <img
              src={article.image}
              alt={article.title}
              style={{ aspectRatio: imageAspectRatio(article.image) }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
              aria-hidden="true"
            />
          </Link>

          {article.categoryName && (
            <Link
              href={`/category/${(article.category ?? article.categoryName).toLowerCase()}`}
              style={{ backgroundColor: article.categoryColor ?? "#009eed" }}
              className="absolute top-3.5 right-3.5 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[2px]"
            >
              {article.categoryName}
            </Link>
          )}

          <div className="absolute inset-x-0 bottom-0 z-10 p-5">
            <div className="flex items-center gap-3 text-[12px] text-[#e5e7eb] mb-1.5">
              <span>{article.date}</span>
              <span>{article.author}</span>
            </div>

            <h3
              style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
              className="!not-italic !font-semibold !text-[18px] sm:!text-[20px] !leading-[26px] !text-[#FFFFFF] !m-0 line-clamp-2"
            >
              <Link
                href={`/${article.slug}`}
                className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
              >
                {article.title}
              </Link>
            </h3>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomePage() {
  const [showAllLatest, setShowAllLatest] = useState(false);
  const visibleLatestPosts = showAllLatest ? whatsNewPosts : whatsNewPosts.slice(0, 4);

  return (
    <main className="home-reference-page">
      <section className="home3-top home-alter ipad-fullwidth vc_custom_1568869397077">
        <div className="container">
          <HeroGrid slides={heroSlides} mini={heroMini} />
        </div>
      </section>

      <section className="w-full py-10">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-8 min-w-0">
              <SectionCarousel slides={trendingSlides} title="Tendencias" />
            </div>
            <div className="lg:col-span-4 min-w-0">
              <SocialLinks />
              <SmallAd />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter mfullcol responsive-col sm-mt0 vc_custom_1568976441812 fashion-section">
        <div className="container">
          <div className="row">
            <div className="ipadc-pb60 vc_col-sm-8 vc_custom_1568198152123">
              <SectionCarousel slides={fashionSlides} title="Moda y estilo de vida" variant="fashion" />
            </div>
            <div className="vc_col-sm-4 vc_custom_1568974645837 fashion-sidebar">
              <PopularWidget posts={fashionPopular} title="Lo popular" />
            </div>
          </div>
        </div>
      </section>

      <AdRow className="home-alter vc_custom_1568869510625 ad-section ad-section-top" />

      <VideoSection posts={videoPosts} />

      <section className="home-alter ipad-fullwidth vc_custom_1568877659233 categories-section">
        <div className="container">
          <div className="row category-split-row">
            <div className="ipadc-mb25 vc_col-sm-4 category-split-col">
              <SectionCarousel slides={sportSlides} title="Deportes" variant="category" />
            </div>
            <div className="ipadc-mb25 vc_col-sm-4 category-split-col">
              <SectionCarousel slides={businessSlides} title="Negocios" variant="category" />
            </div>
            <div className="vc_col-sm-4 category-split-col">
              <SectionCarousel slides={politicsSlides} title="Política" variant="category" />
            </div>
          </div>
        </div>
      </section>

      <AdRow className="home-alter vc_custom_1568976979210 ad-section ad-section-bottom" />

      <section className="home-alter ipad-fullwidth vc_custom_1568977057153 world-section">
        <div className="container">
          <div className="row">
            <div className="ipadc-mb25 vc_col-sm-8 vc_custom_1568198152123">
              <SectionCarousel slides={worldSlides} title="Noticias del mundo" />
            </div>
            <div className="vc_col-sm-4 vc_custom_1568974645837 world-sidebar">
              <MostViewsWidget posts={worldViews} title="Más vistas" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter ipad-fullwidth vc_custom_1577784244939 latest-section">
        <div className="container">
          <div className="row">
            <div className="vc_col-sm-8 vc_custom_1568626324338">
              <div className="mb-5">
                <div className="relative inline-block pb-2">
                  <h2
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
                  >
                    Lo último
                  </h2>
                  <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
                </div>
              </div>

              <OverlayGrid posts={visibleLatestPosts} columns={2} />

              {!showAllLatest && whatsNewPosts.length > 4 && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllLatest(true)}
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="inline-block bg-[#009eed] hover:bg-[#0086c9] !text-[#FFFFFF] text-[12px] font-bold uppercase tracking-wider px-6 py-3 rounded-[2px] border-0 transition-colors cursor-pointer"
                  >
                    Cargar más
                  </button>
                </div>
              )}
            </div>
            <div className="vc_col-sm-4 vc_custom_1568724713709 latest-sidebar">
              <CategoriesWidget items={homeCategories} title="Categorías" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-alter vc_custom_1568977285785 editor-section">
        <div className="container">
          <div className="mb-5">
            <div className="relative inline-block pb-2">
              <h2
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
              >
                Selección del editor
              </h2>
              <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
            </div>
          </div>
          <OverlayGrid posts={editorPosts} columns={3} />
        </div>
      </section>
    </main>
  );
}