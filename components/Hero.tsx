"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BotanicalOrnament } from "./BotanicalOrnament";

const HERO_SLIDES = [
  {
    src: "/images/borboleta-costas.jpg",
    alt: "Fechamento de costas com borboleta e flores em traço fino",
    caption: "Fechamento · Borboleta & flores",
  },
  {
    src: "/images/gueixa-costas.jpg",
    alt: "Gueixa com máscara kitsune e flores nas costas",
    caption: "Fechamento · Gueixa & flores",
  },
  {
    src: "/images/leao-braco.jpg",
    alt: "Tatuagem de leoa e filhote com flores no braço",
    caption: "Mini realismo · Leoa & flores",
  },
  {
    src: "/images/girassol-ombro.jpg",
    alt: "Girassol e lírios em traço fino no ombro e braço",
    caption: "Traço fino · Girassol & lírios",
  },
] as const;

function AnimatedStat({
  target,
  prefix = "",
  suffix = "",
  duration = 1200,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(target);
  const started = useRef(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !ref.current) return;

    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.max(1, Math.round(target * eased)));
          if (p < 1) requestAnimationFrame(tick);
        };
        setValue(0);
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return (
    <strong ref={ref}>
      {prefix}
      {value}
      {suffix}
    </strong>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const go = (delta: number) => {
    setIndex((prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 40) {
      go(diff > 0 ? 1 : -1);
    }
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width - 0.5;
    const ry = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: rx * 10, y: ry * -10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="topo" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <BotanicalOrnament
        variant="branch"
        position="left"
        parallaxAxis="y"
        parallaxSpeed={0.22}
        className="botanical--hero"
      />

      <div className="container hero">
        <div className="hero__text">
          <h1 className="hero__title hero-enter" style={{ animationDelay: "60ms" }}>
            Traço fino para contar a sua <em>história</em>
          </h1>
          <p className="hero__tags hero-enter" style={{ animationDelay: "160ms" }}>
            Traço fino · Mini realismo · Fechamentos de costas
          </p>
          <p className="hero__lead hero-enter" style={{ animationDelay: "240ms" }}>
            Atendimento exclusivo feminino. Peça seu orçamento já com região,
            tamanho e referência e garanta o horário com sinal.
          </p>
          <div className="hero-enter" style={{ animationDelay: "320ms" }}>
            <a href="#orcamento" className="btn btn--ribbon">
              Pedir orçamento <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <div className="stats hero-enter" style={{ animationDelay: "420ms" }}>
            <div>
              <AnimatedStat target={16} prefix="+" suffix=" mil" />
              <span>seguidores</span>
            </div>
            <div>
              <AnimatedStat target={5} duration={900} />
              <span>prêmios</span>
            </div>
            <div>
              <AnimatedStat target={100} suffix="%" duration={1100} />
              <span>atendimento feminino</span>
            </div>
          </div>
        </div>

        <div className="hero__photo hero-enter" style={{ animationDelay: "200ms" }}>
          <div
            className="frame"
            aria-roledescription="carrossel"
            aria-label="Destaques do portfólio"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              resetTilt();
            }}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.y.toFixed(2)}deg) rotateY(${tilt.x.toFixed(2)}deg)`,
            }}
          >
            <div className="frame__viewport">
              {HERO_SLIDES.map((slide, i) => {
                const isActive = i === index;
                return (
                  <div
                    key={slide.src}
                    className={`frame__slide ${isActive ? "is-active" : ""}`}
                    aria-hidden={!isActive}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={440}
                      height={550}
                      priority={i === 0}
                    />
                  </div>
                );
              })}

              <div className="frame__gradient" aria-hidden="true" />

              <div className="frame__caption" aria-live="polite">
                {HERO_SLIDES[index].caption}
              </div>

              <button
                type="button"
                className="frame__arrow frame__arrow--prev"
                aria-label="Foto anterior"
                onClick={() => go(-1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="frame__arrow frame__arrow--next"
                aria-label="Próxima foto"
                onClick={() => go(1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <div className="frame__dots" role="tablist" aria-label="Selecionar destaque">
                {HERO_SLIDES.map((slide, i) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Destaque ${i + 1}: ${slide.caption}`}
                    className={`frame__dot ${i === index ? "is-active" : ""}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
