export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  extendedDescription: string;
  details: string[];
  note?: string;
  imageSrc?: string;
  imageAlt?: string;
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
  { label: "Servizi", href: "/servizi" },
  { label: "Attività", href: "/attivita" },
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
  },
  {
    id: "disostruzione-scarichi",
    number: "02",
    title: "Disostruzione e scarichi",
    shortDescription:
      "Interventi su scarichi di lavandini, docce e sanitari per ripristinare il regolare deflusso.",
    extendedDescription:
      "Rimozione di intasamenti e ostruzioni su scarichi di cucina, lavabi, piatti doccia e sanitari, con controllo dei sifoni e delle tubazioni.",
    details: [
      "Disostruzione scarichi lavandini e cucina",
      "Interventi su scarichi doccia e sanitari",
      "Controllo e ripristino sifoni",
    ],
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
  },
  {
    id: "box-doccia",
    number: "04",
    title: "Box doccia",
    shortDescription:
      "Installazione di box doccia, piatti doccia e accessori con attenzione alla tenuta.",
    extendedDescription:
      "Montaggio di cabine e pareti doccia in vetro, piatti doccia e colonne doccia, curando allineamento, tenuta perimetrale e deflusso.",
    details: [
      "Montaggio cabine e pareti doccia",
      "Installazione piatti e colonne doccia",
      "Sigillatura e controllo dello scarico",
    ],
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
  },
  {
    id: "ristrutturazione-bagno",
    number: "06",
    title: "Ristrutturazione bagno",
    shortDescription:
      "Lavori di rifacimento completo del bagno e interventi sugli impianti idraulici.",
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
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Contatta Abdellatif",
    description:
      "Chiama il 327 090 6000 per parlare direttamente con chi esegue l'intervento.",
  },
  {
    number: "02",
    title: "Descrivi l'intervento",
    description:
      "Spiega brevemente il guasto o il lavoro previsto e la zona di Ferrara o dintorni.",
  },
  {
    number: "03",
    title: "Richiedi informazioni e preventivo",
    description:
      "Valuta insieme al professionista i dettagli e richiedi un preventivo prima di procedere.",
  },
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "bagno-pietra-rubinetteria",
    title: "Bagno contemporaneo e rubinetteria",
    caption:
      "Ambiente bagno in pietra con miscelatore cromato, lavabo in ceramica e zona doccia.",
    imageSrc: "/images/editorial-bathroom-design.jpg",
    imageAlt:
      "Bagno moderno in pietra con rubinetto cromato e lavabo in ceramica bianca (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC BY)",
  },
  {
    id: "sanitari-miscelatore",
    title: "Dettaglio sanitari e miscelatore",
    caption:
      "Installazione di rubinetteria in acciaio spazzolato su lavabo in ceramica.",
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore moderno in acciaio spazzolato con acqua corrente su lavabo bianco (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC0)",
  },
  {
    id: "ristrutturazione-spazio-bagno",
    title: "Rifacimento bagno completo",
    caption:
      "Composizione bagno con rubinetteria a parete, lavabo da appoggio e sanitari.",
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Bagno ristrutturato con lavabo rettangolare, rubinetteria a parete e sanitari (foto illustrativa di settore)",
    license: "Immagine illustrativa di settore (CC BY)",
  },
];
