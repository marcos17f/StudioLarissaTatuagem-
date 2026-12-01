const PILLARS = [
  {
    quote:
      "Você conversa sobre a ideia, o tamanho e o caimento no corpo com calma, sem pressa nem pressão para fechar.",
    label: "Do orçamento à sessão",
    meta: "Escuta individual",
  },
  {
    quote:
      "Cada região pede uma espessura de linha e um sombreado próprios para que o traço continue delicado com o passar dos anos.",
    label: "Traço fino com intenção",
    meta: "Técnica e durabilidade",
  },
  {
    quote:
      "Ambiente exclusivo feminino pensado para acolher desde a primeira tatuagem até grandes fechamentos, com guia completo de pós-sessão.",
    label: "Espaço 100% feminino",
    meta: "Águas Claras · Brasília",
  },
] as const;

export function Attendance() {
  return (
    <section id="atendimento" className="ed-band">
      <div className="ed-band__head" data-anime="fade-down">
        <div className="ed-kicker">
          <span>Atendimento exclusivo feminino</span>
          <span className="ed-star" aria-hidden="true">✦</span>
        </div>
        <span className="ed-kicker__muted">Um espaço pensado para mulheres</span>
      </div>

      <div className="ed-quotes">
        {PILLARS.map((item, i) => (
          <article
            key={item.label}
            className="ed-quote-card"
            data-anime="fade-up"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span className="ed-quote-mark" aria-hidden="true">“</span>
            <p className="ed-quote-text">{item.quote}</p>
            <div className="ed-quote-foot">
              <strong>{item.label}</strong>
              <span>{item.meta}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
