import { SITE } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__cols">
        <div className="footer__col">
          <div className="footer__brand">{SITE.name}</div>
          <div>
            Traço fino e mini realismo
            <br />
            Atendimento exclusivo feminino
          </div>
        </div>
        <div className="footer__col">
          <h4>Contato</h4>
          <div>{SITE.location}</div>
          <div>WhatsApp {SITE.whatsappLabel}</div>
          <a href={SITE.instagramUrl}>{SITE.instagramHandle}</a>
        </div>
        <div className="footer__col">
          <h4>Horários</h4>
          <div>{SITE.hours}</div>
        </div>
        <div className="footer__col">
          <h4>Navegação</h4>
          <a href="#estilos">Estilos</a>
          <a href="#galeria">Galeria</a>
          <a href="#atendimento">A artista</a>
          <a href="#orcamento">Orçamento</a>
          <a href="#agendar">Agendar</a>
        </div>
      </div>
      <div className="footer__credit">{SITE.credit}</div>
    </footer>
  );
}
