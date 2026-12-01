import Image from "next/image";
import { SITE } from "@/lib/data";
import { BotanicalOrnament } from "./BotanicalOrnament";

const FACTS = [
  {
    title: "Do orçamento à sessão",
    text: "Você conversa sobre o desenho com calma, sem pressão para fechar.",
  },
  {
    title: "Traço fino, com intenção",
    text: "Cada região pede um tamanho e uma espessura de linha. Isso é conversado antes.",
  },
  {
    title: "Cuidados depois da sessão",
    text: "Orientações de cicatrização para o traço continuar bonito.",
  },
];

export function Attendance() {
  return (
    <section id="atendimento" className="section section--surface section-rel">
      <BotanicalOrnament
        variant="spray"
        position="left"
        parallaxAxis="x"
        parallaxSpeed={0.35}
        className="botanical--attendance-left"
      />
      <BotanicalOrnament
        variant="branch"
        position="right"
        parallaxAxis="y"
        parallaxSpeed={-0.3}
        className="botanical--attendance-right"
      />

      <div className="container attendance-grid" style={{ position: "relative", zIndex: 1 }}>
        <div className="artist-portrait" data-anime="fade-up">
          <div className="artist-frame">
            <div className="artist-frame__media">
              <Image
                src="/images/larissa-artista.jpg"
                alt="Larissa, tatuadora especialista em traço fino e mini realismo"
                width={520}
                height={580}
              />
              <div className="artist-frame__gradient" aria-hidden="true" />
              <div className="artist-frame__caption">
                <strong>Larissa</strong>
                <span>{SITE.instagramHandle} · {SITE.location}</span>
              </div>
            </div>
            <div className="artist-frame__badge">100% feminino</div>
          </div>
        </div>

        <div className="stack attendance-content" style={{ gap: 28 }}>
          <div className="stack" style={{ gap: 14 }} data-anime="fade-up">
            <div className="eyebrow">A artista · Atendimento exclusivo feminino</div>
            <h2 className="h2">
              Um espaço pensado para <em>mulheres</em>
            </h2>
            <p className="lead">
              Acolhimento, escuta e precisão em cada detalhe. Do primeiro rascunho
              à cicatrização, tudo é pensado para você se sentir segura e à vontade.
            </p>
          </div>

          <div className="facts">
            {FACTS.map((fact, i) => (
              <div
                key={fact.title}
                className="fact-item"
                data-anime="fade-up"
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                <strong>{fact.title}</strong>
                <span>{fact.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
