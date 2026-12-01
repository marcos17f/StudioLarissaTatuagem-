import type { ReactNode } from "react";
import { Fern, Ginkgo, Lily } from "./Icons";

interface Pillar {
  icon: ReactNode;
  title: string;
  text: string;
}

const PILLARS: Pillar[] = [
  {
    icon: <Lily />,
    title: "Traço fino",
    text: "Linhas delicadas e detalhes precisos, pensados para ficar bonitos com o tempo.",
  },
  {
    icon: <Fern />,
    title: "Mini realismo",
    text: "Retratos, animais e flores em pequena escala, com sombra e profundidade.",
  },
  {
    icon: <Ginkgo />,
    title: "Fechamentos",
    text: "Costas, braços e ombros desenhados sob medida para o seu corpo.",
  },
];

export function Styles() {
  return (
    <section id="estilos" className="section--surface section-rel">
      <div className="container pillars">
        {PILLARS.map((pillar, i) => (
          <div
            key={pillar.title}
            className="pillar"
            data-anime="fade-up"
            style={{ transitionDelay: `${i * 110}ms` }}
          >
            <span className="pillar__icon">{pillar.icon}</span>
            <div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
