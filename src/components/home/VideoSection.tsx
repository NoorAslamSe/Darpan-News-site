"use client";

import { useState } from "react";
import { imageAspectRatio, type Article } from "@/data/articles";

export function VideoSection({
  posts,
  title = "Últimos videos",
}: {
  posts: Article[];
  title?: string;
}) {
  const [activeVideo, setActiveVideo] = useState<Article | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  if (!posts.length) return null;

  const visibleCount = Math.min(4, posts.length);
  const totalSlides = Math.max(1, posts.length - visibleCount + 1);
  const safeSlide = Math.min(activeSlide, totalSlides - 1);

  const move = (delta: number) => {
    setActiveSlide((current) => {
      const clamped = Math.min(current, totalSlides - 1);
      return (clamped + delta + totalSlides) % totalSlides;
    });
  };

  const embedUrl = (url?: string) => {
    if (!url) return "";
    const watchMatch = url.match(/[?&]v=([\w-]+)/);
    if (watchMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1`;
    }
    const shortMatch = url.match(/youtu\.be\/([\w-]+)/);
    if (shortMatch) {
      return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1`;
    }
    const embedMatch = url.match(/youtube\.com\/embed\/([\w-]+)/);
    if (embedMatch) {
      return `https://www.youtube.com/embed/${embedMatch[1]}?autoplay=1`;
    }
    return url;
  };

  const itemWidthPercent = 100 / visibleCount;

  return (
    <section
      style={{
        backgroundImage: 'url("/assets/uploads/2019/09/video-bg-1.jpg")',
      }}
      className="relative w-full bg-[#07151c] bg-center bg-cover bg-no-repeat py-12 text-white overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        {/* Heading + Square Carousel Arrow Buttons */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative inline-block pb-2">
            <h2
              style={{
                fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
              }}
              className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
            >
              {title}
            </h2>
            <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
          </div>

          {totalSlides > 1 && (
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Controles de videos"
            >
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Video anterior"
                className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Video siguiente"
                className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
              >
                ›
              </button>
            </div>
          )}
        </div>

        {/* Images-Only Default, Black & White + Meta/Title on Hover */}
        <div className="overflow-hidden" aria-live="polite">
          <div
            className="flex transition-transform duration-500 ease-in-out -mx-2.5"
            style={{
              transform: `translateX(-${safeSlide * itemWidthPercent}%)`,
            }}
          >
            {posts.map((article, index) => (
              <div
                key={`${article.slug}-video-${index}`}
                style={{
                  flex: `0 0 ${itemWidthPercent}%`,
                  maxWidth: `${itemWidthPercent}%`,
                }}
                className="px-2.5 shrink-0 min-w-0"
              >
                <button
                  type="button"
                  aria-label={`Reproducir ${article.title}`}
                  onClick={() => setActiveVideo(article)}
                  className="group relative block w-full h-[220px] sm:h-[250px] overflow-hidden bg-[#141414] p-0 border-0 text-left cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    style={{ aspectRatio: imageAspectRatio(article.image) }}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:grayscale group-hover:scale-105"
                  />

                  {/* Dark Overlay + Date, Author & Title Shown Only on Hover */}
                  <div
                    className="pointer-events-none absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/85 via-black/45 to-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="flex items-center gap-3 text-[12px] text-[#e5e7eb] mb-1.5">
                      <span>{article.date}</span>
                      <span>{article.author}</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                      }}
                      className="!not-italic !font-semibold !text-[16px] !leading-[22px] !text-[#FFFFFF] !m-0 line-clamp-2"
                    >
                      {article.title}
                    </h3>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[900px] bg-[#111111] border border-[#2e2e2e] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#262626]">
              <h3
                style={{
                  fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
                }}
                className="!not-italic !font-semibold !text-[16px] !leading-[22px] !text-[#FFFFFF] !m-0 line-clamp-1 pr-4"
              >
                {activeVideo.title}
              </h3>
              <button
                type="button"
                aria-label="Cerrar video"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 flex items-center justify-center text-white hover:text-[#009eed] text-[24px] leading-none cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="w-full aspect-video bg-black">
              <iframe
                src={embedUrl(activeVideo.video)}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0 block"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}