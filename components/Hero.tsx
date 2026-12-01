"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";
import { BotanicalOrnament } from "./BotanicalOrnament";

const FLOATING_WORKS = [
  {
    src: "/images/borboleta-costas.jpg",
    label: "Fechamento",
    slot: "tl",
    depth: 18,
  },
  {
    src: "/images/peonias-ombro.jpg",
    label: "Botânica",
    slot: "tr",
    depth: -22,
  },
  {
    src: "/images/gueixa-costas.jpg",
    label: "Traço fino",
    slot: "ml",
    depth: 26,
  },
  {
    src: "/images/leao-braco.jpg",
    label: "Mini realismo",
    slot: "mr",
    depth: -16,
  },
] as const;

const FLOATING_SPARKS = [
  { left: "10%", top: "24%", delay: "0s", duration: "7.5s", size: 10 },
  { left: "24%", top: "62%", delay: "1.4s", duration: "9s", size: 8 },
  { left: "34%", top: "18%", delay: "2.2s", duration: "8.2s", size: 12 },
  { left: "66%", top: "16%", delay: "0.8s", duration: "8.8s", size: 11 },
  { left: "78%", top: "54%", delay: "2.8s", duration: "7.8s", size: 9 },
  { left: "88%", top: "26%", delay: "1.1s", duration: "9.4s", size: 10 },
  { left: "18%", top: "42%", delay: "3.1s", duration: "10s", size: 7 },
  { left: "82%", top: "70%", delay: "0.4s", duration: "8.5s", size: 8 },
] as const;

const MARQUEE_ITEMS = [
  "Traço fino",
  "Mini realismo",
  "Fechamentos de costas",
  "Coberturas delicadas",
  "100% atendimento feminino",
  "Águas Claras · Brasília",
] as const;

function AnimatedStat({
  target,
  prefix = "",
  suffix = "",
  duration = 1100,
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
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const resetPointer = () => setPointer({ x: 0, y: 0 });

  return (
    <section
      id="topo"
      className="mag-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPointer}
    >
      <div className="mag-hero__bg" aria-hidden="true" />
      <div
        className="mag-hero__aura"
        aria-hidden="true"
        style={{
          transform: `translate3d(${(pointer.x * 36).toFixed(1)}px, ${(pointer.y * 28).toFixed(1)}px, 0)`,
        }}
      />

      {/* Partículas / estrelinhas flutuantes no fundo */}
      <div className="hero-sparks" aria-hidden="true">
        {FLOATING_SPARKS.map((spark, i) => (
          <span
            key={i}
            className="hero-spark"
            style={{
              left: spark.left,
              top: spark.top,
              fontSize: spark.size,
              animationDelay: spark.delay,
              animationDuration: spark.duration,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <BotanicalOrnament
        variant="branch"
        position="left"
        parallaxAxis="y"
        parallaxSpeed={0.22}
        className="botanical--hero-left"
      />
      <BotanicalOrnament
        variant="spray"
        position="right"
        parallaxAxis="y"
        parallaxSpeed={-0.2}
        className="botanical--hero-right"
      />

      <div className="container mag-hero__inner">
        <h1 className="sr-only">
          Larissa Tattoo — Portfólio de traço fino, mini realismo e fechamentos em Águas Claras, Brasília
        </h1>

        <div className="mag-hero__meta hero-enter" style={{ animationDelay: "40ms" }}>
          <span>Traço fino &amp; mini realismo</span>
          <span>Atendimento exclusivo feminino</span>
        </div>

        <div className="mag-hero__stage">
          {/* Mini quadros flutuantes de tatuagens reais com parallax no mouse */}
          <div className="hero-floats" aria-hidden="true">
            {FLOATING_WORKS.map((work) => (
              <div
                key={work.src}
                className={`hero-float hero-float--${work.slot}`}
                style={{
                  transform: `translate3d(${(pointer.x * work.depth).toFixed(1)}px, ${(pointer.y * work.depth).toFixed(1)}px, 0)`,
                }}
              >
                <a
                  href="#galeria"
                  tabIndex={-1}
                  className="hero-float__card"
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollTo("#galeria");
                  }}
                >
                  <div className="hero-float__img-wrap">
                    <Image
                      src={work.src}
                      alt=""
                      width={130}
                      height={165}
                    />
                  </div>
                  <span className="hero-float__tag">{work.label}</span>
                </a>
              </div>
            ))}
          </div>

          <div
            className="mag-hero__portrait hero-enter"
            style={{ animationDelay: "100ms" }}
          >
            <div
              className="mag-hero__vignette"
              style={{
                transform: `translate3d(${(pointer.x * -10).toFixed(1)}px, ${(pointer.y * -8).toFixed(1)}px, 0)`,
              }}
            >
              <Image
                src="/images/larissa-artista.jpg"
                alt="Larissa, tatuadora especialista em traço fino e mini realismo"
                width={640}
                height={660}
                priority
                className="mag-hero__img"
              />
            </div>
          </div>

          <div className="mag-hero__left hero-enter" style={{ animationDelay: "200ms" }}>
            <p className="mag-hero__manifesto">
              Traços finos que contam a sua história na pele.
            </p>
            <a href="#orcamento" className="pill-btn">
              <span>Agenda aberta</span>
              <span className="pill-btn__star" aria-hidden="true">✦</span>
            </a>
            <div className="mag-hero__signature" aria-hidden="true">
              Larissa Tattoo
            </div>
          </div>

          <div className="mag-hero__right hero-enter" style={{ animationDelay: "260ms" }}>
            <p className="mag-hero__bio">
              Tatuadora especialista em traço fino, mini realismo e coberturas
              delicadas. Cada projeto nasce sob medida para o seu corpo.
            </p>

            <div className="mag-hero__location">
              <div>
                <strong>Águas Claras</strong>
                <span>Brasília · DF</span>
              </div>
              <span className="mag-hero__globe" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="12" cy="12" r="9.5" />
                  <ellipse cx="12" cy="12" rx="4.2" ry="9.5" />
                  <path d="M2.8 9.2h18.4M2.8 14.8h18.4" />
                </svg>
              </span>
            </div>

            <div className="mag-hero__stats">
              <div>
                <AnimatedStat target={16} prefix="+" suffix="k" />
                <span>{SITE.instagramHandle}</span>
              </div>
              <div>
                <AnimatedStat target={5} duration={850} />
                <span>prêmios</span>
              </div>
              <div>
                <AnimatedStat target={100} suffix="%" duration={1000} />
                <span>feminino</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa editorial flutuante (marquee infinito) */}
      <div className="ed-marquee" aria-hidden="true">
        <div className="ed-marquee__track">
          {[0, 1, 2].map((repeat) => (
            <div key={repeat} className="ed-marquee__group">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${repeat}-${item}`} className="ed-marquee__item">
                  <span>{item}</span>
                  <i className="ed-star">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
