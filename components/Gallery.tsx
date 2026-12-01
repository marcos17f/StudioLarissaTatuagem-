"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  GALLERY,
  GALLERY_CATEGORIES,
  SITE,
  type GalleryCategory,
} from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";

type Filter = "Todas" | GalleryCategory;

const FILTERS: readonly Filter[] = ["Todas", ...GALLERY_CATEGORIES];
const PAGE_SIZE = 12;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("Todas");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const counts = useMemo(() => {
    const map: Record<Filter, number> = {
      Todas: GALLERY.length,
      "Fechamentos & Costas": 0,
      "Braços & Ombros": 0,
      "Pernas & Quadril": 0,
      Coberturas: 0,
      "Delicadas & Frases": 0,
    };
    for (const item of GALLERY) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const items = useMemo(
    () =>
      filter === "Todas"
        ? GALLERY
        : GALLERY.filter((item) => item.category === filter),
    [filter],
  );

  const visibleItems = useMemo(
    () => items.slice(0, visibleCount),
    [items, visibleCount],
  );

  const remaining = items.length - visibleItems.length;
  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (event.key === "ArrowRight") {
        setZoomed(false);
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === "ArrowLeft") {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, items.length]);

  const stepLightbox = (delta: number) => {
    setZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + delta + items.length) % items.length,
    );
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomed(false);
  };

  const handleFilterChange = (option: Filter) => {
    setFilter(option);
    setVisibleCount(PAGE_SIZE);
    setLightboxIndex(null);
    setZoomed(false);
  };

  const handleQuoteFromLightbox = () => {
    closeLightbox();
    window.setTimeout(() => smoothScrollTo("#orcamento"), 80);
  };

  return (
    <section id="galeria" className="ed-band">
      <div className="ed-band__head" data-anime="fade-down">
        <div className="ed-kicker">
          <span>Trabalhos selecionados</span>
          <span className="ed-star" aria-hidden="true">✦</span>
          <span className="ed-kicker__count">{GALLERY.length} obras</span>
        </div>
        <a
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ed-link"
        >
          Ver todos no Instagram <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="ed-gallery-toolbar" data-anime="fade-up">
        <div className="chips gallery-filters" role="group" aria-label="Filtrar trabalhos">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              className="chip chip--count"
              aria-pressed={option === filter}
              onClick={() => handleFilterChange(option)}
            >
              <span>{option}</span>
              <span className="chip__badge">{counts[option]}</span>
            </button>
          ))}
        </div>
        <p className="gallery-counter">
          Mostrando <strong>{visibleItems.length}</strong> de <strong>{items.length}</strong>
        </p>
      </div>

      <div className="ed-grid" key={filter}>
        {visibleItems.map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          return (
            <figure
              key={item.src}
              className="ed-card tile--appear"
              style={{ animationDelay: `${(idx % PAGE_SIZE) * 35}ms` }}
            >
              <div className="ed-card__top">
                <span className="ed-card__num">{num}</span>
                <div className="ed-card__titles">
                  <strong title={item.title}>{item.title}</strong>
                  <span>{item.category}</span>
                </div>
              </div>

              <button
                type="button"
                className="tile__trigger"
                data-parallax-img="14"
                aria-label={`Ampliar foto ${num}: ${item.title}`}
                onClick={() => setLightboxIndex(idx)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={340}
                  height={425}
                  loading="lazy"
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                />
                <span className="tile__overlay" aria-hidden="true">
                  <span className="tile__zoom-pill">Ampliar ✦</span>
                </span>
              </button>

              <div className="ed-card__tags">
                <span className="ed-tag">{item.category}</span>
                <span className="ed-tag">Traço fino</span>
              </div>
            </figure>
          );
        })}
      </div>

      <div className="ed-gallery-actions">
        {remaining > 0 ? (
          <>
            <button
              type="button"
              className="pill-btn"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              <span>Ver mais trabalhos (+{Math.min(PAGE_SIZE, remaining)})</span>
              <span className="pill-btn__star" aria-hidden="true">✦</span>
            </button>
            {remaining > PAGE_SIZE && (
              <button
                type="button"
                className="ed-ghost-btn"
                onClick={() => setVisibleCount(items.length)}
              >
                Ver todas ({items.length})
              </button>
            )}
          </>
        ) : (
          items.length > PAGE_SIZE && (
            <button
              type="button"
              className="ed-ghost-btn"
              onClick={() => {
                setVisibleCount(PAGE_SIZE);
                smoothScrollTo("#galeria");
              }}
            >
              Recolher galeria ↑
            </button>
          )
        )}
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualizando ${activeItem.title}`}
          onClick={closeLightbox}
        >
          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              aria-label="Foto anterior"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(-1);
              }}
            >
              ‹
            </button>
          )}

          <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox__head">
              <div className="lightbox__author">
                <Image
                  src="/images/larissa-artista.jpg"
                  alt=""
                  width={36}
                  height={36}
                  className="lightbox__avatar"
                />
                <div>
                  <strong>{SITE.instagramHandle}</strong>
                  <span>{SITE.location}</span>
                </div>
              </div>
              <div className="lightbox__head-right">
                <span className="lightbox__counter">
                  {lightboxIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  className="lightbox__close"
                  aria-label="Fechar visualização"
                  onClick={closeLightbox}
                >
                  ×
                </button>
              </div>
            </div>

            <div
              className={`lightbox__stage ${zoomed ? "is-zoomed" : ""}`}
              onClick={() => setZoomed((prev) => !prev)}
              onTouchStart={(event) => {
                touchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const startX = touchStartX.current;
                const endX = event.changedTouches[0]?.clientX ?? null;
                touchStartX.current = null;
                if (startX === null || endX === null || items.length <= 1) return;
                const diff = startX - endX;
                if (Math.abs(diff) > 40) stepLightbox(diff > 0 ? 1 : -1);
              }}
            >
              <Image
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.alt}
                width={1080}
                height={1440}
                unoptimized
                className="lightbox__img"
              />
              <span className="lightbox__zoom-hint" aria-hidden="true">
                {zoomed ? "Toque para reduzir" : "Toque para ampliar"}
              </span>
            </div>

            <div className="lightbox__bar">
              <div>
                <strong>{activeItem.title}</strong>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                className="pill-btn pill-btn--solid lightbox__cta"
                onClick={handleQuoteFromLightbox}
              >
                <span>Quero uma parecida</span>
                <span className="pill-btn__star" aria-hidden="true">✦</span>
              </button>
            </div>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              aria-label="Próxima foto"
              onClick={(event) => {
                event.stopPropagation();
                stepLightbox(1);
              }}
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}
