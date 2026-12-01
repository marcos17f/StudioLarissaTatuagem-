"use client";

import { useState } from "react";
import { BOOKING_DAYS, BOOKING_TIMES, SITE } from "@/lib/data";
import { ChipGroup } from "./Chip";

export function Booking() {
  const [dayId, setDayId] = useState("seg-07");
  const [time, setTime] = useState<(typeof BOOKING_TIMES)[number]>(BOOKING_TIMES[1]);
  const [confirmed, setConfirmed] = useState(false);

  const selected = BOOKING_DAYS.find((day) => day.id === dayId) ?? BOOKING_DAYS[0];
  const summary = `${selected.weekday} ${selected.day} às ${time}`;

  return (
    <section id="agendar" className="ed-band">
      <div className="ed-band__head" data-anime="fade-down">
        <div className="ed-kicker">
          <span>Agendamento com sinal</span>
          <span className="ed-star" aria-hidden="true">✦</span>
        </div>
        <span className="ed-kicker__muted">Reserva confirmada via Pix</span>
      </div>

      <div className="ed-two-col">
        <div className="ed-col ed-col--form" data-anime="fade-up">
          <div className="ed-intro">
            <h2 className="ed-h2">
              Horário confirmado, menos <em>faltas</em>
            </h2>
            <p className="ed-lead">
              Depois que o orçamento é aprovado, você escolhe o dia e confirma
              com o sinal via Pix. O horário só fica reservado com o pagamento,
              garantindo pontualidade e exclusividade no estúdio.
            </p>
          </div>

          <div className="ed-booking-notes">
            <div>
              <strong>Sinal</strong>
              <span>{SITE.depositLabel}</span>
            </div>
            <div>
              <strong>Remarcação</strong>
              <span>{SITE.rescheduleRule}</span>
            </div>
            <div>
              <strong>Horários</strong>
              <span>{SITE.hours}</span>
            </div>
          </div>
        </div>

        <div
          className="ed-col ed-col--panel"
          data-anime="fade-up"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="panel panel--booking">
            <div className="field" role="group" aria-label="Escolha o dia">
              <div className="field-label">
                Escolha o dia{" "}
                <span className="field-label__sub">(datas ilustrativas)</span>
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

            <div className="ed-booking-summary">
              <div className="summary">{summary}</div>
              <div className="note">
                Sinal de {SITE.depositLabel} via Pix para confirmar a reserva.
              </div>
            </div>

            <button
              type="button"
              className="pill-btn pill-btn--solid"
              onClick={() => setConfirmed(true)}
            >
              <span>Pagar sinal e confirmar</span>
              <span className="pill-btn__star" aria-hidden="true">✦</span>
            </button>

            {confirmed && (
              <p className="note status-pop" role="status" style={{ margin: 0 }}>
                Demonstração: aqui entra a cobrança do sinal via Pix e a
                confirmação automática do horário ({summary}).
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
