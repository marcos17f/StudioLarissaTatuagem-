"use client";

import { useId, useMemo, useState } from "react";
import {
  QUOTE_REGIONS,
  QUOTE_SIZES,
  QUOTE_TYPES,
} from "@/lib/data";
import { buildQuoteMessage, whatsappLink } from "@/lib/whatsapp";
import { BotanicalOrnament } from "./BotanicalOrnament";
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
    <section id="orcamento" className="section section-rel">
      <BotanicalOrnament
        variant="branch"
        position="right"
        parallaxAxis="y"
        parallaxSpeed={0.28}
        className="botanical--quote"
      />

      <div className="container stack" style={{ gap: 32, position: "relative", zIndex: 1 }}>
        <div className="stack" style={{ gap: 6 }} data-anime="fade-down">
          <div className="eyebrow">Orçamento</div>
          <h2 className="h2">A mensagem já chega completa</h2>
          <p className="lead" style={{ marginTop: 8, maxWidth: 620 }}>
            Região, tamanho e referência chegam organizados no WhatsApp. Menos
            perguntas repetidas para a Larissa, resposta mais rápida para você.
          </p>
        </div>

        <div className="form-layout">
          <div className="form" data-anime="fade-up">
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

          <aside
            className="panel"
            aria-live="polite"
            data-anime="fade-up"
            style={{ transitionDelay: "120ms" }}
          >
            <div className="eyebrow">Mensagem que a Larissa recebe</div>
            <div className="preview">{message}</div>
            <a
              className="btn btn--ribbon"
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar pelo WhatsApp <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
            <p className="note" style={{ margin: 0 }}>
              O botão abre o WhatsApp da Larissa com essa mensagem pronta. Na
              versão final, a imagem de referência pode ser enviada junto.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
