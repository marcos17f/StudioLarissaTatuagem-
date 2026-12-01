"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";
import { Sparkle } from "./Icons";

const LINKS = [
  { href: "#topo", label: "Início" },
  { href: "#galeria", label: "Portfólio" },
  { href: "#processo", label: "Processo" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#orcamento", label: "Orçamento" },
  { href: "#agendar", label: "Agendar" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#topo");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector<HTMLElement>(l.href)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveHref(href);
    smoothScrollTo(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header">
          <a href="#topo" className="brand" onClick={(e) => handleNavClick(e, "#topo")}>
            <Sparkle size={20} className="brand__icon" />
            <span>{SITE.name}</span>
          </a>

          <nav className="nav" aria-label="Principal">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeHref === link.href ? "page" : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#orcamento"
            className="header__pill"
            onClick={(e) => handleNavClick(e, "#orcamento")}
          >
            Orçamento <span aria-hidden="true">✦</span>
          </a>

          <button
            type="button"
            className={`menu-trigger ${menuOpen ? "is-open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="menu-drawer"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-trigger__bars" aria-hidden="true">
              <i className="bar b1" />
              <i className="bar b2" />
              <i className="bar b3" />
              <i className="bar b4" />
            </span>
            <span className="menu-trigger__label">{menuOpen ? "fechar" : "menu"}</span>
          </button>
        </div>
      </header>

      <div
        className={`drawer-backdrop ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        id="menu-drawer"
        className={`drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Menu de navegação"
        aria-hidden={!menuOpen}
      >
        <div className="drawer__header">
          <div className="drawer__brand">
            <Sparkle size={20} className="brand__icon" />
            <span>{SITE.name}</span>
          </div>
          <button
            type="button"
            className="drawer__close"
            tabIndex={menuOpen ? 0 : -1}
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="drawer__nav" aria-label="Links do menu">
          {LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={activeHref === link.href ? "page" : undefined}
              style={{ transitionDelay: `${index * 45}ms` }}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#orcamento"
          tabIndex={menuOpen ? 0 : -1}
          className="pill-btn pill-btn--solid drawer__cta"
          onClick={(e) => handleNavClick(e, "#orcamento")}
        >
          Pedir orçamento <span className="pill-btn__star" aria-hidden="true">✦</span>
        </a>

        <div className="drawer__meta">
          <span>{SITE.location}</span>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
          >
            {SITE.instagramHandle}
          </a>
        </div>
      </aside>
    </>
  );
}
