import type { ReactNode } from "react";
import { Calendar, Chat, CheckCircle } from "./Icons";

interface Step {
  icon: ReactNode;
  title: string;
  text: string;
}

const STEPS: Step[] = [
  {
    icon: <Chat size={44} />,
    title: "1. Peça o orçamento",
    text: "Conte a ideia, a região e o tamanho. A mensagem já chega organizada.",
  },
  {
    icon: <Calendar size={44} />,
    title: "2. Escolha o horário",
    text: "A Larissa aprova o desenho e você escolhe a data disponível.",
  },
  {
    icon: <CheckCircle size={44} />,
    title: "3. Confirme com o sinal",
    text: "O sinal por Pix reserva o seu horário e reduz as faltas.",
  },
];

export function Process() {
  return (
    <section id="processo" className="process-wrap">
      <div className="process">
        <div className="container process__inner">
          <div className="process__title" data-anime="fade-up">
            <h2>Agende sua tatuagem</h2>
            <p>Um processo simples, da ideia à pele</p>
          </div>
          <div className="steps">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="step"
                data-anime="fade-up"
                style={{ transitionDelay: `${(i + 1) * 110}ms` }}
              >
                <span className="step__icon">{step.icon}</span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </div>
            ))}
          </div>
          <div data-anime="fade-up" style={{ transitionDelay: "380ms" }}>
            <a href="#orcamento" className="btn btn--dark btn--ribbon">
              Pedir orçamento <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
