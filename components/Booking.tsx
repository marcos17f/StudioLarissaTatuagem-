"use client";

import { useState } from "react";
import { BOOKING_DAYS, BOOKING_TIMES, SITE } from "@/lib/data";
import { BotanicalOrnament } from "./BotanicalOrnament";
import { ChipGroup } from "./Chip";

export function Booking() {
  const [dayId, setDayId] = useState("seg-07");
  const [time, setTime] = useState<(typeof BOOKING_TIMES)[number]>(BOOKING_TIMES[1]);
  const [confirmed, setConfirmed] = useState(false);

  const selected = BOOKING_DAYS.find((day) => day.id === dayId) ?? BOOKING_DAYS[0];
  const summary = `${selected.weekday} ${selected.day} às ${time}`;

  return (
    <section id="agendar" className="section section--surface section-rel">
      <BotanicalOrnament
        variant="spray"
        position="left"
        parallaxAxis="y"
        parallaxSpeed={-0.25}
        className="botanical--booking"
      />

      <div className="container split" style={{ alignItems: "flex-start", position: "relative", zIndex: 1 }}>
        <div className="stack" style={{ gap: 18 }} data-anime="fade-up">
          <div className="eyebrow">Agendamento com sinal</div>
          <h2 className="h2">
            Horário confirmado, menos <em>faltas</em>
          </h2>
          <p className="lead">
            Depois que o orçamento é aprovado, a cliente escolhe o dia e
            confirma com o sinal. O horário só fica reservado com o pagamento,
            o que reduz faltas e remarcações em cima da hora.
          </p>
        </div>

        <div
          className="panel panel--booking"
          data-anime="fade-up"
          style={{ transitionDelay: "120ms" }}
        >
          <div className="field" role="group" aria-label="Escolha o dia">
            <div className="field-label">
              Escolha o dia{" "}
              <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                (datas ilustrativas)
              </span>
            </div>
            <div className="chips days-grid">
              {BOOKING_DAYS.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  className="chip day"
                  disabled={day.full}
                  aria-pressed={day.id === dayId}
                  onClick={() => {
                    setDayId(day.id);
                    setConfirmed(false);
                  }}
                >
                  <span>{day.weekday}</span>
                  <b>{day.day}</b>
                  <small>{day.full ? "lotado" : "\u00A0"}</small>
                </button>
              ))}
            </div>
          </div>

          <ChipGroup
            label="Horário"
            options={BOOKING_TIMES}
            value={time}
            onChange={(value) => {
              setTime(value);
              setConfirmed(false);
            }}
          />

          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18 }} className="stack">
            <div className="summary">{summary}</div>
            <div className="note">
              Sinal de {SITE.depositLabel} via Pix para confirmar. Regras de
              remarcação: {SITE.rescheduleRule}.
            </div>
          </div>

          <button type="button" className="btn btn--ribbon" onClick={() => setConfirmed(true)}>
            Pagar sinal e confirmar <span className="btn__arrow" aria-hidden="true">→</span>
          </button>
          {confirmed && (
            <p className="note status-pop" role="status" style={{ margin: 0 }}>
              Demonstração: aqui entra a cobrança do sinal via Pix e a
              confirmação automática do horário ({summary}).
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
