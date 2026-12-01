import Image from "next/image";

const STEPS = [
  {
    num: "01",
    title: "Orçamento",
    text: "Conte a ideia, a região do corpo e o tamanho aproximado pelo formulário.",
  },
  {
    num: "02",
    title: "Desenho autoral",
    text: "Cada composição é ajustada sob medida para fluir com a anatomia da pele.",
  },
  {
    num: "03",
    title: "Horário & sinal",
    text: "Escolha a data disponível e confirme a reserva com o sinal via Pix.",
  },
  {
    num: "04",
    title: "Sessão & cuidados",
    text: "Atendimento individual acolhedor e guia completo de cicatrização.",
  },
] as const;

export function Process() {
  return (
    <section id="processo" className="ed-process">
      <div className="ed-kicker" data-anime="fade-down">
        <span>Meu processo</span>
        <span className="ed-star" aria-hidden="true">✦</span>
      </div>

      <div className="ed-process__body">
        <ol className="ed-process__list">
          {STEPS.map((step, i) => (
            <li
              key={step.num}
              className="ed-process__item"
              data-anime="fade-up"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="ed-process__num">{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="ed-process__emblem" data-anime="fade-up" style={{ transitionDelay: "180ms" }}>
          <div className="ed-orbit">
            <span className="ed-orbit__ring" aria-hidden="true">
              <i className="ed-orbit__star ed-orbit__star--a">✦</i>
              <i className="ed-orbit__star ed-orbit__star--b">✦</i>
            </span>
            <div className="ed-orbit__bloom" data-parallax-img="18">
              <Image
                src="/images/peonias-ombro.jpg"
                alt="Detalhe floral em traço fino da Larissa"
                width={260}
                height={260}
              />
            </div>
            <p className="ed-orbit__quote">
              Um processo cuidadoso para resultados que permanecem bonitos na pele.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
