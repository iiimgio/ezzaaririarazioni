export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  extendedDescription: string;
  details: string[];
  note?: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  license: string;
}

export const BUSINESS = {
  name: "Ezzaari Riparazioni",
  brandMain: "EZZAARI",
  brandSub: "RIPARAZIONI IDRAULICHE",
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
  { label: "Servizi", href: "/servizi" },
  { label: "L'attività", href: "/attivita" },
  { label: "Contatti", href: "/contatti" },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "ricerca-perdite",
    number: "01",
    title: "Ricerca perdite",
    shortDescription:
      "Individuazione di perdite su tubazioni, raccordi, rubinetteria e impianti domestici.",
    extendedDescription:
      "Verifica di perdite visibili o nascoste su linee d'acqua, raccordi sotto lavello, valvole e impianti domestici per ripristinare la tenuta idraulica.",
    details: [
      "Controllo tubazioni, raccordi e flessibili",
      "Riparazione perdite su rubinetteria e attacchi",
      "Verifica di linee domestiche e scarichi",
    ],
    imageSrc: "/images/gallery-heating.jpg",
    imageAlt:
      "Intervento tecnico di precisione su valvola di un impianto domestico (immagine illustrativa)",
    imagePosition: "object-center",
  },
  {
    id: "disostruzione-scarichi",
    number: "02",
    title: "Disostruzione e scarichi",
    shortDescription:
      "Interventi su scarichi di lavandini, docce e sanitari per ripristinare il regolare deflusso.",
    extendedDescription:
      "Rimozione di intasamenti e ostruzioni su scarichi di cucina, lavabi, piatti doccia e sanitari, con controllo dei sifoni e delle tubazioni di scarico.",
    details: [
      "Disostruzione scarichi lavandini e cucina",
      "Interventi su scarichi doccia e sanitari",
      "Controllo e ripristino sifoni",
    ],
    imageSrc: "/images/faucet-editorial.jpg",
    imageAlt:
      "Rubinetteria cromata e lavabo con flusso d'acqua regolare (immagine illustrativa)",
    imagePosition: "object-center",
  },
  {
    id: "sanitari-rubinetteria",
    number: "03",
    title: "Sanitari e rubinetteria",
    shortDescription:
      "Montaggio e sostituzione di lavabi, WC, bidet e rubinetteria per il bagno.",
    extendedDescription:
      "Installazione e sostituzione di sanitari in ceramica e miscelatori, con collegamento alle linee di carico e scarico e verifica della tenuta.",
    details: [
      "Posa e sostituzione lavabi, WC e bidet",
      "Installazione miscelatori e rubinetti",
      "Collegamenti idraulici e verifica tenuta",
    ],
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore moderno in acciaio spazzolato su lavabo in ceramica bianca (immagine illustrativa)",
    imagePosition: "object-center",
  },
  {
    id: "box-doccia",
    number: "04",
    title: "Box doccia",
    shortDescription:
      "Installazione di box doccia, piatti doccia, colonne e accessori bagno.",
    extendedDescription:
      "Montaggio di cabine e pareti doccia in vetro, piatti doccia e colonne doccia, curando allineamento, tenuta perimetrale e deflusso.",
    details: [
      "Montaggio cabine e pareti doccia",
      "Installazione piatti e colonne doccia",
      "Sigillatura e controllo dello scarico",
    ],
    imageSrc: "/images/service-shower-detail.jpg",
    imageAlt:
      "Colonna doccia cromata con soffione installata su parete piastrellata (immagine illustrativa)",
    imagePosition: "object-center",
  },
  {
    id: "boiler-impianti",
    number: "05",
    title: "Boiler e impianti",
    shortDescription:
      "Lavori su boiler, impianti idraulici domestici e realizzazione di nuove linee.",
    extendedDescription:
      "Installazione e gestione di boiler per acqua calda sanitaria, adeguamento di impianti idraulici domestici e posa di nuove linee d'acqua.",
    details: [
      "Installazione e sostituzione boiler",
      "Impianti idraulici domestici",
      "Realizzazione di nuove linee idrauliche",
    ],
    note: "Eventuali interventi su condizionatori presenti nella versione precedente sono da confermare con il titolare.",
    imageSrc: "/images/boiler-installation.jpg",
    imageAlt:
      "Installazione tecnica murale di scaldabagno con collegamenti idraulici (immagine illustrativa)",
    imagePosition: "object-center",
  },
  {
    id: "ristrutturazione-bagno",
    number: "06",
    title: "Ristrutturazione bagno",
    shortDescription:
      "Lavori di rifacimento del bagno e interventi completi sugli impianti idraulici.",
    extendedDescription:
      "Rifacimento dell'ambiente bagno con predisposizione delle nuove linee idrauliche, scarichi, installazione sanitari, rubinetteria e box doccia.",
    details: [
      "Predisposizione nuove linee idrauliche e scarichi",
      "Montaggio completo di sanitari e rubinetteria",
      "Installazione box doccia e finiture idrauliche",
    ],
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Bagno contemporaneo ristrutturato con lavabo d'appoggio, rubinetteria a parete e WC (immagine illustrativa)",
    imagePosition: "object-center",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Contatta Abdellatif",
    description:
      "Chiama il 327 090 6000 oppure compila la richiesta nella pagina contatti per parlare direttamente con chi segue l'intervento.",
  },
  {
    number: "02",
    title: "Descrivi il problema o il lavoro",
    description:
      "Indica brevemente di che guasto o installazione si tratta e in quale zona di Ferrara o dintorni si trova l'abitazione.",
  },
  {
    number: "03",
    title: "Richiedi informazioni e preventivo",
    description:
      "Valuta insieme al professionista la soluzione tecnica e richiedi un preventivo chiaro prima di confermare il lavoro.",
  },
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "ambiente-bagno-doccia",
    title: "Bagno contemporaneo e box doccia",
    caption:
      "Ambiente bagno luminoso con cabina doccia in vetro e sanitari coordinati.",
    imageSrc: "/images/gallery-bathroom.webp",
    imageAlt:
      "Bagno moderno con box doccia in vetro e vasca freestanding (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC0)",
  },
  {
    id: "colonna-doccia",
    title: "Dettaglio colonna doccia",
    caption:
      "Installazione di colonna doccia cromata con soffione e doccetta su rivestimento ceramico.",
    imageSrc: "/images/service-shower-detail.jpg",
    imageAlt:
      "Colonna doccia cromata con soffione su parete piastrellata (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC BY)",
  },
  {
    id: "impianto-boiler",
    title: "Collegamenti boiler e linee",
    caption:
      "Installazione murale con raccordi flessibili e valvole di intercettazione.",
    imageSrc: "/images/boiler-installation.jpg",
    imageAlt:
      "Scaldabagno murale con serpentina in rame e flessibili di collegamento (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC BY)",
  },
];
