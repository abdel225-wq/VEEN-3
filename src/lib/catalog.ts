// VeenMediq Product Catalog - MVP Products
// "Echte specs" - concrete, verifiable product specifications

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductDownload {
  label: string;
  href: string;
}

export interface Product {
  slug: string;
  title: string;
  tag: string;
  audience: ("B2B" | "B2C")[];
  category: string;
  short: string;
  description?: string;
  image: string;
  specs: ProductSpec[];
  cleaning: string[];
  downloads: ProductDownload[];
  features?: string[];
  applications?: string[];
}

export const categoryLabels: Record<string, string> = {
  "bed-bescherming": "Bedbescherming",
  "lf-transfer": "Low Friction & Transfer",
  "kussens-positionering": "Kussens & Positionering",
  "textiel-hygiene": "Textiel & Hygiëne",
  "zorginrichting": "Zorginrichting",
};

export const products: Product[] = [
  {
    slug: "lf-hoezen-hillrom-ic",
    title: "LF-Hoezen voor Hillrom IC-bedden",
    tag: "Geleverd aan Amsterdam UMC",
    audience: ["B2B"],
    category: "lf-transfer",
    image: "/images/products/lf-hoezen-hillrom.png",
    short: "Low Friction hoezen specifiek voor Hillrom IC-bedden. Recent 150 stuks geleverd aan Amsterdam UMC.",
    description: "Professionele Low Friction hoezen ontworpen voor Hillrom IC-bedden. Ideale oplossing voor veilige transfers en positionering op intensive care afdelingen. Deze hoezen zijn recent geleverd aan Amsterdam UMC locatie AMC.",
    specs: [
      { label: "Type", value: "Low Friction hoes" },
      { label: "Geschikt voor", value: "Hillrom IC-bedden" },
      { label: "Afmetingen", value: "220×98×47 cm" },
      { label: "Optie", value: "UMC-label beschikbaar" },
      { label: "Laatste levering", value: "150 stuks aan Amsterdam UMC" },
    ],
    cleaning: [
      "Reinigbaar conform ziekenhuisprotocol",
      "Geschikt voor desinfectie",
      "Thermische desinfectie mogelijk",
    ],
    downloads: [
      { label: "Productspecificaties", href: "/downloads/specs-lf-hoezen-hillrom.pdf" },
      { label: "Reinigingsinstructies", href: "/downloads/reiniging-lf-hoezen.pdf" },
    ],
    features: [
      "Specifiek voor Hillrom IC-bedden",
      "Veilige transfers met minimale inspanning",
      "Bewezen inzet bij Amsterdam UMC",
      "UMC-label optie voor identificatie",
    ],
    applications: ["IC-afdelingen", "Academische ziekenhuizen", "Intensive Care"],
  },
  {
    slug: "bedhekhoes-evario",
    title: "Bedhekhoes (Evario)",
    tag: "B2B",
    audience: ["B2B"],
    category: "bed-bescherming",
    image: "/images/products/bedhekhoes-evario.png",
    short: "Bedhekbescherming voor zorginstellingen: comfort, veiligheid en afwerking.",
    description: "Professionele bedhekhoes ontwikkeld voor intensieve zorgomgevingen. De Evario-lijn combineert duurzaamheid met comfort voor patiënten en efficiëntie voor zorgpersoneel.",
    specs: [
      { label: "Toepassing", value: "Bedhek / valpreventie" },
      { label: "Route", value: "Offerte (B2B)" },
      { label: "Levering", value: "Volumelevering mogelijk" },
      { label: "Service", value: "Projectmatige oplevering" },
    ],
    cleaning: [
      "Reiniging volgens protocol (instelling)",
      "Afneembaar met desinfectiemiddel",
      "Geschikt voor thermische desinfectie",
    ],
    downloads: [
      { label: "Datasheet", href: "/downloads/datasheet-bedhek-evario.pdf" },
      { label: "Reinigingsinstructies", href: "/downloads/reiniging-bedhek-evario.pdf" },
    ],
    features: [
      "Bewezen inzet in zorgomgevingen",
      "Bulk/instellingsleveringen mogelijk",
      "Projectservice: montage & oplevering",
    ],
    applications: ["Ziekenhuizen", "Verpleeghuizen", "Revalidatiecentra"],
  },
  {
    slug: "bedhekhoes-universeel",
    title: "Universele bedhekhoes",
    tag: "B2B/B2C",
    audience: ["B2B", "B2C"],
    category: "bed-bescherming",
    image: "/images/products/bedhekhoes-universeel.png",
    short: "Universele bedhekhoes voor bescherming en comfort in zorg en thuis.",
    description: "Veelzijdige bedhekhoes geschikt voor zowel professionele zorgomgevingen als thuissituaties. Universele pasvorm voor de meest voorkomende bedtypes.",
    specs: [
      { label: "Route", value: "Offerte (B2B) / Contact (B2C)" },
      { label: "Pasvorm", value: "Universeel" },
      { label: "Materiaal", value: "Duurzaam textiel" },
    ],
    cleaning: [
      "Afneembaar reinigen",
      "Protocol volgen",
      "Geschikt voor standaard desinfectie",
    ],
    downloads: [
      { label: "Datasheet", href: "/downloads/datasheet-bedhek-universeel.pdf" },
    ],
    features: [
      "Geschikt voor thuiszorg",
      "Eenvoudige installatie",
      "Comfortabel en veilig",
    ],
    applications: ["Thuiszorg", "Verzorgingstehuizen", "Particulieren"],
  },
  {
    slug: "lf-transferhoes",
    title: "LF Transferhoes (Low Friction)",
    tag: "LF",
    audience: ["B2B", "B2C"],
    category: "lf-transfer",
    image: "/images/products/lf-transferhoes.png",
    short: "Lage wrijving voor veilige transfers (bed ↔ stoel). Zorg- en thuisinzet.",
    description: "Low Friction transferhoes ontworpen voor veilige en comfortabele patiënttransfers. Vermindert fysieke belasting voor zorgverleners en verhoogt comfort voor patiënten.",
    specs: [
      { label: "Type", value: "Low Friction / IC-hoes" },
      { label: "Gebruik", value: "Transfer & positionering" },
      { label: "Toepassing", value: "Bed ↔ stoel transfers" },
      { label: "Materiaal", value: "Laag-wrijvingscoating" },
    ],
    cleaning: [
      "Reinigbaar conform zorgprotocol",
      "Geschikt voor desinfectie",
      "Onderhoudsinstructies beschikbaar",
    ],
    downloads: [
      { label: "Gebruik & reiniging", href: "/downloads/lf-gebruik-reiniging.pdf" },
      { label: "Datasheet", href: "/downloads/datasheet-lf-transferhoes.pdf" },
    ],
    features: [
      "Vermindert tillast voor zorgverleners",
      "Veilige transfers",
      "Geschikt voor IC en zorgafdelingen",
    ],
    applications: ["IC-afdelingen", "Revalidatie", "Thuiszorg", "Ziekenhuizen"],
  },
  {
    slug: "positioneringskussen-wig",
    title: "Positioneringskussen (wig)",
    tag: "Bestseller",
    audience: ["B2B", "B2C"],
    category: "kussens-positionering",
    image: "/images/products/positioneringskussen-wig.png",
    short: "Ondersteuning en positionering voor comfort en preventie.",
    description: "Ergonomisch positioneringskussen in wigvorm voor optimale ondersteuning en drukverdeling. Essentieel voor preventie en comfort in zowel zorg- als thuissituaties.",
    specs: [
      { label: "Categorie", value: "Positionering" },
      { label: "Vorm", value: "Wig" },
      { label: "Toepassing", value: "Drukpreventie & comfort" },
    ],
    cleaning: [
      "Hoes reinigen volgens protocol",
      "Afneembaar met desinfectiemiddel",
    ],
    downloads: [
      { label: "Datasheet", href: "/downloads/datasheet-wigkussen.pdf" },
    ],
    features: [
      "Ergonomisch ontwerp",
      "Drukverdelend",
      "Geschikt voor langdurig gebruik",
    ],
    applications: ["Decubituspreventie", "Comfort positionering", "Thuiszorg"],
  },
  {
    slug: "zitkussen-ad-anti-decubitus",
    title: "AD zitkussen (anti-decubitus)",
    tag: "AD",
    audience: ["B2B", "B2C"],
    category: "kussens-positionering",
    image: "/images/products/zitkussen-ad.png",
    short: "Drukverdeling voor zitcomfort en preventie (zorg & thuis).",
    description: "Anti-decubitus zitkussen met geavanceerde drukverdeling voor preventie van doorligwonden. Geschikt voor zowel professionele zorgomgevingen als thuissituaties.",
    specs: [
      { label: "Categorie", value: "Anti-decubitus zitkussens" },
      { label: "Toepassing", value: "Drukpreventie bij zitten" },
      { label: "Materiaal", value: "Drukverdelend schuim" },
    ],
    cleaning: [
      "Reiniging volgens protocol",
      "Beschermhoes aanbevolen",
      "Geschikt voor desinfectie",
    ],
    downloads: [
      { label: "Datasheet", href: "/downloads/datasheet-ad-zitkussen.pdf" },
      { label: "Gebruiksinstructies", href: "/downloads/gebruik-ad-zitkussen.pdf" },
    ],
    features: [
      "Effectieve drukverdeling",
      "Langdurig comfort",
      "Preventief en therapeutisch",
    ],
    applications: ["Kantoor/stoel", "Rolstoelen", "Thuiszorg", "Verzorgingstehuizen"],
  },
  {
    slug: "hoofdkussen-afwasbaar-60x70",
    title: "Afwasbaar hoofdkussen 60×70 (blauw)",
    tag: "Hygiëne",
    audience: ["B2B", "B2C"],
    category: "kussens-positionering",
    image: "/images/products/hoofdkussen-afwasbaar.png",
    short: "Hygiënisch, afwasbaar en comfortabel — ontworpen voor zorgomgevingen.",
    description: "Professioneel afwasbaar hoofdkussen met optimale hygiëne-eigenschappen. Speciaal ontwikkeld voor zorginstellingen waar hygiëne en comfort essentieel zijn.",
    specs: [
      { label: "Afmeting", value: "60×70 cm" },
      { label: "Eigenschappen", value: "Afwasbaar, stil, zorgproof" },
      { label: "Materiaal", value: "PU-coating (tijk), vlamvertragend (waar van toepassing)" },
      { label: "Vrij van", value: "PVC- & latexvrij (waar van toepassing)" },
      { label: "Hygiëne", value: "Allergeen- en bacteriedicht" },
      { label: "Geluid", value: "Kraakt niet / stil" },
    ],
    cleaning: [
      "Natte desinfectie / doek (volgens protocol)",
      "Hygiëne-instructies volgen",
      "Geschikt voor thermische desinfectie",
    ],
    downloads: [
      { label: "Specificaties", href: "/downloads/specs-hoofdkussen-60x70.pdf" },
      { label: "Reinigingsprotocol", href: "/downloads/reiniging-hoofdkussen.pdf" },
    ],
    features: [
      "Geleverd aan zorginstellingen",
      "Maximale hygiëne",
      "Comfortabel en stil",
      "Vlamvertragend (waar van toepassing)",
    ],
    applications: ["Ziekenhuizen", "Verpleeghuizen", "Thuiszorg", "Revalidatiecentra"],
  },
  {
    slug: "matrasbeschermer-waterdicht",
    title: "Matrasbeschermer (waterdicht/hygiëne)",
    tag: "Protect",
    audience: ["B2B", "B2C"],
    category: "textiel-hygiene",
    image: "/images/products/matrasbeschermer.png",
    short: "Bescherming voor hygiëne en levensduur van matrassen.",
    description: "Waterdichte matrasbeschermer voor optimale hygiëne en verlenging van matraslevensduur. Geschikt voor zowel zorginstellingen als thuissituaties.",
    specs: [
      { label: "Categorie", value: "Beschermhoezen" },
      { label: "Eigenschap", value: "Waterdicht" },
      { label: "Toepassing", value: "Matrasbescherming" },
    ],
    cleaning: [
      "Reinigbaar conform instructie",
      "Geschikt voor wassing",
      "Sneldrogend",
    ],
    downloads: [
      { label: "Datasheet", href: "/downloads/datasheet-matrasbeschermer.pdf" },
    ],
    features: [
      "Waterdichte barrière",
      "Verlengt matraslevensduur",
      "Hygiënisch",
    ],
    applications: ["Zorginstellingen", "Thuiszorg", "Incontinentiezorg"],
  },
  {
    slug: "ad-matrassenkast-opslag",
    title: "AD-matrassenkast / opslagoplossing",
    tag: "Project",
    audience: ["B2B"],
    category: "zorginrichting",
    image: "/images/products/ad-matrassenkast.png",
    short: "Opslag & logistiek voor hulpmiddelen. Montage en oplevering mogelijk.",
    description: "Professionele opslagoplossing voor anti-decubitus matrassen en hulpmiddelen. Complete projectmatige aanpak met montage en oplevering door ons team.",
    specs: [
      { label: "Route", value: "Project/offerte (B2B)" },
      { label: "Service", value: "Montage & installatie mogelijk" },
      { label: "Type", value: "Oplossing op maat" },
      { label: "Levering", value: "Projectmatig" },
    ],
    cleaning: [
      "Onderhoud conform facilitaire richtlijnen",
      "Gemakkelijk schoon te maken",
    ],
    downloads: [
      { label: "Projectsheet", href: "/downloads/projectsheet-ad-kast.pdf" },
      { label: "Offerte template", href: "/downloads/offerte-template-ad-kast.pdf" },
    ],
    features: [
      "Projectservice: montage & oplevering",
      "Maatwerk mogelijk",
      "Logistieke optimalisatie",
    ],
    applications: ["Ziekenhuizen", "Verpleeghuizen", "Revalidatiecentra", "Hulpmiddelenmagazijnen"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductsByAudience(audience: "B2B" | "B2C"): Product[] {
  return products.filter((p) => p.audience.includes(audience));
}

export function getAllCategories(): string[] {
  return [...new Set(products.map((p) => p.category))];
}

// Downloads for Supplier Dossier
export interface Download {
  label: string;
  href: string;
  category: string;
  description?: string;
}

export const supplierDownloads: Download[] = [
  {
    label: "Leveranciersprofiel",
    href: "/downloads/leveranciersprofiel.pdf",
    category: "Algemeen",
    description: "KvK-gegevens, contact en levercapaciteit van VeenMediq",
  },
  {
    label: "Kwaliteit & Materialen",
    href: "/downloads/kwaliteit-materialen.pdf",
    category: "Kwaliteit",
    description: "Overzicht van materialen en kwaliteitsnormen",
  },
  {
    label: "Reiniging & Onderhoud",
    href: "/downloads/reiniging-onderhoud.pdf",
    category: "Onderhoud",
    description: "Algemene reinigings- en onderhoudsinstructies",
  },
  {
    label: "Offerte template",
    href: "/downloads/offerte-template.pdf",
    category: "Inkoop",
    description: "Template voor offerteaanvragen",
  },
  {
    label: "Productcatalogus",
    href: "/downloads/productcatalogus.pdf",
    category: "Algemeen",
    description: "Complete productcatalogus (PDF)",
  },
];
