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
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === "ArrowLeft") {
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
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + delta + items.length) % items.length,
    );
  };

  const handleFilterChange = (option: Filter) => {
    setFilter(option);
    setVisibleCount(PAGE_SIZE);
    setLightboxIndex(null);
  };

  const handleQuoteFromLightbox = () => {
    setLightboxIndex(null);
    window.setTimeout(() => smoothScrollTo("#orcamento"), 80);
  };

  return (
    <section id="galeria" className="container section stack" style={{ gap: 28 }}>
      <div className="gallery-head" data-anime="fade-down">
        <div className="stack" style={{ gap: 6 }}>
          <div className="eyebrow">Trabalhos da Larissa · {GALLERY.length} tatuagens</div>
          <h2 className="h2">A galeria</h2>
        </div>
        <a
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline"
        >
          Ver mais no Instagram →
        </a>
      </div>

      <div className="gallery-toolbar" data-anime="fade-up">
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

      <div className="grid gallery-grid" key={filter}>
        {visibleItems.map((item, idx) => (
          <figure
            key={item.src}
            className="tile tile--appear"
            style={{ animationDelay: `${(idx % PAGE_SIZE) * 35}ms` }}
          >
            <button
              type="button"
              className="tile__trigger"
              aria-label={`Ampliar foto: ${item.title}`}
              onClick={() => setLightboxIndex(idx)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={320}
                height={400}
                loading="lazy"
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
              />
              <span className="tile__overlay" aria-hidden="true">
                <span className="tile__zoom-pill">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                  Ampliar
                </span>
              </span>
            </button>
            <figcaption className="tile__caption">
              <strong title={item.title}>{item.title}</strong>
              <span>{item.category}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="gallery-actions">
        {remaining > 0 ? (
          <>
            <button
              type="button"
              className="btn btn--ribbon"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Ver mais trabalhos (+{Math.min(PAGE_SIZE, remaining)}){" "}
              <span className="btn__arrow" aria-hidden="true">↓</span>
            </button>
            {remaining > PAGE_SIZE && (
              <button
                type="button"
                className="chip"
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
              className="chip"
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
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Fechar visualização"
              onClick={() => setLightboxIndex(null)}
            >
              ×
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  aria-label="Foto anterior"
                  onClick={() => stepLightbox(-1)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  aria-label="Próxima foto"
                  onClick={() => stepLightbox(1)}
                >
                  ›
                </button>
              </>
            )}

            <div
              className="lightbox__stage"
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
                width={900}
                height={1125}
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__bar">
              <div>
                <strong>{activeItem.title}</strong>
                <span>
                  {activeItem.category} · {lightboxIndex + 1} / {items.length}
                </span>
              </div>
              <button
                type="button"
                className="btn btn--ribbon lightbox__cta"
                onClick={handleQuoteFromLightbox}
              >
                Quero uma parecida <span className="btn__arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
