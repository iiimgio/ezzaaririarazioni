export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  heroLead: string;
  extendedDescription: string;
  whenUseful: string[];
  interventions: string[];
  helpfulInfo: string[];
  faqs: ServiceFaq[];
  imageSrc: string;
  imageAlt: string;
}

export type GalleryCategory =
  | "Bagni"
  | "Rubinetteria"
  | "Sanitari"
  | "Docce"
  | "Impianti";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  sourceLabel: string;
}

export const SITE_URL = "https://ezzaaririarazioni.vercel.app";

export const BUSINESS = {
  name: "Ezzaari Riparazioni",
  brandMain: "Ezzaari Riparazioni",
  brandSub: "Idraulica · Ferrara",
  professional: "Abdellatif Ezzaari",
  streetAddress: "Via dell'Indipendenza 37",
  city: "Ferrara",
  region: "Emilia-Romagna",
  country: "IT",
  fullAddress: "Via dell'Indipendenza 37, Ferrara",
  areaServed: "Ferrara e dintorni",
  phoneDisplay: "327 090 6000",
  phoneHref: "tel:+393270906000",
  phoneSchema: "+39 327 090 6000",
  email: "aezzaari90@gmail.com",
  emailHref: "mailto:aezzaari90@gmail.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Via+dell%27Indipendenza+37,+Ferrara",
  osmEmbedHref:
    "https://www.openstreetmap.org/export/embed.html?bbox=11.6080%2C44.8280%2C11.6320%2C44.8440&layer=mapnik",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "L'attività", href: "/attivita" },
  { label: "Servizi", href: "/servizi", hasDropdown: true },
  { label: "Lavori", href: "/lavori" },
  { label: "Contatti", href: "/contatti" },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "ricerca-perdite",
    slug: "ricerca-perdite",
    number: "01",
    title: "Ricerca perdite",
    metaTitle: "Ricerca perdite idrauliche a Ferrara",
    metaDescription:
      "Individuazione e riparazione di perdite d'acqua su tubazioni, raccordi, rubinetteria e impianti domestici a Ferrara e dintorni. Chiama 327 090 6000.",
    shortDescription:
      "Individuazione e gestione di perdite d'acqua su tubazioni, raccordi, rubinetteria e impianti domestici.",
    heroLead:
      "Quando compaiono gocciolamenti, umidità o cali di tenuta su un impianto domestico, individuare l'origine del problema permette di intervenire in modo mirato.",
    extendedDescription:
      "Le perdite domestiche possono riguardare un raccordo sotto il lavello, un flessibile usurato, una valvola che non chiude più bene o una linea d'acqua interna. Descrivere subito dove compare l'acqua aiuta a inquadrare l'intervento necessario.",
    whenUseful: [
      "Gocciolamenti sotto lavandini, lavabi o sanitari",
      "Raccordi, flessibili o rubinetti di arresto che perdono acqua",
      "Macchie di umidità in prossimità di tubazioni o scarichi",
      "Perdite visibili su linee domestiche o collegamenti di elettrodomestici",
    ],
    interventions: [
      "Verifica dei punti di giunzione, raccordi e flessibili",
      "Riparazione o sostituzione di componenti usurati",
      "Controllo della tenuta su rubinetteria e scarichi domestici",
      "Ripristino del normale funzionamento della linea interessata",
    ],
    helpfulInfo: [
      "Indicare in quale stanza si manifesta la perdita (cucina, bagno, lavanderia)",
      "Specificare se la perdita è continua o avviene solo quando si apre l'acqua",
      "Segnalare se è possibile chiudere il rubinetto di arresto della zona interessata",
    ],
    faqs: [
      {
        question: "Cosa conviene fare appena noto una perdita d'acqua?",
        answer:
          "Se la perdita è localizzata sotto un lavabo o un sanitario, è utile chiudere il rubinetto di arresto dedicato (o quello generale dell'abitazione) e contattare il professionista descrivendo il punto interessato.",
      },
      {
        question: "Devo sapere già da dove arriva la perdita prima di chiamare?",
        answer:
          "No, è sufficiente descrivere ciò che si osserva (gocciolamento, umidità, zona della casa) per permettere una prima valutazione dell'intervento.",
      },
    ],
    imageSrc: "/images/gallery-heating.jpg",
    imageAlt:
      "Dettaglio di controllo tecnico su valvola di impianto domestico (immagine illustrativa)",
  },
  {
    id: "disostruzione-scarichi",
    slug: "disostruzione-scarichi",
    number: "02",
    title: "Disostruzione e scarichi",
    metaTitle: "Disostruzione scarichi e rimozione intasamenti a Ferrara",
    metaDescription:
      "Interventi di rimozione intasamenti e disostruzione su scarichi di lavandini, docce e sanitari a Ferrara e dintorni. Contatto diretto: 327 090 6000.",
    shortDescription:
      "Rimozione di intasamenti su scarichi di lavandini, docce, sanitari e linee di deflusso domestiche.",
    heroLead:
      "Uno scarico lento o completamente bloccato rende scomodo l'uso quotidiano di cucina e bagno. Un intervento mirato ripristina il regolare deflusso dell'acqua.",
    extendedDescription:
      "Gli intasamenti possono formarsi nei sifoni o lungo le tubazioni di scarico di lavelli, docce, lavabi e sanitari. Comunicare quali scarichi sono coinvolti aiuta a capire se il blocco riguarda un singolo punto o una linea condivisa.",
    whenUseful: [
      "Lavandino della cucina o del bagno che scarica lentamente o resta pieno",
      "Piatto doccia con ristagno d'acqua durante l'uso",
      "WC o bidet con deflusso rallentato o bloccato",
      "Cattivi odori o gorgoglii provenienti dallo scarico",
    ],
    interventions: [
      "Rimozione intasamenti su lavelli, lavabi e piatti doccia",
      "Smontaggio, pulizia e controllo dei sifoni",
      "Interventi di disostruzione su sanitari e scarichi domestici",
      "Verifica finale del regolare deflusso",
    ],
    helpfulInfo: [
      "Specificare quale scarico è bloccato (cucina, doccia, lavabo, WC)",
      "Indicare se il problema riguarda un solo punto o più scarichi contemporaneamente",
      "Segnalare se sono già stati utilizzati prodotti disgorganti chimici",
    ],
    faqs: [
      {
        question: "È utile usare prodotti chimici prima dell'intervento?",
        answer:
          "In caso di blocco persistente è preferibile evitare l'accumulo di prodotti chimici aggressivi nello scarico e segnalare al professionista se ne sono già stati versati.",
      },
      {
        question: "Quali dettagli servono quando telefono?",
        answer:
          "Indica semplicemente quale scarico è intasato, da quanto tempo si presenta il rallentamento e la zona di Ferrara o dintorni in cui ti trovi.",
      },
    ],
    imageSrc: "/images/faucet-editorial.jpg",
    imageAlt:
      "Rubinetteria cromata e lavabo con deflusso regolare dell'acqua (immagine illustrativa)",
  },
  {
    id: "sanitari-rubinetteria",
    slug: "sanitari-rubinetteria",
    number: "03",
    title: "Sanitari e rubinetteria",
    metaTitle: "Montaggio sanitari e rubinetteria a Ferrara",
    metaDescription:
      "Montaggio e sostituzione di lavabi, WC, bidet e rubinetteria a Ferrara e dintorni. Parla direttamente con Abdellatif Ezzaari: 327 090 6000.",
    shortDescription:
      "Montaggio, sostituzione e collegamento di lavabi, WC, bidet e miscelatori per bagno e cucina.",
    heroLead:
      "Che si tratti di sostituire un miscelatore che gocciola o montare nuovi sanitari, una posa precisa assicura stabilità, tenuta e ordine nell'uso quotidiano.",
    extendedDescription:
      "L'installazione di sanitari e rubinetteria richiede attenzione agli attacchi esistenti, alla posizione degli scarichi, ai fissaggi e alle sigillature. Se hai già scelto i nuovi elementi, puoi comunicarne il modello al momento del contatto.",
    whenUseful: [
      "Sostituzione di un rubinetto o miscelatore usurato in bagno o cucina",
      "Montaggio di nuovi lavabi, mobili bagno con lavabo, WC o bidet",
      "Sostituzione di cassette di scarico o meccanismi interni",
      "Aggiornamento dei sanitari senza rifare l'intero bagno",
    ],
    interventions: [
      "Smontaggio dei vecchi elementi e posa dei nuovi sanitari",
      "Collegamento di miscelatori, flessibili, valvole e sifoni",
      "Fissaggio, sigillatura perimetrale e verifica della tenuta",
      "Controllo del carico e dello scarico prima della consegna",
    ],
    helpfulInfo: [
      "Indicare se i sanitari sono a terra o sospesi",
      "Segnalare se hai già acquistato rubinetteria o sanitari",
      "Specificare quanti elementi desideri sostituire o montare",
    ],
    faqs: [
      {
        question: "Posso far montare sanitari o rubinetti che ho già acquistato?",
        answer:
          "Sì, al momento del contatto puoi indicare quali elementi hai già a disposizione così da valutare gli attacchi e le lavorazioni necessarie.",
      },
      {
        question: "È possibile sostituire solo un rubinetto o un singolo sanitario?",
        answer:
          "Sì, si effettuano sia singole sostituzioni (come un miscelatore o un WC) sia il montaggio completo di tutti i sanitari del bagno.",
      },
    ],
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore in acciaio spazzolato su lavabo in ceramica bianca (immagine illustrativa)",
  },
  {
    id: "box-doccia",
    slug: "box-doccia",
    number: "04",
    title: "Box doccia",
    metaTitle: "Installazione box doccia a Ferrara",
    metaDescription:
      "Montaggio e sostituzione di box doccia, piatti doccia e accessori bagno a Ferrara e dintorni. Chiama 327 090 6000 per informazioni e preventivi.",
    shortDescription:
      "Montaggio e sostituzione di box doccia, piatti doccia, colonne e accessori con cura per la tenuta.",
    heroLead:
      "Un box doccia montato con precisione evita trafilamenti d'acqua, mantiene scorrevoli le ante e valorizza la praticità del bagno.",
    extendedDescription:
      "L'installazione di cabine doccia, pareti walk-in e piatti doccia richiede controllo delle pendenze, allineamento dei profili e sigillatura curata lungo i bordi a contatto con pareti e pavimento.",
    whenUseful: [
      "Sostituzione di un vecchio box doccia usurato o con infiltrazioni",
      "Montaggio di una nuova cabina doccia o parete in vetro",
      "Installazione di piatti doccia, colonne e saliscendi",
      "Ripristino della tenuta perimetrale attorno alla zona doccia",
    ],
    interventions: [
      "Rimozione del box doccia esistente quando necessario",
      "Montaggio e regolazione di profili, vetri e ante",
      "Installazione di rubinetteria e colonne doccia",
      "Sigillatura perimetrale e verifica del deflusso dello scarico",
    ],
    helpfulInfo: [
      "Indicare le misure approssimative del piatto doccia",
      "Specificare il tipo di apertura (scorrevole, battente, parete fissa)",
      "Segnalare se occorre rimuovere un vecchio box prima del montaggio",
    ],
    faqs: [
      {
        question: "Serve già avere le misure esatte prima di chiamare?",
        answer:
          "Per un primo confronto bastano le misure indicative del piatto doccia e il tipo di configurazione (nicchia, angolare o parete fissa).",
      },
      {
        question: "È possibile sostituire anche la rubinetteria della doccia?",
        answer:
          "Sì, insieme al box doccia è possibile valutare anche il montaggio di nuovi miscelatori, soffioni o colonne doccia.",
      },
    ],
    imageSrc: "/images/gallery-bathroom.webp",
    imageAlt:
      "Ambiente bagno contemporaneo con cabina doccia in vetro e sanitari (immagine illustrativa)",
  },
  {
    id: "boiler-impianti",
    slug: "boiler-impianti",
    number: "05",
    title: "Boiler e impianti",
    metaTitle: "Boiler e impianti idraulici domestici a Ferrara",
    metaDescription:
      "Interventi su boiler, impianti idraulici domestici e realizzazione di nuove linee idrauliche a Ferrara e dintorni. Contatto diretto: 327 090 6000.",
    shortDescription:
      "Installazione e gestione di boiler, impianti idraulici domestici e realizzazione di nuove linee.",
    heroLead:
      "Interventi dedicati alla distribuzione dell'acqua in casa, alla sostituzione del boiler e alla predisposizione di nuove linee idrauliche.",
    extendedDescription:
      "Dalla sostituzione di un boiler domestico fino alla modifica o creazione di nuove linee di carico e scarico per cucina, bagno o lavanderia, ogni lavorazione viene definita in base alla configurazione reale dell'abitazione.",
    whenUseful: [
      "Sostituzione di un boiler che non scalda più o presenta perdite",
      "Predisposizione di nuovi attacchi acqua per lavatrice, lavastoviglie o lavelli",
      "Modifica o aggiunta di linee idrauliche in occasione di lavori domestici",
      "Adeguamento dei collegamenti idraulici di cucina e bagno",
    ],
    interventions: [
      "Installazione e sostituzione di boiler domestici",
      "Realizzazione di nuove linee idrauliche di carico e scarico",
      "Sostituzione di valvole di intercettazione e raccordi",
      "Interventi su impianti idraulici domestici",
    ],
    helpfulInfo: [
      "Indicare il tipo di boiler attualmente installato e la posizione",
      "Specificare quali nuovi punti acqua o modifiche all'impianto servono",
      "Descrivere eventuali lavori collegati in cucina, bagno o lavanderia",
    ],
    faqs: [
      {
        question: "Come posso chiedere se un intervento sul mio impianto è fattibile?",
        answer:
          "Chiama direttamente Abdellatif Ezzaari descrivendo la situazione dell'impianto o del boiler: potrai ricevere subito indicazioni pratiche e concordare la valutazione.",
      },
      {
        question: "Si realizzano anche nuovi attacchi per cucina o lavanderia?",
        answer:
          "Sì, tra i lavori trattati rientrano le nuove linee idrauliche e i collegamenti per gli ambienti domestici.",
      },
    ],
    imageSrc: "/images/editorial-bathroom-design.jpg",
    imageAlt:
      "Dettaglio di installazione idraulica e rubinetteria contemporanea (immagine illustrativa)",
  },
  {
    id: "ristrutturazione-bagno",
    slug: "ristrutturazione-bagno",
    number: "06",
    title: "Ristrutturazione bagno",
    metaTitle: "Lavori idraulici e ristrutturazione bagno a Ferrara",
    metaDescription:
      "Rifacimento del bagno e adeguamento completo degli impianti idraulici, sanitari e box doccia a Ferrara e dintorni. Chiama 327 090 6000.",
    shortDescription:
      "Lavori di rifacimento del bagno con adeguamento dell'impianto idraulico, posa sanitari e box doccia.",
    heroLead:
      "Rinnovare il bagno parte da un impianto idraulico progettato con ordine: linee pulite, scarichi corretti e posa precisa di sanitari, rubinetteria e doccia.",
    extendedDescription:
      "Nel rifacimento del bagno rientrano l'adeguamento o il rifacimento delle linee idrauliche e di scarico, lo spostamento dei punti acqua secondo la nuova disposizione e l'installazione finale di lavabo, WC, bidet, rubinetteria e box doccia.",
    whenUseful: [
      "Rifacimento completo di un bagno datato",
      "Cambio di disposizione di lavabo, doccia o sanitari",
      "Sostituzione della vasca con zona doccia e aggiornamento degli attacchi",
      "Rinnovo dell'impianto idraulico prima della posa dei nuovi rivestimenti",
    ],
    interventions: [
      "Rifacimento e predisposizione delle nuove linee idrauliche e scarichi",
      "Installazione completa di sanitari e rubinetteria",
      "Montaggio di box doccia, piatti e accessori",
      "Verifica finale di pressione, deflusso e tenuta dell'intero ambiente",
    ],
    helpfulInfo: [
      "Indicare se intendi mantenere la disposizione attuale o spostare gli attacchi",
      "Specificare le dimensioni indicative del bagno",
      "Segnalare se hai già definito sanitari, rubinetteria o box doccia",
    ],
    faqs: [
      {
        question: "Come si imposta un preventivo per i lavori in bagno?",
        answer:
          "Il primo passo è descrivere il tipo di rifacimento previsto e concordare una valutazione diretta per verificare gli attacchi esistenti e le lavorazioni necessarie.",
      },
      {
        question: "È possibile intervenire solo su una parte del bagno?",
        answer:
          "Sì, oltre al rifacimento completo è possibile intervenire in modo mirato sulla zona doccia, sui sanitari o sugli attacchi idraulici.",
      },
    ],
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Bagno contemporaneo ristrutturato con lavabo da appoggio, rubinetteria a parete e WC (immagine illustrativa)",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Contatta Abdellatif",
    description:
      "Chiama il 327 090 6000 oppure scrivi dalla pagina contatti per parlare direttamente con il referente.",
  },
  {
    number: "02",
    title: "Descrivi il problema o il lavoro",
    description:
      "Indica il tipo di intervento che desideri effettuare e la zona di Ferrara o dintorni in cui si trova la casa.",
  },
  {
    number: "03",
    title: "Concorda informazioni e preventivo",
    description:
      "Definisci con chiarezza i dettagli necessari e richiedi un preventivo prima di decidere come procedere.",
  },
] as const;

