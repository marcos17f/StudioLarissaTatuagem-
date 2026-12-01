import type { ReactNode } from "react";
import { Calendar, CheckCircle, Fern, Ginkgo, Lily, Sparkle } from "./Icons";

interface Specialty {
  icon: ReactNode;
  title: string;
  sub: string;
}

const SPECIALTIES: Specialty[] = [
  {
    icon: <Lily size={24} />,
    title: "Traço fino",
    sub: "Linhas delicadas e precisas",
  },
  {
    icon: <Fern size={24} />,
    title: "Mini realismo",
    sub: "Sombra e profundidade",
  },
  {
    icon: <Ginkgo size={24} />,
    title: "Fechamentos",
    sub: "Costas, braços e ombros",
  },
  {
    icon: <Sparkle size={22} />,
    title: "Coberturas",
    sub: "Tattoos, cicatrizes e estrias",
  },
  {
    icon: <CheckCircle size={22} />,
    title: "100% feminino",
    sub: "Espaço reservado e acolhedor",
  },
  {
    icon: <Calendar size={22} />,
    title: "Hora marcada",
    sub: "Reserva garantida com sinal",
  },
];

export function Styles() {
  return (
    <section id="estilos" className="ed-specialties">
      <div className="ed-kicker" data-anime="fade-down">
        <span>Especialidades</span>
        <span className="ed-star" aria-hidden="true">✦</span>
      </div>

      <div className="ed-tool-grid">
        {SPECIALTIES.map((item, i) => (
          <div
            key={item.title}
            className="ed-tool-card"
            data-anime="fade-up"
            style={{ transitionDelay: `${i * 65}ms` }}
          >
            <span className="ed-tool-card__icon" aria-hidden="true">
              {item.icon}
            </span>
            <div className="ed-tool-card__text">
              <strong>{item.title}</strong>
              <span>{item.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="ed-specialties__note" data-anime="fade-up">
        &amp; projetos botânicos autorais em Águas Claras · DF
      </p>
    </section>
  );
}
