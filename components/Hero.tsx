"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/data";
import { BotanicalOrnament } from "./BotanicalOrnament";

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
  return (
    <section id="topo" className="mag-hero">
      <div className="mag-hero__bg" aria-hidden="true" />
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
        <div className="mag-hero__meta hero-enter" style={{ animationDelay: "40ms" }}>
          <span>Traço fino &amp; mini realismo</span>
          <span>Atendimento exclusivo feminino</span>
        </div>

        <div className="mag-hero__stage">
          <h1 className="mag-hero__wordmark hero-enter" style={{ animationDelay: "100ms" }}>
            <span aria-hidden="true">PORTFÓLIO</span>
            <span className="sr-only">
              Larissa Tattoo — Portfólio de traço fino, mini realismo e fechamentos em Águas Claras, Brasília
            </span>
          </h1>

          <div
            className="mag-hero__portrait hero-enter"
            style={{ animationDelay: "180ms" }}
          >
            <Image
              src="/images/larissa-hero.png"
              alt="Larissa, tatuadora especialista em traço fino e mini realismo"
              width={820}
              height={778}
              priority
              className="mag-hero__img"
            />
          </div>

          <div className="mag-hero__left hero-enter" style={{ animationDelay: "260ms" }}>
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

          <div className="mag-hero__right hero-enter" style={{ animationDelay: "320ms" }}>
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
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
    </section>
  );
}
