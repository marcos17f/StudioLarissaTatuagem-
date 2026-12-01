"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";
import { whatsappLink } from "@/lib/whatsapp";

const DEFAULT_WHATSAPP_MSG =
  "Oi Larissa! Vim pelo site e gostaria de conversar sobre uma tatuagem.";

export function MotionEngine() {
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1) Scroll reveal via IntersectionObserver para elementos [data-anime]
    const revealAll = () => {
      document.querySelectorAll<HTMLElement>("[data-anime]").forEach((el) => {
        el.classList.add("is-visible");
      });
    };

    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;

    if (reducedMotion) {
      revealAll();
    } else {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -56px 0px" },
      );

      const observeElements = () => {
        document.querySelectorAll<HTMLElement>("[data-anime]:not(.is-visible)").forEach((el) => {
          io?.observe(el);
        });
      };

      observeElements();

      // Observa inserções dinâmicas (ex.: ao trocar filtro da galeria)
      mo = new MutationObserver(() => observeElements());
      mo.observe(document.body, { childList: true, subtree: true });
    }

    // 2) Parallax suave dos ornamentos botânicos + barra de progresso + botão voltar ao topo
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setProgress(pct);
      setShowTop(y > 260);

      if (reducedMotion) return;

      const viewportHeight = window.innerHeight || 800;
      const viewportCenter = viewportHeight * 0.5;
      const isMobile = window.innerWidth < 768;
      const factor = isMobile ? 0.5 : 1;

      // 2a) Hero Parallax Cortina (camadas em velocidades diferentes)
      const heroEl = document.querySelector<HTMLElement>("#topo");
      if (heroEl) {
        const heroHeight = heroEl.offsetHeight || viewportHeight;
        const heroScroll = Math.min(heroHeight, Math.max(0, y));
        const heroProgress = Math.min(1, heroScroll / (heroHeight * 0.85));

        heroEl.style.setProperty("--hero-y", `${(heroScroll * factor).toFixed(1)}px`);
        heroEl.style.setProperty("--hero-p", heroProgress.toFixed(3));
      }

      // 2b) Ornamentos botânicos com parallax
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const axis = el.dataset.parallax;
        const speed = Number(el.dataset.parallaxSpeed ?? "0.25") * factor;
        const parent = el.parentElement;
        if (!parent) return;

        const rect = parent.getBoundingClientRect();
        const delta = (rect.top + rect.height * 0.5 - viewportCenter) * speed;
        const clamped = Math.max(-160, Math.min(160, delta));

        if (axis === "x") {
          const isLeft = el.classList.contains("botanical--left");
          const dir = isLeft ? -1 : 1;
          el.style.transform = `translate3d(${(clamped * 0.65 * dir).toFixed(1)}px, ${(clamped * 0.25).toFixed(1)}px, 0)`;
        } else {
          el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
        }
      });

      // 2c) Efeito janela parallax dentro de molduras de fotos (Galeria, Processo e Rodapé)
      document.querySelectorAll<HTMLElement>("[data-parallax-img]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewportHeight + 120) return;

        const maxShift = Number(el.dataset.parallaxImg ?? "16") * factor;
        const normalized = (rect.top + rect.height * 0.5 - viewportCenter) / viewportHeight;
        const shift = Math.max(-maxShift, Math.min(maxShift, normalized * maxShift * 1.65));
        el.style.setProperty("--py", `${shift.toFixed(1)}px`);
      });
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);

    // 3) Smooth scroll suave (curva cosseno) em todos os links de âncora internos
    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || href === "#") return;
      if (!document.querySelector(href)) return;

      event.preventDefault();
      smoothScrollTo(href);
      window.history.replaceState(null, "", href);
    };

    document.addEventListener("click", handleAnchorClick);

    // 4) Aura luminosa sutil seguindo o ponteiro nos cards (somente dispositivos com hover)
    const canHover = window.matchMedia("(hover: hover)").matches;
    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || !canHover) return;
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        ".ed-card, .ed-tool-card, .ed-quote-card",
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(0)}px`);
      card.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(0)}px`);
    };

    if (canHover) {
      document.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      io?.disconnect();
      mo?.disconnect();
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
      document.removeEventListener("click", handleAnchorClick);
      if (canHover) {
        document.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      <a
        href={whatsappLink(DEFAULT_WHATSAPP_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp"
        aria-label={`Conversar com ${SITE.name} no WhatsApp`}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.5Z" />
        </svg>
        <span className="fab-whatsapp__tooltip">WhatsApp</span>
      </a>

      <button
        type="button"
        aria-label="Voltar ao topo"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        onClick={() => smoothScrollTo(0)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}
