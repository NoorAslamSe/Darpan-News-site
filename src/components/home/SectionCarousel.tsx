"use client";

import Link from "next/link";
import { useState } from "react";
import { imageAspectRatio, type Article } from "@/data/articles";

export type SplitSlide = {
  lead: Article;
  items: Article[];
};

type CarouselVariant = "news" | "fashion" | "category" | "trending";

function MobileCarouselPost({
  article,
  badgeText,
  badgeColor,
  imageClassName = "w-full h-[195px]",
}: {
  article: Article;
  badgeText?: string;
  badgeColor?: string;
  imageClassName?: string;
}) {
  const categorySlug = (article.category ?? badgeText ?? "").toLowerCase();

  return (
    <article className="flex flex-col w-full min-w-0 group">
      <div className={`relative ${imageClassName} overflow-hidden bg-[#181818]`}>
        <Link href={`/${article.slug}`} className="block w-full h-full">
          <img
            src={article.image}
            alt={article.title}
            style={{ aspectRatio: imageAspectRatio(article.image) }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {badgeText && (
          <Link
            href={`/category/${categorySlug}`}
            style={{ backgroundColor: badgeColor ?? "#009eed" }}
            className="absolute top-3 right-3 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
          >
            {badgeText}
          </Link>
        )}
      </div>

      <h3
        style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
        className="!not-italic !font-semibold !text-[18px] !leading-[25px] !text-[#FFFFFF] !mt-3 !mb-0"
      >
        <Link
          href={`/${article.slug}`}
          className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <div className="mt-1.5 flex items-center gap-4 text-[12px] text-[#a3a3a3]">
        <span>{article.date}</span>
        <span>{article.author}</span>
      </div>
    </article>
  );
}

export function SectionCarousel({
  slides,
  title,
  variant = "news",
}: {
  slides: SplitSlide[];
  title: string;
  variant?: CarouselVariant;
}) {
  const [active, setActive] = useState(0);

  if (!slides.length) {
    return null;
  }

  const move = (delta: number) => {
    setActive((current) => (current + delta + slides.length) % slides.length);
  };

  const currentSlide = slides[active] ?? slides[0];
  const leadBadgeText = currentSlide.lead.categoryName ?? currentSlide.lead.category;
  const leadBadgeColor =
    currentSlide.lead.categoryColor ?? (variant === "fashion" ? "#e20346" : "#009eed");

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between mb-5">
        <div className="relative inline-block pb-2">
          <h2
            style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
            className="!not-italic !font-bold !text-[18px] !leading-[21.6px] !text-[#FFFFFF] uppercase tracking-[0.04em] !m-0"
          >
            {title}
          </h2>
          <span className="block w-8 h-[3px] bg-[#009eed] mt-1.5" />
        </div>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label={`Controles de ${title}`}
        >
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Anterior"
            className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Siguiente"
            className="w-6 h-6 flex items-center justify-center rounded-xs bg-white text-[#111111] text-[13px] font-bold leading-none hover:bg-[#009eed] hover:text-white transition-colors cursor-pointer select-none"
          >
            ›
          </button>
        </div>
      </div>

      {/* MOBILE VIEW (< md): Every carousel post in 1 row -> Image, Title, Date and admin */}
      <div className="flex flex-col gap-6 md:hidden w-full">
        <MobileCarouselPost
          article={currentSlide.lead}
          badgeText={leadBadgeText}
          badgeColor={leadBadgeColor}
          imageClassName="w-full h-[205px]"
        />
        {currentSlide.items.map((article, itemIndex) => {
          const itemBadgeText = article.categoryName ?? article.category;
          const itemBadgeColor = article.categoryColor ?? "#009eed";
          return (
            <MobileCarouselPost
              key={`${article.slug}-mobile-${active}-${itemIndex}`}
              article={article}
              badgeText={variant === "trending" ? itemBadgeText : undefined}
              badgeColor={itemBadgeColor}
              imageClassName="w-full h-[195px]"
            />
          );
        })}
      </div>

      {/* DESKTOP & TABLET VIEW (md+): Untouched layouts */}
      <div className="hidden md:block w-full">
        {variant === "category" && (
          <div className="flex flex-col gap-5">
            <article className="relative overflow-hidden bg-[#141414] group">
              <Link
                href={`/${currentSlide.lead.slug}`}
                className="block relative w-full h-[225px] overflow-hidden"
              >
                <img
                  src={currentSlide.lead.image}
                  alt={currentSlide.lead.title}
                  style={{ aspectRatio: imageAspectRatio(currentSlide.lead.image) }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                  aria-hidden="true"
                />
              </Link>

              {leadBadgeText && (
                <Link
                  href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                  style={{ backgroundColor: leadBadgeColor }}
                  className="absolute top-3 right-3 z-10 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                >
                  {leadBadgeText}
                </Link>
              )}

              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <div className="flex items-center gap-3 text-[11px] text-[#d1d5db] mb-1.5">
                  <span>{currentSlide.lead.date}</span>
                  <span>{currentSlide.lead.author}</span>
                </div>

                <h3
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="!not-italic !font-semibold !text-[19px] !leading-[25px] !text-[#FFFFFF] !m-0 line-clamp-2"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>
              </div>
            </article>

            <div className="flex flex-col gap-4">
              {currentSlide.items.slice(0, 3).map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="w-[100px] h-[70px] shrink-0 overflow-hidden bg-[#181818] block"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <h4
                      style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                      className="!not-italic !font-semibold !text-[14px] !leading-[20px] !text-[#FFFFFF] !m-0 line-clamp-2"
                    >
                      <Link
                        href={`/${article.slug}`}
                        className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h4>

                    <div className="mt-1 flex items-center gap-3 text-[11px] text-[#a3a3a3]">
                      <span>{article.date}</span>
                      <span>{article.author}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {variant === "trending" && (
          <div className="grid grid-cols-12 gap-6 items-start w-full">
            <article className="col-span-6 flex flex-col min-w-0 group">
              <div className="relative w-full h-[225px] overflow-hidden bg-[#181818]">
                <Link href={`/${currentSlide.lead.slug}`} className="block w-full h-full">
                  <img
                    src={currentSlide.lead.image}
                    alt={currentSlide.lead.title}
                    style={{ aspectRatio: imageAspectRatio(currentSlide.lead.image) }}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:grayscale group-hover:scale-105"
                  />
                </Link>
                {leadBadgeText && (
                  <Link
                    href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                    style={{ backgroundColor: leadBadgeColor }}
                    className="absolute top-3 right-3 z-10 !text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                  >
                    {leadBadgeText}
                  </Link>
                )}
              </div>

              <div className="mt-3.5 flex items-center gap-4 text-[11.5px] text-[#a3a3a3]">
                <span>{currentSlide.lead.date}</span>
                <span>{currentSlide.lead.author}</span>
              </div>

              <h3
                style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                className="!not-italic !font-semibold !text-[22px] !leading-[31px] !text-[#FFFFFF] !mt-1.5 !mb-0 line-clamp-2"
              >
                <Link
                  href={`/${currentSlide.lead.slug}`}
                  className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                >
                  {currentSlide.lead.title}
                </Link>
              </h3>

              {currentSlide.lead.excerpt && (
                <p
                  style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
                  className="!not-italic !font-normal !text-[14px] !leading-[23px] !text-[#d1d5db] !mt-2.5 !mb-0 line-clamp-3"
                >
                  {currentSlide.lead.excerpt}
                </p>
              )}
            </article>

            <div className="col-span-6 grid grid-cols-2 gap-x-4 gap-y-5 min-w-0">
              {currentSlide.items.slice(0, 4).map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="flex flex-col min-w-0 group/card"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="block w-full h-[118px] overflow-hidden bg-[#181818]"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-all duration-300 group-hover/card:grayscale group-hover/card:scale-105"
                    />
                  </Link>

                  <h4
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="!not-italic !font-semibold !text-[15px] !leading-[21px] !text-[#FFFFFF] !mt-2.5 !mb-0 line-clamp-2"
                  >
                    <Link
                      href={`/${article.slug}`}
                      className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h4>
                </article>
              ))}
            </div>
          </div>
        )}

        {variant === "news" && (
          <div className="grid grid-cols-12 gap-5 items-stretch">
            <article className="col-span-6 flex flex-col justify-between group">
              <div>
                <div className="relative w-full h-[185px] overflow-hidden bg-[#181818]">
                  <Link href={`/${currentSlide.lead.slug}`} className="block w-full h-full">
                    <img
                      src={currentSlide.lead.image}
                      alt={currentSlide.lead.title}
                      style={{ aspectRatio: imageAspectRatio(currentSlide.lead.image) }}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  {leadBadgeText && (
                    <Link
                      href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                      style={{ backgroundColor: leadBadgeColor }}
                      className="absolute top-3 right-3 z-10 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                    >
                      {leadBadgeText}
                    </Link>
                  )}
                </div>

                <div className="mt-2.5 flex items-center gap-4 text-[11px] text-[#a3a3a3]">
                  <span>{currentSlide.lead.date}</span>
                  <span>{currentSlide.lead.author}</span>
                </div>

                <h3
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="!not-italic !font-semibold !text-[19px] !leading-[26px] !text-[#FFFFFF] !mt-1.5 !mb-0 line-clamp-2"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>

                {currentSlide.lead.excerpt && (
                  <p
                    style={{ fontFamily: 'Roboto, "Roboto Local", Arial, sans-serif' }}
                    className="!not-italic !font-normal !text-[14px] !leading-[21px] !text-[#cccccc] !mt-1.5 !mb-0 line-clamp-2"
                  >
                    {currentSlide.lead.excerpt}
                  </p>
                )}
              </div>

              <div className="mt-3">
                <Link
                  href={`/${currentSlide.lead.slug}`}
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="inline-block bg-[#009eed] hover:bg-[#0086c9] !text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors"
                >
                  Leer más
                </Link>
              </div>
            </article>

            <div className="col-span-6 grid grid-cols-2 gap-x-4 gap-y-4">
              {currentSlide.items.slice(0, 4).map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="flex flex-col group"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="block w-full h-[108px] overflow-hidden bg-[#181818]"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="mt-2 flex items-center gap-3 text-[11px] text-[#a3a3a3]">
                    <span>{article.date}</span>
                    <span>{article.author}</span>
                  </div>

                  <h4
                    style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                    className="!not-italic !font-semibold !text-[14px] !leading-[20px] !text-[#FFFFFF] !mt-1 !mb-0 line-clamp-2"
                  >
                    <Link
                      href={`/${article.slug}`}
                      className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h4>
                </article>
              ))}
            </div>
          </div>
        )}

        {variant === "fashion" && (
          <div className="grid grid-cols-12 gap-5 items-start">
            <article className="col-span-6 relative overflow-hidden bg-[#141414] group">
              <Link
                href={`/${currentSlide.lead.slug}`}
                className="block relative w-full h-[385px] overflow-hidden"
              >
                <img
                  src={currentSlide.lead.image}
                  alt={currentSlide.lead.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
                  aria-hidden="true"
                />
              </Link>

              {leadBadgeText && (
                <Link
                  href={`/category/${(currentSlide.lead.category ?? leadBadgeText).toLowerCase()}`}
                  style={{ backgroundColor: leadBadgeColor }}
                  className="absolute top-3.5 right-3.5 z-10 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xs"
                >
                  {leadBadgeText}
                </Link>
              )}

              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <div className="flex items-center gap-3 text-[12px] text-[#d1d5db] mb-1.5">
                  <span>{currentSlide.lead.date}</span>
                  <span>{currentSlide.lead.author}</span>
                </div>

                <h3
                  style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                  className="!not-italic !font-semibold !text-[20px] !leading-[28px] !text-[#FFFFFF] !m-0"
                >
                  <Link
                    href={`/${currentSlide.lead.slug}`}
                    className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                  >
                    {currentSlide.lead.title}
                  </Link>
                </h3>
              </div>
            </article>

            <div className="col-span-6 flex flex-col gap-4">
              {currentSlide.items.map((article, itemIndex) => (
                <article
                  key={`${article.slug}-${active}-${itemIndex}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <Link
                    href={`/${article.slug}`}
                    className="w-[116px] h-[82px] shrink-0 overflow-hidden bg-[#181818] block"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <h4
                      style={{ fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif' }}
                      className="!not-italic !font-semibold !text-[15px] !leading-[22px] !text-[#FFFFFF] !m-0 line-clamp-2"
                    >
                      <Link
                        href={`/${article.slug}`}
                        className="!text-[#FFFFFF] hover:!text-[#009eed] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h4>

                    <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#a3a3a3]">
                      <span>{article.date}</span>
                      <span>{article.author}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}