"use client";

import { useId, useMemo, useState } from "react";
import {
  QUOTE_REGIONS,
  QUOTE_SIZES,
  QUOTE_TYPES,
} from "@/lib/data";
import { buildQuoteMessage, whatsappLink } from "@/lib/whatsapp";
import { ChipGroup } from "./Chip";

export function QuoteForm() {
  const nameId = useId();
  const notesId = useId();

  const [type, setType] = useState<(typeof QUOTE_TYPES)[number]>(QUOTE_TYPES[0]);
  const [region, setRegion] = useState<(typeof QUOTE_REGIONS)[number]>(QUOTE_REGIONS[0]);
  const [size, setSize] = useState<(typeof QUOTE_SIZES)[number]>(QUOTE_SIZES[0]);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const message = useMemo(
    () => buildQuoteMessage({ type, region, size, name, notes }),
    [type, region, size, name, notes],
  );

  return (
    <section id="orcamento" className="ed-band">
      <div className="ed-band__head" data-anime="fade-down">
        <div className="ed-kicker">
          <span>Peça seu orçamento</span>
          <span className="ed-star" aria-hidden="true">✦</span>
        </div>
        <span className="ed-kicker__muted">A mensagem já chega organizada no WhatsApp</span>
      </div>

      <div className="ed-two-col">
        <div className="ed-col ed-col--form" data-anime="fade-up">
          <div className="ed-intro">
            <h2 className="ed-h2">
              Conte a sua <em>ideia</em>
            </h2>
            <p className="ed-lead">
              Região, tamanho e referência já saem prontos para a Larissa — menos
              idas e vindas, resposta mais rápida para você.
            </p>
          </div>

          <div className="form">
            <ChipGroup label="Tipo de trabalho" options={QUOTE_TYPES} value={type} onChange={setType} />
            <ChipGroup label="Região do corpo" options={QUOTE_REGIONS} value={region} onChange={setRegion} />
            <ChipGroup label="Tamanho aproximado" options={QUOTE_SIZES} value={size} onChange={setSize} />

            <div className="field">
              <label htmlFor={nameId} className="field-label">Seu nome</label>
              <input
                id={nameId}
                className="input"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Como posso te chamar?"
              />
            </div>

            <div className="field">
              <label htmlFor={notesId} className="field-label">Sua ideia</label>
              <textarea
                id={notesId}
                className="input"
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Conte o que você imagina e anexe a referência no WhatsApp"
              />
            </div>
          </div>
        </div>

        <aside
          className="ed-col ed-col--panel"
          aria-live="polite"
          data-anime="fade-up"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="panel">
            <div className="ed-kicker">
              <span>Prévia da mensagem</span>
              <span className="ed-star" aria-hidden="true">✦</span>
            </div>
            <div className="preview">{message}</div>
            <a
              className="pill-btn pill-btn--solid"
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Enviar pelo WhatsApp</span>
              <span className="pill-btn__star" aria-hidden="true">✦</span>
            </a>
            <p className="note" style={{ margin: 0 }}>
              Abre o WhatsApp da Larissa com a mensagem pronta. Você pode enviar
              a foto de referência logo em seguida.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
