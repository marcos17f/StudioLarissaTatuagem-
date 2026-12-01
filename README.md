# Larissa Tattoo — site (protótipo)

Site de apresentação para a tatuadora Larissa (@laaritattoo): portfólio com filtros, orçamento que monta a mensagem de WhatsApp e agendamento com sinal (demonstração).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · CSS puro (sem biblioteca de UI).

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run start      # serve o build
npm run typecheck  # checagem de tipos
```

Precisa de Node 20 ou superior.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Número de WhatsApp, cidade, horários, valor do sinal, crédito | `lib/data.ts` (`SITE`) |
| Fotos e categorias da galeria | `lib/data.ts` (`GALLERY`) + arquivos em `public/images/` |
| Opções do orçamento (tipo, região, tamanho) | `lib/data.ts` |
| Texto da mensagem de WhatsApp | `lib/whatsapp.ts` |
| Cores e espaçamentos | `app/globals.css` (variáveis no topo) |
| Seções da página | `components/` (uma por seção) e `app/page.tsx` |

## Pendências para a versão final

- Trocar as fotos por originais em alta resolução (as atuais são recortes de captura de tela, ~280 px).
- Preencher `depositLabel`, `rescheduleRule` e `hours` em `lib/data.ts`.
- Agenda real: hoje `BOOKING_DAYS` é fixo. Ligar a um banco ou API (Supabase, Postgres, Google Calendar).
- Pagamento do sinal: o botão é demonstração. Integrar Pix (Mercado Pago, Asaas, Stripe) e confirmar o horário por webhook.
- Envio da imagem de referência no orçamento (upload) e, se quiser, guardar os pedidos em um banco em vez de depender só do WhatsApp.
- Confirmar com a Larissa os textos da seção de atendimento feminino e os números do topo (+16 mil seguidores, 5 prêmios).
- Fotos de clientes: confirmar autorização de uso antes de publicar.

## Publicar

Funciona direto na Vercel: importe o repositório e use as configurações padrão do Next.js.
