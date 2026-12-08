export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  licenseNote: string;
}

export const BUSINESS = {
  name: "Ezzaari Riparazioni",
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
} as const;

export const PUBLISHED_SERVICES_LIST = [
  "Ricerca perdite",
  "Rimozione intasamenti",
  "Montaggio sanitari",
  "Montaggio box doccia",
  "Condizionatori",
  "Boiler",
  "Impianti idraulici",
  "Nuove linee idrauliche",
  "Ristrutturazione completa del bagno",
] as const;

export const REPAIR_AND_SYSTEM_SERVICES: ServiceItem[] = [
  {
    id: "ricerca-perdite",
    title: "Ricerca perdite",
    description:
      "Individuazione e riparazione di perdite d'acqua su tubazioni, giunti, rubinetteria e scarichi domestici.",
  },
  {
    id: "disostruzione-intasamenti",
    title: "Disostruzione e rimozione intasamenti",
    description:
      "Interventi per liberare scarichi ostruiti di lavandini, docce, sanitari e linee di deflusso.",
  },
  {
    id: "boiler-impianti",
    title: "Boiler e impianti",
    description:
      "Installazione e gestione di boiler, condizionatori, impianti idraulici e nuove linee idrauliche.",
  },
];

export const BATHROOM_SERVICES: ServiceItem[] = [
  {
    id: "montaggio-sanitari",
    title: "Montaggio sanitari",
    description:
      "Posa, sostituzione e collegamento di lavabi, WC, bidet e rubinetteria con controllo della tenuta.",
  },
  {
    id: "installazione-box-doccia",
    title: "Installazione box doccia",
    description:
      "Montaggio di box doccia, pareti in vetro e piatti doccia con attenzione a sigillature e scarico.",
  },
  {
    id: "ristrutturazione-bagno",
    title: "Ristrutturazione bagno",
    description:
      "Rifacimento completo del bagno: adeguamento dell'impianto idraulico, nuove linee, posa sanitari e box doccia.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "bagno-box-doccia",
    title: "Box doccia e ambiente bagno",
    caption:
      "Ambiente bagno contemporaneo con cabina doccia in vetro e sanitari coordinati.",
    imageSrc: "/images/gallery-bathroom.webp",
    imageAlt:
      "Bagno moderno luminoso con box doccia in vetro e vasca freestanding (immagine illustrativa del settore)",
    licenseNote: "Immagine illustrativa di settore (CC0)",
  },
  {
    id: "boiler-collegamenti",
    title: "Boiler e collegamenti idraulici",
    caption:
      "Installazione a parete con collegamenti idraulici, raccordi flessibili e valvola di intercettazione.",
    imageSrc: "/images/boiler-installation.jpg",
    imageAlt:
      "Scaldabagno murale aperto con serpentina in rame e flessibili di collegamento (immagine illustrativa del settore)",
    licenseNote: "Immagine illustrativa di settore (CC BY)",
  },
  {
    id: "sanitari-rubinetteria",
    title: "Sanitari e rubinetteria",
    caption:
      "Montaggio di miscelatori e lavabi in ceramica con verifica di pressione e deflusso.",
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore in acciaio spazzolato con acqua corrente su lavabo bianco (immagine illustrativa del settore)",
    licenseNote: "Immagine illustrativa di settore (CC0)",
  },
  {
    id: "manutenzione-impianti",
    title: "Controllo impianti",
    caption:
      "Interventi di regolazione e manutenzione su valvole e componenti termoidraulici.",
    imageSrc: "/images/gallery-heating.jpg",
    imageAlt:
      "Mani di un tecnico durante la regolazione di una valvola su un radiatore bianco (immagine illustrativa del settore)",
    licenseNote: "Immagine illustrativa di settore (CC BY)",
  },
  {
    id: "ristrutturazione-bagno",
    title: "Ristrutturazione bagno",
    caption:
      "Rifacimento completo con rubinetteria a parete, lavabo d'appoggio e posa sanitari.",
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Bagno ristrutturato con lavabo rettangolare, rubinetto a parete e WC (immagine illustrativa del settore)",
    licenseNote: "Immagine illustrativa di settore (CC BY)",
  },
];

export const NAV_LINKS = [
  { label: "Servizi", href: "/#servizi" },
  { label: "Chi siamo", href: "/#chi-siamo" },
  { label: "Galleria", href: "/#galleria" },
  { label: "Contatti", href: "/#contatti" },
] as const;
