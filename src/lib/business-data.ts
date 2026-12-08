export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  scope: string[];
  icon: "droplets" | "waves" | "bath" | "panel" | "flame" | "hammer";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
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
  existingPageUrl: "https://sites.google.com/view/ezzaaririparazioni/home-page",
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

export const SERVICES: ServiceItem[] = [
  {
    id: "ricerca-perdite",
    index: "01",
    title: "Ricerca perdite",
    summary:
      "Individuazione e riparazione di perdite d'acqua su tubazioni, raccordi, rubinetteria e impianti domestici.",
    scope: ["Perdite su tubazioni e giunti", "Controllo linee acqua e scarichi"],
    icon: "droplets",
  },
  {
    id: "disostruzione-intasamenti",
    index: "02",
    title: "Disostruzione e rimozione intasamenti",
    summary:
      "Interventi mirati per liberare scarichi ostruiti di lavandini, docce, sanitari e linee di deflusso domestiche.",
    scope: ["Scarichi cucina e bagno", "Rimozione ostruzioni e ripristino deflusso"],
    icon: "waves",
  },
  {
    id: "montaggio-sanitari",
    index: "03",
    title: "Montaggio sanitari",
    summary:
      "Installazione, sostituzione e collegamento di lavabi, WC, bidet e rubinetteria con posa ordinata e verifica tenuta.",
    scope: ["Posa e sostituzione sanitari", "Collegamento rubinetteria e sifoni"],
    icon: "bath",
  },
  {
    id: "installazione-box-doccia",
    index: "04",
    title: "Installazione box doccia",
    summary:
      "Montaggio di box doccia, piatti doccia e accessori con particolare cura per allineamento, tenuta e sigillatura.",
    scope: ["Montaggio cabine e pareti doccia", "Sigillatura e controllo scarico"],
    icon: "panel",
  },
  {
    id: "boiler-condizionatori-impianti",
    index: "05",
    title: "Boiler, condizionatori e impianti",
    summary:
      "Installazione e gestione di boiler, condizionatori, impianti idraulici e realizzazione di nuove linee idrauliche.",
    scope: ["Boiler e condizionatori", "Impianti idraulici e nuove linee"],
    icon: "flame",
  },
  {
    id: "ristrutturazione-bagno",
    index: "06",
    title: "Ristrutturazione bagno",
    summary:
      "Rifacimento completo del bagno: adeguamento dell'impianto idraulico, nuove linee, posa sanitari e box doccia.",
    scope: ["Impianto idraulico completo", "Posa sanitari, rubinetti e box doccia"],
    icon: "hammer",
  },
];

export const WHY_CONTACT_POINTS = [
  {
    step: "01",
    title: "Descrivi chiaramente il problema",
    description:
      "Indicare fin da subito il tipo di guasto o il lavoro da svolgere permette di inquadrare correttamente la situazione e valutare l'intervento necessario.",
  },
  {
    step: "02",
    title: "Contatto diretto con il professionista",
    description:
      "Chiamando o scrivendo entri in contatto direttamente con Abdellatif Ezzaari, senza centralini o passaggi intermedi.",
  },
  {
    step: "03",
    title: "Informazioni e preventivi chiari",
    description:
      "Puoi richiedere informazioni sui lavori idraulici disponibili a Ferrara e dintorni e concordare un preventivo prima di procedere.",
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "riparazioni-idrauliche",
    title: "Riparazioni idrauliche",
    category: "Immagine illustrativa",
    caption:
      "Interventi su raccordi, tubazioni e giunzioni per il ripristino della tenuta idraulica.",
    imageSrc: "/images/gallery-repair.jpg",
    imageAlt:
      "Chiavi giratubi e tagliatubi su una tubazione metallica durante un intervento idraulico (foto illustrativa del settore)",
    licenseNote: "Foto illustrativa del settore (CC BY)",
  },
  {
    id: "installazioni-impianti",
    title: "Installazioni e impianti",
    category: "Immagine illustrativa",
    caption:
      "Manutenzione, regolazione e predisposizione di impianti idraulici, boiler e nuove linee.",
    imageSrc: "/images/gallery-heating.jpg",
    imageAlt:
      "Dettaglio delle mani di un tecnico che utilizza una chiave in ottone su un impianto termoidraulico (foto illustrativa del settore)",
    licenseNote: "Foto illustrativa del settore (CC BY)",
  },
  {
    id: "sanitari-rubinetteria",
    title: "Sanitari e rubinetteria",
    category: "Immagine illustrativa",
    caption:
      "Montaggio e collegamento di lavabi, sanitari e miscelatori con verifica del deflusso.",
    imageSrc: "/images/gallery-sanitari.jpg",
    imageAlt:
      "Miscelatore moderno in acciaio spazzolato su lavabo in ceramica bianca (foto illustrativa del settore)",
    licenseNote: "Foto illustrativa del settore (CC0)",
  },
  {
    id: "box-doccia",
    title: "Box doccia",
    category: "Immagine illustrativa",
    caption:
      "Installazione di box doccia in vetro e sanitari per un bagno funzionale e ordinato.",
    imageSrc: "/images/gallery-bathroom.webp",
    imageAlt:
      "Bagno moderno con box doccia in vetro e vasca freestanding (foto illustrativa del settore)",
    licenseNote: "Foto illustrativa del settore (CC0)",
  },
  {
    id: "lavori-in-bagno",
    title: "Lavori in bagno",
    category: "Immagine illustrativa",
    caption:
      "Rifacimento completo degli spazi bagno con posa sanitari, rubinetteria e linee idrauliche.",
    imageSrc: "/images/gallery-shower.jpg",
    imageAlt:
      "Interno di bagno ristrutturato con lavabo da appoggio, rubinetteria a parete e sanitari (foto illustrativa del settore)",
    licenseNote: "Foto illustrativa del settore (CC BY)",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Servizi", href: "/#servizi" },
  { label: "Chi siamo", href: "/#chi-siamo" },
  { label: "Contatti", href: "/#contatti" },
] as const;
