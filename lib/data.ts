/** Dados do site. Edite aqui para trocar textos, fotos e opções sem mexer nos componentes. */

export const SITE = {
  name: "Larissa Tattoo",
  instagramHandle: "@laaritattoo",
  instagramUrl: "https://www.instagram.com/laaritattoo/",
  /** Número no formato internacional, sem símbolos (DDI + DDD + número). */
  whatsappNumber: "5561998328091",
  whatsappLabel: "(61) 99832-8091",
  location: "Águas Claras · Brasília, DF",
  /** Preencha quando a Larissa definir. */
  depositLabel: "[VALOR DO SINAL]",
  rescheduleRule: "[DEFINIR COM A LARISSA]",
  hours: "[HORÁRIOS DE ATENDIMENTO]",
  credit: "Protótipo desenvolvido por MarcosLab",
} as const;

export const GALLERY_CATEGORIES = [
  "Fechamentos & Costas",
  "Braços & Ombros",
  "Pernas & Quadril",
  "Coberturas",
  "Delicadas & Frases",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
}

/**
 * Portfólio completo (122 trabalhos).
 * Os 12 primeiros itens formam a vitrine inicial (3 fileiras de 4 no desktop).
 */
export const GALLERY: GalleryItem[] = [
  // Vitrine inicial (12 destaques variados)
  {
    title: "Borboleta e flores",
    category: "Fechamentos & Costas",
    src: "/images/borboleta-costas.jpg",
    alt: "Fechamento de costas com borboleta e flores em traço fino",
  },
  {
    title: "Leoa e filhote com flores",
    category: "Braços & Ombros",
    src: "/images/leao-braco.jpg",
    alt: "Tatuagem de leoa e filhote com flores no braço",
  },
  {
    title: "Gueixa com máscara kitsune",
    category: "Fechamentos & Costas",
    src: "/images/gueixa-costas.jpg",
    alt: "Gueixa com máscara kitsune e flores nas costas",
  },
  {
    title: "Girassol e lírios",
    category: "Braços & Ombros",
    src: "/images/girassol-ombro.jpg",
    alt: "Girassol e lírios em traço fino no ombro e braço",
  },
  {
    title: "Polvo com hibiscos",
    category: "Fechamentos & Costas",
    src: "/images/polvo-costas.jpg",
    alt: "Polvo com hibiscos e flores nas costas",
  },
  {
    title: "Cobertura com peônias no quadril",
    category: "Coberturas",
    src: "/images/cobertura-peonias-quadril.jpg",
    alt: "Cobertura com peônias delicadas no quadril",
  },
  {
    title: "Cavalo com flores",
    category: "Braços & Ombros",
    src: "/images/cavalo-braco.jpg",
    alt: "Cavalo em mini realismo com flores no braço",
  },
  {
    title: "Dragão nas costas",
    category: "Fechamentos & Costas",
    src: "/images/dragao-costas.jpg",
    alt: "Fechamento de costas com dragão em traço fino",
  },
  {
    title: "Sol e lua no pulso",
    category: "Delicadas & Frases",
    src: "/images/delicada-pulso.jpg",
    alt: "Sol e lua em traço fino delicado no pulso",
  },
  {
    title: "Peônias e mandala nas costas",
    category: "Fechamentos & Costas",
    src: "/images/peonias-mandala-costas.jpg",
    alt: "Peônias com mandala ornamental nas costas",
  },
  {
    title: "Lobo em mini realismo",
    category: "Braços & Ombros",
    src: "/images/lobo-realista.jpg",
    alt: "Tatuagem de lobo em mini realismo",
  },
  {
    title: "Arara com flores na coxa",
    category: "Pernas & Quadril",
    src: "/images/arara-coxa.jpg",
    alt: "Arara com flores em traço fino na coxa",
  },

  // Fechamentos & Costas
  {
    title: "Asas de borboleta nas costas",
    category: "Fechamentos & Costas",
    src: "/images/asas-borboleta-costas.jpg",
    alt: "Asas de borboleta delicadas nas costas",
  },
  {
    title: "Coruja nas costas",
    category: "Fechamentos & Costas",
    src: "/images/coruja-costas.jpg",
    alt: "Coruja detalhada nas costas",
  },
  {
    title: "Flores na coluna com rosa",
    category: "Fechamentos & Costas",
    src: "/images/flores-coluna-rosa.jpg",
    alt: "Composição floral com rosa ao longo da coluna",
  },
  {
    title: "Girassol nas costas",
    category: "Fechamentos & Costas",
    src: "/images/girassol-costas.jpg",
    alt: "Girassol em traço fino nas costas",
  },
  {
    title: "Leão e borboleta na coluna",
    category: "Fechamentos & Costas",
    src: "/images/leao-borboleta-coluna.jpg",
    alt: "Leão com borboleta na coluna",
  },
  {
    title: "Lírio nas costas",
    category: "Fechamentos & Costas",
    src: "/images/lirio-costas.jpg",
    alt: "Lírio delicado nas costas",
  },
  {
    title: "Lírios ao longo da espinha",
    category: "Fechamentos & Costas",
    src: "/images/lirios-costas-espinha.jpg",
    alt: "Lírios desenhados ao longo da espinha",
  },
  {
    title: "Lírios do ombro às costas",
    category: "Fechamentos & Costas",
    src: "/images/lirios-ombro-costas.jpg",
    alt: "Lírios fluindo do ombro para as costas",
  },
  {
    title: "Lobos nas costas",
    category: "Fechamentos & Costas",
    src: "/images/lobos-costas.jpg",
    alt: "Composição com lobos nas costas",
  },
  {
    title: "Lobos nas costas II",
    category: "Fechamentos & Costas",
    src: "/images/lobos-costas-2.jpg",
    alt: "Tatuagem de lobos em sombreado suave nas costas",
  },
  {
    title: "Flor de lótus na coluna",
    category: "Fechamentos & Costas",
    src: "/images/lotus-coluna.jpg",
    alt: "Flor de lótus ornamental na coluna",
  },
  {
    title: "Papoula nas costas",
    category: "Fechamentos & Costas",
    src: "/images/papoula-costas.jpg",
    alt: "Papoula minimalista nas costas",
  },
  {
    title: "Pássaro com lírio nas costas",
    category: "Fechamentos & Costas",
    src: "/images/passaro-lirio-costas.jpg",
    alt: "Pássaro acompanhado de lírio nas costas",
  },
  {
    title: "Peônias nas costas",
    category: "Fechamentos & Costas",
    src: "/images/peonias-costas.jpg",
    alt: "Fechamento floral com peônias nas costas",
  },
  {
    title: "Peônia nas costas",
    category: "Fechamentos & Costas",
    src: "/images/peonia-costas-2.jpg",
    alt: "Peônia em traço fino nas costas",
  },
  {
    title: "Peônias na omoplata",
    category: "Fechamentos & Costas",
    src: "/images/peonias-omoplata.jpg",
    alt: "Peônias sombreadas na omoplata",
  },
  {
    title: "Ramos botânicos nas costas",
    category: "Fechamentos & Costas",
    src: "/images/ramos-costas.jpg",
    alt: "Ramos botânicos delicados nas costas",
  },

  // Braços & Ombros
  {
    title: "Dragão com bússola",
    category: "Braços & Ombros",
    src: "/images/dragao-braco.jpg",
    alt: "Dragão com flores e bússola no braço",
  },
  {
    title: "Asa no antebraço",
    category: "Braços & Ombros",
    src: "/images/asa-antebraco.jpg",
    alt: "Asa detalhada em traço fino no antebraço",
  },
  {
    title: "Borboleta no braço",
    category: "Braços & Ombros",
    src: "/images/borboleta-braco.jpg",
    alt: "Borboleta delicada no braço",
  },
  {
    title: "Borboletas e peônias no braço",
    category: "Braços & Ombros",
    src: "/images/borboletas-peonias-braco.jpg",
    alt: "Borboletas com peônias no braço",
  },
  {
    title: "Cachorro em mini realismo no braço",
    category: "Braços & Ombros",
    src: "/images/cachorro-braco.jpg",
    alt: "Retrato de cachorro em mini realismo no braço",
  },
  {
    title: "Cachorro no ombro",
    category: "Braços & Ombros",
    src: "/images/cachorro-ombro.jpg",
    alt: "Retrato delicado de cachorro no ombro",
  },
  {
    title: "Camaleão no ombro",
    category: "Braços & Ombros",
    src: "/images/camaleao-ombro.jpg",
    alt: "Camaleão detalhado no ombro",
  },
  {
    title: "Cavalo no braço",
    category: "Braços & Ombros",
    src: "/images/cavalo-braco-2.jpg",
    alt: "Tatuagem de cavalo no braço",
  },
  {
    title: "Coruja com girassol",
    category: "Braços & Ombros",
    src: "/images/coruja-girassol.jpg",
    alt: "Coruja acompanhada de girassol",
  },
  {
    title: "Crisântemo no braço",
    category: "Braços & Ombros",
    src: "/images/crisantemo-braco.jpg",
    alt: "Crisântemo detalhado no braço",
  },
  {
    title: "Dragão no antebraço",
    category: "Braços & Ombros",
    src: "/images/dragao-antebraco.jpg",
    alt: "Dragão em traço fino no antebraço",
  },
  {
    title: "Flores em traço fino no braço",
    category: "Braços & Ombros",
    src: "/images/flores-braco-fino.jpg",
    alt: "Ramo de flores em traço fino no braço",
  },
  {
    title: "Gato no braço",
    category: "Braços & Ombros",
    src: "/images/gato-braco.jpg",
    alt: "Retrato de gato em mini realismo no braço",
  },
  {
    title: "Girassol no antebraço",
    category: "Braços & Ombros",
    src: "/images/girassol-antebraco.jpg",
    alt: "Girassol sombreado no antebraço",
  },
  {
    title: "Girassol no ombro",
    category: "Braços & Ombros",
    src: "/images/girassol-ombro-2.jpg",
    alt: "Girassol delicado no ombro",
  },
  {
    title: "Girassol e pássaro no antebraço",
    category: "Braços & Ombros",
    src: "/images/girassol-passaro-antebraco.jpg",
    alt: "Girassol com pássaro em traço fino no antebraço",
  },
  {
    title: "Hibisco no ombro",
    category: "Braços & Ombros",
    src: "/images/hibisco-ombro.jpg",
    alt: "Flor de hibisco no ombro",
  },
  {
    title: "Leão no braço",
    category: "Braços & Ombros",
    src: "/images/leao-braco-2.jpg",
    alt: "Leão em mini realismo no braço",
  },
  {
    title: "Leão com lírio",
    category: "Braços & Ombros",
    src: "/images/leao-lirio.jpg",
    alt: "Leão acompanhado de lírio",
  },
  {
    title: "Leoa no braço",
    category: "Braços & Ombros",
    src: "/images/leoa-braco.jpg",
    alt: "Tatuagem de leoa no braço",
  },
  {
    title: "Libélula no antebraço",
    category: "Braços & Ombros",
    src: "/images/libelula-antebraco.jpg",
    alt: "Libélula em traço fino no antebraço",
  },
  {
    title: "Libélula no braço",
    category: "Braços & Ombros",
    src: "/images/libelula-braco.jpg",
    alt: "Libélula delicada no braço",
  },
  {
    title: "Lírio no antebraço",
    category: "Braços & Ombros",
    src: "/images/lirio-antebraco.jpg",
    alt: "Lírio botânico no antebraço",
  },
  {
    title: "Lírio no braço",
    category: "Braços & Ombros",
    src: "/images/lirio-braco.jpg",
    alt: "Lírio em traço fino no braço",
  },
  {
    title: "Lírio no braço II",
    category: "Braços & Ombros",
    src: "/images/lirio-braco-3.jpg",
    alt: "Lírio com folhas no braço",
  },
  {
    title: "Lírio no ombro",
    category: "Braços & Ombros",
    src: "/images/lirio-ombro.jpg",
    alt: "Lírio sombreado no ombro",
  },
  {
    title: "Lírio no ombro II",
    category: "Braços & Ombros",
    src: "/images/lirio-ombro-2.jpg",
    alt: "Lírio delicado no ombro",
  },
  {
    title: "Lírio no ombro III",
    category: "Braços & Ombros",
    src: "/images/lirio-ombro-3.jpg",
    alt: "Composição de lírio no ombro",
  },
  {
    title: "Flor de lótus no braço",
    category: "Braços & Ombros",
    src: "/images/lotus-braco.jpg",
    alt: "Flor de lótus ornamental no braço",
  },
  {
    title: "Magnólia no ombro",
    category: "Braços & Ombros",
    src: "/images/magnolia-ombro.jpg",
    alt: "Flor de magnólia no ombro",
  },
  {
    title: "Mandala no ombro",
    category: "Braços & Ombros",
    src: "/images/mandala-ombro.jpg",
    alt: "Mandala ornamental em traço fino no ombro",
  },
  {
    title: "Máquina fotográfica no antebraço",
    category: "Braços & Ombros",
    src: "/images/maquina-antebraco.jpg",
    alt: "Máquina fotográfica com flores no antebraço",
  },
  {
    title: "Mulher e zodíaco",
    category: "Braços & Ombros",
    src: "/images/mulher-zodiaco.jpg",
    alt: "Ilustração feminina com elementos do zodíaco",
  },
  {
    title: "Onça no braço",
    category: "Braços & Ombros",
    src: "/images/onca-braco.jpg",
    alt: "Onça em mini realismo no braço",
  },
  {
    title: "Onça no ombro",
    category: "Braços & Ombros",
    src: "/images/onca-ombro.jpg",
    alt: "Onça pintada em traço fino no ombro",
  },
  {
    title: "Orquídeas no braço",
    category: "Braços & Ombros",
    src: "/images/orquideas-braco.jpg",
    alt: "Orquídeas em traço fino no braço",
  },
  {
    title: "Orquídeas no braço II",
    category: "Braços & Ombros",
    src: "/images/orquideas-braco-2.jpg",
    alt: "Ramo de orquídeas delicadas no braço",
  },
  {
    title: "Peônia no antebraço",
    category: "Braços & Ombros",
    src: "/images/peonia-antebraco.jpg",
    alt: "Peônia sombreada no antebraço",
  },
  {
    title: "Peônia no antebraço II",
    category: "Braços & Ombros",
    src: "/images/peonia-antebraco-2.jpg",
    alt: "Peônia floral no antebraço",
  },
  {
    title: "Peônia no antebraço III",
    category: "Braços & Ombros",
    src: "/images/peonia-antebraco-3.jpg",
    alt: "Peônia em traço fino no antebraço",
  },
  {
    title: "Peônia no ombro",
    category: "Braços & Ombros",
    src: "/images/peonia-ombro-2.jpg",
    alt: "Peônia sombreada no ombro",
  },
  {
    title: "Peônias no braço",
    category: "Braços & Ombros",
    src: "/images/peonias-braco.jpg",
    alt: "Composição de peônias no braço",
  },
  {
    title: "Peônias do braço ao ombro",
    category: "Braços & Ombros",
    src: "/images/peonias-braco-ombro.jpg",
    alt: "Peônias envolvendo braço e ombro",
  },
  {
    title: "Peônias no ombro",
    category: "Braços & Ombros",
    src: "/images/peonias-ombro.jpg",
    alt: "Peônias florais no ombro",
  },
  {
    title: "Peônias no ombro II",
    category: "Braços & Ombros",
    src: "/images/peonias-ombro-2.jpg",
    alt: "Fechamento de ombro com peônias",
  },
  {
    title: "Raposa no braço",
    category: "Braços & Ombros",
    src: "/images/raposa-braco.jpg",
    alt: "Raposa delicada no braço",
  },
  {
    title: "Raposa no ombro",
    category: "Braços & Ombros",
    src: "/images/raposa-ombro.jpg",
    alt: "Raposa em mini realismo no ombro",
  },
  {
    title: "Rosa com mandala no braço",
    category: "Braços & Ombros",
    src: "/images/rosa-mandala-braco.jpg",
    alt: "Rosa ornamental com mandala no braço",
  },
  {
    title: "Fechamento de braço com rosas",
    category: "Braços & Ombros",
    src: "/images/rosas-manga.jpg",
    alt: "Fechamento de braço com rosas sombreadas",
  },
  {
    title: "Serpente no braço",
    category: "Braços & Ombros",
    src: "/images/serpente-braco.jpg",
    alt: "Serpente com flores no braço",
  },
  {
    title: "Serpente em fechamento de braço",
    category: "Braços & Ombros",
    src: "/images/serpente-manga.jpg",
    alt: "Serpente envolvendo o braço com detalhes botânicos",
  },
  {
    title: "Tigre no braço",
    category: "Braços & Ombros",
    src: "/images/tigre-braco.jpg",
    alt: "Tigre em mini realismo no braço",
  },

  // Pernas & Quadril
  {
    title: "Adaga na panturrilha",
    category: "Pernas & Quadril",
    src: "/images/adaga-panturrilha.jpg",
    alt: "Adaga com flores em traço fino na panturrilha",
  },
  {
    title: "Homenagem na perna",
    category: "Pernas & Quadril",
    src: "/images/cadeira-rodas-perna.jpg",
    alt: "Tatuagem autoral em traço fino na perna",
  },
  {
    title: "Calopsita na perna",
    category: "Pernas & Quadril",
    src: "/images/calopsita-perna.jpg",
    alt: "Calopsita em mini realismo na perna",
  },
  {
    title: "Cervo na perna",
    category: "Pernas & Quadril",
    src: "/images/cervo-perna.jpg",
    alt: "Cervo geométrico e floral na perna",
  },
  {
    title: "Dragão na coxa",
    category: "Pernas & Quadril",
    src: "/images/dragao-coxa.jpg",
    alt: "Dragão detalhado na coxa",
  },
  {
    title: "Dragão no quadril",
    category: "Pernas & Quadril",
    src: "/images/dragao-quadril.jpg",
    alt: "Dragão acompanhando a linha do quadril",
  },
  {
    title: "Flores na costela",
    category: "Pernas & Quadril",
    src: "/images/flores-costela.jpg",
    alt: "Ramo floral delicado na costela",
  },
  {
    title: "Flores na perna",
    category: "Pernas & Quadril",
    src: "/images/flores-perna-2.jpg",
    alt: "Composição floral na perna",
  },
  {
    title: "Flores na perna II",
    category: "Pernas & Quadril",
    src: "/images/flores-perna-3.jpg",
    alt: "Flores em traço fino na perna",
  },
  {
    title: "Flores com borboleta na perna",
    category: "Pernas & Quadril",
    src: "/images/flores-perna-borboleta.jpg",
    alt: "Flores e borboleta na perna",
  },
  {
    title: "Flores no quadril",
    category: "Pernas & Quadril",
    src: "/images/flores-quadril.jpg",
    alt: "Composição floral desenhada para o quadril",
  },
  {
    title: "Folhas na panturrilha",
    category: "Pernas & Quadril",
    src: "/images/folhas-panturrilha.jpg",
    alt: "Ramo de folhas botânicas na panturrilha",
  },
  {
    title: "Girassol no quadril",
    category: "Pernas & Quadril",
    src: "/images/girassol-quadril.jpg",
    alt: "Girassol sombreado no quadril",
  },
  {
    title: "Macaco na perna",
    category: "Pernas & Quadril",
    src: "/images/macaco-perna.jpg",
    alt: "Tatuagem de macaco em mini realismo na perna",
  },
  {
    title: "Magnólia no quadril",
    category: "Pernas & Quadril",
    src: "/images/magnolia-quadril.jpg",
    alt: "Magnólia em traço fino no quadril",
  },
  {
    title: "Peônias no quadril",
    category: "Pernas & Quadril",
    src: "/images/peonias-quadril.jpg",
    alt: "Peônias sombreadas no quadril",
  },
  {
    title: "Ramos no quadril",
    category: "Pernas & Quadril",
    src: "/images/ramos-quadril.jpg",
    alt: "Ramos delicados no quadril",
  },
  {
    title: "Rosas na coxa",
    category: "Pernas & Quadril",
    src: "/images/rosas-coxa.jpg",
    alt: "Rosas sombreadas na coxa",
  },
  {
    title: "Serpente no quadril",
    category: "Pernas & Quadril",
    src: "/images/serpente-quadril.jpg",
    alt: "Serpente com flores no quadril",
  },
  {
    title: "Tigre na perna",
    category: "Pernas & Quadril",
    src: "/images/tigre-perna.jpg",
    alt: "Tigre em mini realismo na perna",
  },

  // Coberturas
  {
    title: "Cobertura com borboleta no braço",
    category: "Coberturas",
    src: "/images/borboleta-cobertura-braco.jpg",
    alt: "Cobertura de tatuagem com borboleta no braço",
  },
  {
    title: "Cobertura com borboleta na costela",
    category: "Coberturas",
    src: "/images/borboleta-cobertura-costela.jpg",
    alt: "Cobertura com borboleta e flores na costela",
  },
  {
    title: "Cobertura com borboletas no antebraço",
    category: "Coberturas",
    src: "/images/cobertura-borboletas-antebraco.jpg",
    alt: "Cobertura com borboletas delicadas no antebraço",
  },
  {
    title: "Cobertura de cicatriz floral",
    category: "Coberturas",
    src: "/images/cobertura-cicatriz-1.jpg",
    alt: "Cobertura artística de cicatriz com composição floral",
  },
  {
    title: "Cobertura de cicatriz II",
    category: "Coberturas",
    src: "/images/cobertura-cicatriz-2.jpg",
    alt: "Cobertura delicada de cicatriz em traço fino",
  },
  {
    title: "Cobertura de estrias com flores",
    category: "Coberturas",
    src: "/images/cobertura-estrias.jpg",
    alt: "Cobertura artística de estrias com flores",
  },
  {
    title: "Cobertura com girassol na mão",
    category: "Coberturas",
    src: "/images/cobertura-girassol-mao.jpg",
    alt: "Cobertura com girassol na mão",
  },
  {
    title: "Cobertura com girassol e peônia",
    category: "Coberturas",
    src: "/images/cobertura-girassol-peonia.jpg",
    alt: "Cobertura com girassol e peônia",
  },
  {
    title: "Cobertura com tigre no braço",
    category: "Coberturas",
    src: "/images/cobertura-tigre-braco.jpg",
    alt: "Cobertura de tatuagem antiga com tigre no braço",
  },
  {
    title: "Cobertura com tigre e dragão",
    category: "Coberturas",
    src: "/images/cobertura-tigre-dragao.jpg",
    alt: "Cobertura completa com tigre e dragão",
  },

  // Delicadas & Frases
  {
    title: "Abelha no pulso",
    category: "Delicadas & Frases",
    src: "/images/abelha-pulso.jpg",
    alt: "Abelha delicada em traço fino no pulso",
  },
  {
    title: "Frase com lírio no braço",
    category: "Delicadas & Frases",
    src: "/images/braco-texto-lirio.jpg",
    alt: "Frase em caligrafia fina com lírio no braço",
  },
  {
    title: "Flor de cala e frase nas costas",
    category: "Delicadas & Frases",
    src: "/images/cala-costas-frase.jpg",
    alt: "Flor de cala com frase delicada nas costas",
  },
  {
    title: "Constelação no braço",
    category: "Delicadas & Frases",
    src: "/images/constelacao-braco.jpg",
    alt: "Constelação minimalista em traço fino no braço",
  },
  {
    title: "Girafas mini",
    category: "Delicadas & Frases",
    src: "/images/girafas-mini.jpg",
    alt: "Mini tatuagem delicada de girafas",
  },
  {
    title: "Let's live no pescoço",
    category: "Delicadas & Frases",
    src: "/images/lets-live-pescoco.jpg",
    alt: "Lettering fino Let's live no pescoço",
  },
  {
    title: "Lettering na coluna",
    category: "Delicadas & Frases",
    src: "/images/lettering-coluna.jpg",
    alt: "Caligrafia delicada ao longo da coluna",
  },
  {
    title: "Lettering na nuca",
    category: "Delicadas & Frases",
    src: "/images/lettering-nuca.jpg",
    alt: "Frase em traço fino na nuca",
  },
  {
    title: "Lettering no pé",
    category: "Delicadas & Frases",
    src: "/images/lettering-pe.jpg",
    alt: "Escrita delicada no pé",
  },
  {
    title: "Lettering autoral",
    category: "Delicadas & Frases",
    src: "/images/neoqeav-lettering.jpg",
    alt: "Lettering fino personalizado",
  },
  {
    title: "Ramo delicado na nuca",
    category: "Delicadas & Frases",
    src: "/images/nuca-ramo.jpg",
    alt: "Ramo botânico delicado na nuca",
  },
];

export const QUOTE_TYPES = ["Tatuagem nova", "Cobertura", "Cicatriz"] as const;
export const QUOTE_REGIONS = [
  "Costas",
  "Braço",
  "Antebraço",
  "Perna",
  "Costela",
  "Pescoço",
  "Mão",
] as const;
export const QUOTE_SIZES = [
  "Mini (até 5 cm)",
  "Pequena (5 a 10 cm)",
  "Média (10 a 20 cm)",
  "Fechamento",
] as const;

export interface BookingDay {
  id: string;
  weekday: string;
  day: string;
  full: boolean;
}

/** Datas de demonstração. Na versão final vêm da agenda real (API/banco). */
export const BOOKING_DAYS: BookingDay[] = [
  { id: "seg-07", weekday: "Seg", day: "07", full: false },
  { id: "ter-08", weekday: "Ter", day: "08", full: true },
  { id: "qua-09", weekday: "Qua", day: "09", full: false },
  { id: "qui-10", weekday: "Qui", day: "10", full: false },
  { id: "sex-11", weekday: "Sex", day: "11", full: false },
  { id: "sab-12", weekday: "Sáb", day: "12", full: true },
];

export const BOOKING_TIMES = ["10:00", "13:30", "16:00"] as const;