export const DIRECT_CONTACT_BENEFITS = [
  {
    title: "Contatto diretto con il referente",
    description:
      "Parli direttamente con Abdellatif Ezzaari, la persona che segue il lavoro fin dal primo confronto.",
  },
  {
    title: "Nessun intermediario",
    description:
      "Puoi spiegare subito il guasto o l'installazione necessaria senza passare da centralini o form generici.",
  },
  {
    title: "Informazioni chiare sul lavoro",
    description:
      "Ricevi indicazioni concrete su quali dettagli servono per valutare l'intervento richiesto.",
  },
  {
    title: "Richiesta di preventivo",
    description:
      "Puoi richiedere un preventivo dedicato al tuo caso prima di confermare l'esecuzione del lavoro.",
  },
] as const;

export const GENERAL_FAQS: ServiceFaq[] = [
  {
    question: "Come posso richiedere informazioni?",
    answer:
      "Puoi chiamare direttamente il 327 090 6000 oppure utilizzare la pagina Contatti per preparare un'email indirizzata a aezzaari90@gmail.com.",
  },
  {
    question: "Quali informazioni è utile comunicare quando chiamo?",
    answer:
      "Indica brevemente il problema o il lavoro previsto (ad esempio perdita, scarico intasato, montaggio sanitari o box doccia), l'ambiente della casa e la zona di Ferrara o dintorni.",
  },
  {
    question: "Posso chiedere un preventivo?",
    answer:
      "Sì. Descrivendo il tipo di lavoro o di riparazione puoi richiedere informazioni e un preventivo prima di decidere se procedere.",
  },
  {
    question: "L'attività opera anche fuori Ferrara?",
    answer:
      "L'area operativa comprende Ferrara e dintorni. Se ti trovi in una frazione o in un comune vicino, chiama il 327 090 6000 indicando la tua località per verificare subito la copertura.",
  },
  {
    question: "Posso inviare fotografie del problema?",
    answer:
      "Puoi concordare direttamente al telefono o via email l'eventuale invio di una fotografia del guasto o dell'impianto, se utile a inquadrare meglio il lavoro.",
  },
  {
    question: "Quali interventi sono disponibili?",
    answer:
      "Le principali categorie includono ricerca perdite, disostruzione e scarichi, montaggio sanitari e rubinetteria, installazione box doccia, boiler e impianti idraulici e lavori di ristrutturazione bagno.",
  },
];

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "Bagni",
  "Rubinetteria",
  "Sanitari",
  "Docce",
  "Impianti",
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "bagno-pietra-rubinetteria",
    title: "Ambiente bagno e miscelatore",
    category: "Bagni",
    caption:
      "Ambiente bagno contemporaneo in pietra con rubinetteria cromata e lavabo in ceramica.",
    imageSrc: "/images/editorial-bathroom-design.jpg",
    imageAlt:
      "Bagno moderno in pietra con rubinetto cromato e lavabo in ceramica bianca (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
  {
    id: "doccia-vetro-bagno",
    title: "Cabina doccia in vetro",
    category: "Docce",
    caption:
      "Zona doccia con box in vetro trasparente e sanitari coordinati in luce naturale.",
    imageSrc: "/images/gallery-bathroom.webp",
    imageAlt:
      "Bagno luminoso con box doccia in vetro e vasca freestanding (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
  {
    id: "sanitari-miscelatore",
    title: "Miscelatore e lavabo in ceramica",
    category: "Sanitari",
    caption:
      "Dettaglio di miscelatore in acciaio spazzolato su lavabo bianco in ceramica.",
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore moderno in acciaio spazzolato con acqua corrente su lavabo bianco (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
  {
    id: "rubinetteria-flusso",
    title: "Dettaglio rubinetteria cromata",
    category: "Rubinetteria",
    caption:
      "Rubinetto cromato con erogazione regolare su lavabo da bagno.",
    imageSrc: "/images/faucet-editorial.jpg",
    imageAlt:
      "Rubinetteria cromata con flusso d'acqua su lavabo in ceramica (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
  {
    id: "ristrutturazione-spazio-bagno",
    title: "Composizione bagno ristrutturato",
    category: "Bagni",
    caption:
      "Bagno ristrutturato con lavabo da appoggio, rubinetteria a parete e WC.",
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Bagno ristrutturato con lavabo rettangolare, rubinetteria a parete e sanitari (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
  {
    id: "controllo-valvola-impianto",
    title: "Regolazione su impianto domestico",
    category: "Impianti",
    caption:
      "Intervento di controllo tecnico su valvola di un impianto termoidraulico domestico.",
    imageSrc: "/images/gallery-heating.jpg",
    imageAlt:
      "Mani di un tecnico che regolano una valvola in ottone su un impianto domestico (immagine illustrativa)",
    sourceLabel: "Immagine illustrativa di settore",
  },
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((item) => item.slug === slug);
}
