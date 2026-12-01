import { SITE } from "./data";

export interface QuoteDraft {
  type: string;
  region: string;
  size: string;
  notes: string;
  name: string;
}

/** Monta a mensagem de orçamento que chega pronta para a Larissa. */
export function buildQuoteMessage(draft: QuoteDraft): string {
  const lines = [
    "Oi, Larissa! Quero um orçamento.",
    `Tipo: ${draft.type}`,
    `Região: ${draft.region}`,
    `Tamanho: ${draft.size}`,
  ];
  if (draft.notes.trim()) lines.push(`Ideia: ${draft.notes.trim()}`);
  if (draft.name.trim()) lines.push(`Nome: ${draft.name.trim()}`);
  lines.push("Vou te enviar a referência em seguida.");
  return lines.join("\n");
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
