import Image from "next/image";
import { SITE } from "@/lib/data";
import { whatsappLink } from "@/lib/whatsapp";

const FOOTER_WA_MSG =
  "Oi Larissa! Vi seu portfólio no site e gostaria de pedir um orçamento.";

export function Footer() {
  return (
    <footer className="ed-footer">
      <div className="ed-footer__grid">
        <div className="ed-footer__headline" data-anime="fade-up">
          <p className="ed-footer__lead-title">
            Vamos criar
            <br />
            algo
          </p>
          <span className="ed-footer__script">Único</span>
        </div>

        <div className="ed-footer__cta-col" data-anime="fade-up" style={{ transitionDelay: "70ms" }}>
          <h3>Agenda aberta para novos projetos</h3>
          <p>
            Traço fino, mini realismo e coberturas autorais em atendimento
            exclusivo feminino.
          </p>
          <a href="#orcamento" className="pill-btn">
            <span>Pedir orçamento</span>
            <span className="pill-btn__star" aria-hidden="true">✦</span>
          </a>
        </div>

        <div className="ed-footer__contact" data-anime="fade-up" style={{ transitionDelay: "140ms" }}>
          <a
            href={whatsappLink(FOOTER_WA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-contact-row"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
            </svg>
            <span>WhatsApp {SITE.whatsappLabel}</span>
          </a>

          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-contact-row"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>{SITE.instagramHandle}</span>
          </a>

          <div className="ed-contact-row">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M12 21s-6-5.7-6-10.5a6 6 0 1 1 12 0C18 15.3 12 21 12 21Z" />
              <circle cx="12" cy="10.5" r="2.2" />
            </svg>
            <span>{SITE.location}</span>
          </div>
        </div>

        <div className="ed-footer__portrait" data-parallax-img="20" data-anime="fade-up" style={{ transitionDelay: "180ms" }}>
          <Image
            src="/images/larissa-bw.jpg"
            alt="Retrato em preto e branco da tatuadora Larissa"
            width={260}
            height={280}
          />
        </div>
      </div>

      <div className="ed-footer__bar">
        <span>Obrigada pela visita</span>
        <span className="ed-star" aria-hidden="true">✦</span>
        <span>{SITE.name}</span>
        <span className="ed-footer__bar-credit">· {SITE.credit}</span>
      </div>
    </footer>
  );
}
