import type { Locale } from "@/i18n/routing";
import { NEWSLETTER_SUBSCRIBE_URL } from "@/lib/newsletter";

// ─── Types ─────────────────────────────────────────────────────────────────

export type ClientTypeKey =
  | "grande-entreprise"
  | "pme"
  | "association"
  | "ess"
  | "institutionnel"
  | "groupement"
  | "independant";

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | null;
export type Year = number | null;

/**
 * Catégories orientées bénéfice, jamais techno : un prospect froid cherche
 * « un site » ou « une app », pas « du Headless ». La techno reste expliquée
 * dans l'arbitrage de chaque fiche.
 */
export type FamilleKey = "sites-institutionnels" | "app-web-mobile" | "automatisations";

/** Ordre canonique des familles dans la liste ; une famille sans cas publié est masquée. */
export const FAMILLE_ORDER: FamilleKey[] = [
  "sites-institutionnels",
  "app-web-mobile",
  "automatisations",
];

/**
 * Onglets de la liste /etudes-de-cas (demande d'Agathe, 2026-11-21) : plus
 * d'onglet « Tous », et les sites se classent par offre vendue (ADR-047),
 * Refonte ou Vitrine évolutive. Les deux autres familles gardent leur onglet.
 * `famille` reste la donnée de la fiche (CTA, gabarit) : l'onglet s'en déduit.
 */
export type OngletKey = "refonte" | "vitrine-evolutive" | "app-web-mobile" | "automatisations";

/**
 * Ordre des onglets affichés ; un onglet sans cas publié est masqué. L'onglet
 * « Automatisations » est retiré de la liste (demande d'Agathe, 2026-11-21) :
 * ses cas gardent leur fiche en ligne, sans carte dans la liste. Pour le
 * rétablir, rajouter "automatisations" ici.
 */
export const ONGLET_ORDER: OngletKey[] = ["vitrine-evolutive", "refonte", "app-web-mobile"];

/**
 * Sites vendus comme Vitrine évolutive, dans l'ordre d'affichage de l'onglet.
 * Tout autre site de la famille « sites-institutionnels » relève de la Refonte.
 */
export const VITRINE_EVOLUTIVE_SLUGS = [
  "hermitage-ecolise",
  "hermitage-sejours",
  "resems",
  "maison-verjus",
  "verdier-rh",
];

export function ongletDe(meta: { slug: string; famille: FamilleKey }): OngletKey {
  if (meta.famille !== "sites-institutionnels") return meta.famille;
  return VITRINE_EVOLUTIVE_SLUGS.includes(meta.slug) ? "vitrine-evolutive" : "refonte";
}

/**
 * Cas retirés de la liste (demande d'Agathe, 2026-10-27) ; leurs fiches restent
 * en ligne. Déclarés ici, et non plus dans le composant client de la grille,
 * pour que la page serveur lise la même liste (schéma CollectionPage).
 */
export const SLUGS_HORS_LISTE = ["comme-des-fous", "comme-des-fous-jeux"];

/**
 * Vrai si le cas a une carte dans la liste /etudes-de-cas : son onglet est
 * affiché (ONGLET_ORDER) et il n'est pas retiré de la liste. Le schéma
 * CollectionPage de la page ne déclare que ces cas : il ne liste rien que la
 * grille ne montre.
 */
export function dansLaListe(meta: { slug: string; famille: FamilleKey }): boolean {
  return ONGLET_ORDER.includes(ongletDe(meta)) && !SLUGS_HORS_LISTE.includes(meta.slug);
}

export type OffreConstructionKey = "wordpress" | "headless" | "plateforme" | "composant";

export type OffreConseilKey =
  | "selecteur-techno"
  | "architecture-ia"
  | "pack-ia"
  | "direction-technique";

export type StatutKey = "publie" | "brouillon";

/** Délai de réalisation normalisé, locale-agnostique — affiché via formatDelai. */
export type Delai =
  | { value: number; unit: "jours" | "semaines" | "mois" }
  | { depuis: number };

export interface CaseStudyMeta {
  id: string;
  slug: string;
  /** Une seule famille par cas — pilote les onglets et compteurs de la liste. */
  famille: FamilleKey;
  /** Un brouillon n'est jamais rendu : ni liste, ni fiche, ni sitemap, ni flux. */
  statut: StatutKey;
  /** Rang dans la vue par défaut de la liste ; null = absent de cette vue. */
  featured: number | null;
  offreConstruction: OffreConstructionKey | null;
  offreConseil: OffreConseilKey | null;
  /** Affiché tel quel (ex. « à partir de 4 000 € »), jamais calculé ; null = masqué. */
  budgetIndicatif: string | null;
  /** null = non communiqué (brouillons en attente de données) : la durée est masquée. */
  delai: Delai | null;
  /** Identifiant commun aux fiches d'un même client (ex. "hermitage"). */
  clientId: string | null;
  /** Variante optimisée pour la carte de liste ; fallback sur galleryUrl. */
  cardImageUrl?: string;
  /** Site de démonstration (pas un projet client). */
  isDemo?: boolean;
  clientType: ClientTypeKey;
  clientName: string;
  imageUrl: string;
  galleryUrl: string;
  date: { month: Month; year: Year };
  technologies: string[];
  website?: string;
  youtubeVideoId?: string;
  youtubeIsShort?: boolean;
}

export interface CaseStudyContent {
  title: string;
  /** Titre de référencement (<title>), quand il diffère du titre affiché. */
  seoTitle?: string;
  description: string;
  detailedDescription: string;
  objectives: string[];
  results: string[];
  /**
   * L'arbitrage technologique — ce qui transforme une fiche portfolio en preuve
   * de conseil : quelles options étaient sur la table, laquelle a été retenue
   * et pourquoi. À remplir uniquement avec les faits réels du projet (pas de
   * reconstruction a posteriori) ; la section ne s'affiche que si présent.
   */
  arbitrage?: {
    consideredOptions: string[];
    decision: string;
    rationale: string;
  };
  /**
   * « La solution » — section du gabarit automatisation (famille
   * ia-automatisation) : sources surveillées, tri/synthèse par l'agent,
   * lettre de veille envoyée par mail. Affichée uniquement si présente.
   */
  solution?: string;
  testimonial?: {
    content: string;
    author: string;
    position: string;
  };
  galleryAlt: string;
  tags: string[];
  /** Textes de la carte de liste quand ils diffèrent de ceux de la fiche (fallback title/description/galleryAlt). */
  cardTitle?: string;
  cardDescription?: string;
  cardAlt?: string;
}

export interface ResultHighlight {
  value: string;
  label: string;
}

export interface CaseStudy extends CaseStudyMeta, CaseStudyContent {
  gallery: { url: string; alt: string };
}

// ─── Locale-agnostic meta ──────────────────────────────────────────────────

const META: CaseStudyMeta[] = [
  {
    id: "31",
    slug: "resems",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    // Landing page : aucune clé de l'enum ne la décrit (« plateforme » afficherait
    // « plateforme métier sur-mesure »). null masque le chemin de décision.
    // TODO(Agathe): clé « landing » vers /landing-evolutive à créer (propagation ADR-047) ?
    offreConstruction: null,
    offreConseil: null,
    budgetIndicatif: null,
    delai: null, // TODO(Agathe): durée de réalisation
    clientId: null,
    // Réseau d'établissements en phase pilote, forme juridique non relevée. TODO(Agathe): confirmer
    clientType: "groupement",
    clientName: "R.E.S.E.M.S.",
    imageUrl: "", // TODO(Agathe): logo du réseau si souhaité
    // Capture fournie par Agathe le 21/11/2026 (héros de la landing).
    galleryUrl: "/img/desktop-screen-resems.jpg",
    cardImageUrl: "/img/desktop-screen-resems.webp",
    // Premier déploiement Vercel de la landing : 22/10/2026.
    date: { month: 10, year: 2026 },
    technologies: ["HTML", "CSS", "Animations au défilement", "Vercel"],
    // Pas de `website` : au 21/11/2026, resems.fr sert encore la page précédente
    // du réseau, pas cette landing. TODO(Agathe): renseigner l'adresse publique.
    youtubeVideoId: "hevPaiG4DHU",
  },
  {
    id: "32",
    slug: "maison-verjus",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    // Vitrine d'une page : aucune clé de l'enum ne la décrit, null masque le chemin
    // de décision. TODO(Agathe): clé « landing » vers /landing-evolutive (ADR-047) ?
    offreConstruction: null,
    offreConseil: null,
    budgetIndicatif: null,
    delai: null, // TODO(Agathe): durée de réalisation
    clientId: null,
    // Restaurant fictif (profil du 24/10/2026) : démonstration, pas un projet client.
    isDemo: true,
    clientType: "pme",
    clientName: "Maison Verjus",
    imageUrl: "",
    // Capture fournie par Agathe le 21/11/2026 (héros de la vitrine).
    galleryUrl: "/img/desktop-screen-maison-verjus.jpg",
    cardImageUrl: "/img/desktop-screen-maison-verjus.webp",
    // Publication du modèle « Glass » dans La Petite Vitrine : 25/10/2026.
    date: { month: 10, year: 2026 },
    technologies: ["HTML", "CSS", "JavaScript", "La Petite Vitrine"],
    // Pas de `website` : lien retiré à la demande d'Agathe (2026-11-21).
    youtubeVideoId: "dCu-1sNurkU",
  },
  {
    id: "33",
    slug: "verdier-rh",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    // Même remarque que maison-verjus. TODO(Agathe): clé « landing » (ADR-047) ?
    offreConstruction: null,
    offreConseil: null,
    budgetIndicatif: null,
    delai: null, // TODO(Agathe): durée de réalisation
    clientId: null,
    // Formatrice fictive (profil du 19/10/2026) : démonstration, pas un projet client.
    isDemo: true,
    clientType: "independant",
    clientName: "Verdier RH",
    imageUrl: "",
    // Capture fournie par Agathe le 21/11/2026 (héros du site).
    galleryUrl: "/img/desktop-screen-verdier-rh.jpg",
    cardImageUrl: "/img/desktop-screen-verdier-rh.webp",
    // Entrée du modèle dans le dépôt La Petite Vitrine : octobre 2026.
    date: { month: 10, year: 2026 },
    technologies: ["HTML", "CSS", "JavaScript", "La Petite Vitrine"],
    // Pas de `website` : lien retiré à la demande d'Agathe (2026-11-21).
    youtubeVideoId: "aUusbe8_vWE",
  },
  {
    id: "30",
    slug: "newsletter-veille-ia",
    famille: "automatisations",
    // Retirée de la vitrine à la demande d'Agathe (2026-10-27) : brouillon.
    statut: "brouillon",
    featured: null,
    offreConstruction: null,
    // Porte d'entrée gratuite, pas une offre vendue : aucun lien d'offre conseil.
    offreConseil: null,
    budgetIndicatif: null,
    // Première édition le 18/05/2026 ; publication en continu.
    delai: { depuis: 2026 },
    clientId: null,
    // Produit interne Next Impact, même choix que signaux-faibles. TODO(Agathe): confirmer
    clientType: "independant",
    clientName: "Quelle techno pour mon site web à l'heure de l'IA ?",
    // TODO(Agathe): bannière d'édition à fournir (logo provisoire Next Impact)
    imageUrl: "/img/logo-next-impact-bleu.png",
    // TODO(Agathe): bannière d'édition à fournir (visuel neutre provisoire)
    galleryUrl: "/img/about-code.jpg",
    date: { month: 5, year: 2026 },
    technologies: ["Claude", "Notion", "Substack", "LinkedIn", "HTML"],
    website: NEWSLETTER_SUBSCRIBE_URL,
  },
  {
    id: "29",
    slug: "signaux-faibles",
    famille: "automatisations",
    statut: "publie",
    featured: null,
    offreConstruction: null,
    // Outil d'appui au conseil (décision du 2026-09-26) : pas une offre vendue
    // seule, le lien d'offre passe par l'accompagnement de direction technique.
    offreConseil: "direction-technique",
    budgetIndicatif: null,
    // Du premier commit (09/09/2026) au dernier (26/09/2026) du portail, 82 commits.
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    // Produit interne Next Impact : l'enum n'a pas de type « interne » ;
    // « independant » est le plus neutre (studio solo). TODO(Agathe): confirmer
    clientType: "independant",
    clientName: "Signaux Faibles",
    imageUrl: "/img/logo-signaux-faibles.png",
    // Vignette de la vidéo YouTube zxK3PjpilpU (vue d'ensemble de l'espace client).
    galleryUrl: "/img/desktop-screen-signaux-faibles.jpg",
    date: { month: 9, year: 2026 },
    technologies: [
      "Claude Cowork",
      "Notion",
      "Next.js",
      "Tailwind CSS",
      "Vercel",
      "PWA",
      "Google Workspace",
    ],
    youtubeVideoId: "zxK3PjpilpU",
  },
  {
    id: "28",
    slug: "hermitage-sejours",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "plateforme", // aligné sur hermitage-ecolise (one-page Next.js). TODO(Agathe): confirmer
    offreConseil: null,
    budgetIndicatif: null,
    delai: null, // TODO(Agathe): durée de réalisation
    clientId: "hermitage",
    clientType: "ess",
    clientName: "Tiers Lieu L'Hermitage",
    imageUrl: "/img/logo-hermitage.webp",
    // Capture existante (commit « landings », 23/05/2026) : montre une version antérieure du héros.
    // TODO(Agathe): remplacer par une capture du héros vidéo actuel si souhaité.
    galleryUrl: "/img/desktop-screen-sejours-hermitage.jpg",
    cardImageUrl: "/img/desktop-screen-sejours-hermitage.webp",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de mise en ligne (site en ligne au plus tard en mai 2026)
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    website: "https://sejours.hermitagelelab.com/",
    youtubeVideoId: "SEwUiDnePUM",
  },
  {
    id: "27",
    slug: "aloyse-leledy-becue",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: 3,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: null, // TODO(Agathe): durée de réalisation
    clientId: null,
    clientType: "independant",
    clientName: "Aloyse Leledy-Bécue",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-aloyse-leledy-becue.png",
    cardImageUrl: "/img/desktop-screen-aloyse-leledy-becue.webp",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de mise en ligne (contenus saisis fin juillet 2026)
    technologies: ["WordPress", "Thème bloc sur mesure", "Full Site Editing", "Interactivity API"],
    website: "https://aloyseleledybecue.com/",
    youtubeVideoId: "t1MaHEN2g34",
  },
  {
    id: "24",
    slug: "hermitage-ecolise",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: 6,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 1, unit: "semaines" },
    clientId: "hermitage",
    clientType: "ess",
    clientName: "Tiers Lieu L'Hermitage",
    imageUrl: "/img/logo-hermitage.webp",
    galleryUrl: "/img/desktop_screen_ecolise_hermitage.png",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de mise en ligne
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    website: "https://ecolise.hermitagelelab.com/",
    youtubeVideoId: "xci9bnEGgzg",
  },
  {
    id: "23",
    youtubeVideoId: "chOmQ0W3QX0",
    slug: "reseauteurs",
    famille: "app-web-mobile",
    statut: "publie",
    featured: 1,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "mois" },
    clientId: null,
    clientType: "pme", // TODO(Agathe): confirmer le type de client (pme / independant)
    clientName: "Réseauteurs",
    imageUrl: "",
    galleryUrl: "/img/desktop_screen_reseauteurs.png",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de mise en ligne
    technologies: ["Next.js", "Payload CMS", "TypeScript", "Stripe", "Cartographie OpenStreetMap", "Vercel"],
    website: "https://www.reseauteurs.com",
  },
  {
    id: "22",
    slug: "arguin-marine",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    clientType: "pme",
    clientName: "Arguin Marine",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-arguinmarine.jpg",
    date: { month: 6, year: 2026 },
    technologies: ["WordPress", "Full Site Editing"],
    website: "https://www.arguinmarine.fr",
    youtubeVideoId: "ash0Q83Z9gQ",
  },
  {
    id: "21",
    slug: "la-petite-vitrine",
    famille: "app-web-mobile",
    statut: "publie",
    featured: 2,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "mois" },
    clientId: null,
    clientType: "independant",
    clientName: "La Petite Vitrine",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-lapetitevitrine.jpg",
    date: { month: 6, year: 2026 },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel Blob", "Vercel"],
    website: "https://lapetitevitrine.com",
    youtubeVideoId: "lAtVrN9Xh_8",
  },
  {
    id: "20",
    slug: "peer-to-peer",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 1, unit: "mois" },
    clientId: null,
    clientType: "ess",
    clientName: "Peer to Peer",
    imageUrl: "",
    galleryUrl: "/img/desktop_screen_peertopeer.png",
    date: { month: 6, year: 2026 },
    technologies: ["Next.js", "React", "TypeScript", "Stockage local (navigateur)", "Tailwind CSS", "Vercel"],
    website: "https://peer-to-peer.fr",
    youtubeVideoId: "Z8vLl6sLPiI",
  },
  {
    id: "19",
    slug: "panorama-pub",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 2, unit: "mois" },
    clientId: null,
    clientType: "pme",
    clientName: "Panorama Pub",
    imageUrl: "/img/desktop-screen-panoramapub.png",
    galleryUrl: "/img/desktop-screen-panoramapub.png",
    date: { month: 5, year: 2026 },
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS", "Vercel"],
    website: "https://panorama-pub.com",
    youtubeVideoId: "9fMaBL1amYk",
  },
  {
    id: "17",
    slug: "cafe-citoyen",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: 4,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    clientType: "association",
    clientName: "Café citoyen d'Auger-Saint-Vincent",
    imageUrl: "/img/desktop-screen-cafe-citoyen.png",
    galleryUrl: "/img/desktop-screen-cafe-citoyen.png",
    date: { month: 3, year: 2026 },
    technologies: ["WordPress", "Headless CMS", "Next.js", "Tailwind CSS", "Vercel"],
    website: "https://cafecitoyen.art",
    youtubeVideoId: "8aVVoDFakCY",
  },
  {
    id: "18",
    slug: "hermitage-jeu-de-piste",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "plateforme",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 4, unit: "semaines" },
    clientId: "hermitage",
    clientType: "ess",
    clientName: "Tiers Lieu L'Hermitage",
    imageUrl: "/img/logo-hermitage.webp",
    galleryUrl: "/img/mobile-screen-jeu-de-piste-hermitage.jpg",
    date: { month: 4, year: 2026 },
    technologies: ["Next.js", "PWA", "Géolocalisation", "Persistance locale", "Tailwind CSS", "Vercel"],
    website: "https://jeu-de-piste.hermitagelelab.com/",
    youtubeVideoId: "_kt_wA4zT68",
    youtubeIsShort: true,
  },
  {
    id: "16",
    slug: "comme-des-fous-jeux",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 15, unit: "jours" },
    clientId: "comme-des-fous",
    clientType: "association",
    clientName: "Comme des fous",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-comme-des-fous-jeux.jpg",
    date: { month: 2, year: 2026 },
    technologies: ["WordPress", "Headless CMS", "Next.js", "Tailwind CSS", "Vercel"],
    website: "https://jeux.commedesfous.com",
    youtubeVideoId: "SIj61ECS1Mo",
  },
  {
    id: "15",
    slug: "comme-des-fous",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: 5,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 2, unit: "mois" },
    clientId: "comme-des-fous",
    clientType: "pme",
    clientName: "Comme des fous",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-comme-des-fous.jpg",
    date: { month: 1, year: 2026 },
    technologies: ["WordPress", "Headless CMS", "Next.js", "Tailwind CSS", "Vercel"],
    website: "https://commedesfous.com",
    youtubeVideoId: "6vUSbG6F50w",
  },
  {
    id: "3",
    slug: "next-event",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-next-event.webp",
    isDemo: true,
    clientType: "pme",
    clientName: "Next Event",
    imageUrl: "/img/desktop-screen-next-event.jpg",
    galleryUrl: "/img/desktop-screen-next-event.jpg",
    date: { month: 10, year: 2025 },
    technologies: ["WordPress", "Headless CMS", "Next.js", "Tailwind CSS", "Vercel"],
    website: "https://next-event.fr",
    youtubeVideoId: "I1qi5o31Lnk",
  },
  {
    id: "0",
    slug: "les-etats-generaux-communaux",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 4, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-egc.webp",
    clientType: "association",
    clientName: "Les Etats Généraux Communaux",
    imageUrl: "/img/logo-egc.png",
    galleryUrl: "/img/desktop-screen-egc.png",
    date: { month: 10, year: 2025 },
    technologies: ["WordPress", "Headless CMS", "Next.js", "Tailwind CSS", "Vercel"],
    website: "https://lesetatsgenerauxcommunaux.org",
    youtubeVideoId: "dJIndpLBm7o",
  },
  {
    id: "1",
    slug: "proditec",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 1, unit: "mois" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-proditec.webp",
    clientType: "pme",
    clientName: "Proditec",
    imageUrl: "/img/logo-proditec.webp",
    galleryUrl: "/img/desktop-screen-proditec.jpg",
    date: { month: 5, year: 2025 },
    technologies: ["WordPress", "LiteSpeed", "Polylang", "elementor", "Hostinger"],
    website: "https://proditec.com",
  },
  {
    id: "2",
    slug: "doleances",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 2, unit: "mois" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-lesdoleances.webp",
    clientType: "association",
    clientName: "Association Les Doléances",
    imageUrl: "",
    galleryUrl: "/img/desktop-screen-lesdoleances.jpg",
    date: { month: 5, year: 2025 },
    technologies: ["WordPress", "Next.js", "Tailwind CSS", "Headless CMS", "Vercel"],
    website: "https://lesdoleances.fr",
    youtubeVideoId: "_OjiGiOWJus",
  },
  {
    id: "4",
    slug: "sowee",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 5, unit: "jours" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-sowee.webp",
    clientType: "grande-entreprise",
    clientName: "Sowee",
    imageUrl: "/img/logo-sowee.svg",
    galleryUrl: "/img/desktop-screen-sowee.png",
    date: { month: 11, year: 2023 },
    technologies: [
      "GeneratePress",
      "WordPress",
      "Figma (maquettes)",
      "PHP",
      "GitHub Actions (CI/CD)",
    ],
    website: "https://sowee.fr/conseils",
    youtubeVideoId: "PHImvgHrScE",
  },
  {
    id: "5",
    slug: "salon-de-la-carrosserie",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 15, unit: "jours" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-salondelacarrosserie.webp",
    clientType: "pme",
    clientName: "Salon de la Carrosserie",
    imageUrl: "/img/logo-salondelacarrosserie.webp",
    galleryUrl: "/img/desktop-screen-salondelacarrosserie.jpg",
    date: { month: 2, year: 2024 },
    technologies: ["WordPress", "Elementor Pro", "Ultimate Member"],
    website: "https://salondelacarrosserie.com",
    youtubeVideoId: "s_tyz8ubqSo",
  },
  {
    id: "6",
    slug: "hermitage",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 1, unit: "mois" },
    clientId: "hermitage",
    cardImageUrl: "/img/desktop-screen-hermitage.webp",
    clientType: "ess",
    clientName: "L'Hermitage",
    imageUrl: "/img/logo-hermitage.webp",
    galleryUrl: "/img/desktop-screen-hermitage.jpg",
    date: { month: 1, year: 2025 },
    technologies: ["WordPress", "Elementor Pro", "Optimisation des performances"],
    website: "https://hermitagelelab.com",
  },
  {
    id: "7",
    slug: "erp-services",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 2, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-erp-services.webp",
    clientType: "pme",
    clientName: "ERP Services",
    imageUrl: "/img/logo-erp-services.webp",
    galleryUrl: "/img/desktop-screen-erp-services.jpg",
    date: { month: 7, year: 2024 },
    technologies: ["WordPress", "Elementor Pro", "LiteSpeed Cache"],
  },
  {
    id: "8",
    slug: "senza-nature",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { depuis: 2024 },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-senza-nature.webp",
    clientType: "pme",
    clientName: "Senza Nature",
    imageUrl: "/img/logo-senza-nature.png",
    galleryUrl: "/img/desktop-screen-senza-nature.jpg",
    date: { month: 9, year: 2024 },
    technologies: ["WordPress", "Woocommerce", "LiteSpeed Cache"],
    website: "https://senza-nature.com",
  },
  {
    id: "9",
    slug: "wagner-hamisky",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-wagner-hamisky.webp",
    clientType: "pme",
    clientName: "Wagner Hamisky",
    imageUrl: "/img/logo-wagner-hamisky.jpeg",
    galleryUrl: "/img/desktop-screen-wagner-hamisky.jpg",
    date: { month: 2, year: 2024 },
    technologies: ["WordPress", "Thème custom", "ACF Pro"],
    website: "https://wagner-hamisky.com",
    youtubeVideoId: "Zv7SUqZPo08",
  },
  {
    id: "10",
    slug: "mediatico",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 4, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-mediatico.webp",
    clientType: "ess",
    clientName: "Mediatico",
    imageUrl: "/img/logo-mediatico.png",
    galleryUrl: "/img/desktop-screen-mediatico.jpg",
    date: { month: 12, year: 2024 },
    technologies: ["WordPress", "Gutenberg", "Thème custom"],
    website: "https://mediatico.fr",
    youtubeVideoId: "2RfDio_6oQQ",
  },
  {
    id: "11",
    slug: "infralliance",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    // Refonte de 2026 : WordPress headless + Next.js. La fiche décrivait
    // jusqu'au 2026-11-21 le premier site de 2023 (WordPress + Elementor), que
    // cette refonte remplace à la même adresse.
    offreConstruction: "headless",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 2, unit: "mois" }, // donné par Agathe le 2026-11-21
    clientId: null,
    // Captures du nouveau site (héros « constellation »), générées depuis
    // public/img/desktop-screen-infralliance.png.
    cardImageUrl: "/img/desktop-screen-infralliance.webp",
    clientType: "groupement",
    clientName: "Infralliance",
    imageUrl: "/img/logo-infralliance.png",
    galleryUrl: "/img/desktop-screen-infralliance.jpg",
    date: { month: 11, year: 2026 },
    technologies: [
      "WordPress",
      "Headless CMS",
      "WPGraphQL",
      "Advanced Custom Fields",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    website: "https://infralliance.net",
    youtubeVideoId: "a9Z7fnHIr4U",
  },
  {
    id: "12",
    slug: "connexion-plus",
    famille: "sites-institutionnels",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 4, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-gem-connexion.webp",
    clientType: "ess",
    clientName: "GEM Connexion",
    imageUrl: "/img/logo-connexion-plus.jpg",
    galleryUrl: "/img/desktop-screen-gem-connexion.jpg",
    date: { month: 5, year: 2022 },
    technologies: ["WordPress", "Thème communautaire", "Co-construction par ateliers"],
    website: "https://gem-connexion.fr",
  },
  {
    id: "13",
    slug: "sdevo",
    famille: "app-web-mobile",
    statut: "publie",
    featured: null,
    offreConstruction: "wordpress",
    offreConseil: null,
    budgetIndicatif: null,
    delai: { value: 3, unit: "semaines" },
    clientId: null,
    cardImageUrl: "/img/desktop-screen-sdevo.webp",
    clientType: "institutionnel",
    clientName: "SDEVO",
    imageUrl: "/img/logo-sdevo.png",
    galleryUrl: "/img/desktop-screen-sdevo.png",
    date: { month: 8, year: 2024 },
    technologies: ["WordPress", "PHP", "Plugin custom"],
  },
  // ─── Catégorie « Automatisations » (chantier D — DIRECTIVES-ETUDES-DE-CAS) ────────────
  // Publiées : elles font apparaître l'onglet « Automatisations » dans la liste.
  // Le mécanisme brouillon reste disponible (statut: "brouillon" + includeDrafts).
  {
    id: "25",
    slug: "hermitage-veille",
    famille: "automatisations",
    // Retiré de la vitrine à la demande d'Agathe (2026-10-27) : brouillon.
    statut: "brouillon",
    featured: null,
    offreConstruction: null,
    offreConseil: "pack-ia",
    budgetIndicatif: null,
    delai: null,
    clientId: "hermitage",
    clientType: "ess",
    clientName: "Tiers Lieu L'Hermitage",
    imageUrl: "/img/logo-hermitage.webp",
    galleryUrl: "/img/logo-hermitage.webp",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de réalisation
    technologies: ["Claude Code", "Google Workspace"],
  },
  {
    id: "26",
    slug: "urban-pousses-veille",
    famille: "automatisations",
    // Retiré de la vitrine à la demande d'Agathe (2026-10-27) : brouillon.
    statut: "brouillon",
    featured: null,
    offreConstruction: null,
    offreConseil: "pack-ia",
    budgetIndicatif: null,
    delai: null,
    clientId: "urban-pousses",
    clientType: "pme",
    clientName: "Urban Pousses",
    imageUrl: "/img/logo_urbanpousses.webp",
    galleryUrl: "/img/logo_urbanpousses.webp",
    date: { month: null, year: 2026 }, // TODO(Agathe): mois de réalisation
    technologies: ["Claude Cowork", "Notion"],
  },
];

// ─── French content ────────────────────────────────────────────────────────

const CONTENT_FR: Record<string, CaseStudyContent> = {
  // Faits relevés le 21/11/2026 sur la landing déployée sur Vercel (structure,
  // textes, styles) et sur resems.fr (présentation du réseau). Aucun chiffre de
  // résultat fourni. TODO(Agathe): délai, retours du réseau, citation, adhésions.
  resems: {
    title: "R.E.S.E.M.S. · Une page pour rejoindre un réseau d'échange de séjours",
    // Le titre affiché fait 69 caractères : coupé dans les résultats de recherche.
    seoTitle: "R.E.S.E.M.S. : landing page d'un réseau d'échange de séjours",
    description:
      "Création de la landing page de R.E.S.E.M.S., réseau d'échange de séjours entre établissements médico-sociaux : six photos en bandeau animé, le parcours d'un échange raconté en quatre étapes au fil du défilement, et un appel à rejoindre le groupe pilote.",
    detailedDescription: `R.E.S.E.M.S. est le Réseau d'Échanges de Séjours entre Établissements Médico-Sociaux. Le principe : un établissement met ses locaux à disposition pendant les périodes qu'il choisit, et peut en retour être accueilli chez un partenaire. Les personnes accompagnées partent avec leur groupe de vie et leurs accompagnants, dans un lieu déjà adapté, sans facturation de l'hébergement. Le projet est porté par une éducatrice spécialisée et un ingénieur ; il est en phase pilote en 2026. La page a donc un seul rôle : faire comprendre le principe à un responsable d'établissement et l'amener à rejoindre le groupe pilote.\n\nJ'ai conçu et réalisé une landing page, une grande page unique pensée pour une seule action, construite comme une grille éditoriale : filets noirs, damier de quatre couleurs, titres en Fraunces et texte en Lato. En tête, une barre flottante porte le nom du réseau et un menu de sept entrées. Juste dessous, un bandeau de six photos : une seule s'ouvre en couleur, les autres restent en noir et blanc, et le bandeau avance tout seul toutes les 4,2 secondes. Chaque photo porte un verbe du réseau : découvrir, partager, explorer, accueillir, coopérer, accompagner. Le titre arrive ensuite : « Des séjours adaptés, par l'échange. »\n\nLa suite répond aux questions dans l'ordre où elles se posent. Trois principes d'abord : gratuité et réciprocité, des lieux réellement adaptés, un cadre conventionné. Puis « L'histoire d'un échange, en quatre étapes » : inscription, recherche de partenaires, organisation du séjour, séjour. Cette section se lit au défilement, avec un même exemple pour fil : un IME de Provence cherche un lieu, une MAS du Cantal a des locaux disponibles. La fiche de l'établissement s'affiche, un trait relie les deux lieux, les points à régler apparaissent un à un, puis vient le séjour. Les conditions de participation suivent, avec les établissements concernés (DIME, DITEP, MAS, FAM, FO, foyers de vie, MECS), puis l'appel à rejoindre le groupe pilote et les deux porteurs du projet.\n\nLes contenus viennent du réseau : je les ai resserrés et ordonnés en un seul parcours. Côté technique, la page est servie depuis Vercel ; sa première version a été déployée le 22 octobre 2026. Les animations au défilement reposent sur les fonctions natives du navigateur (CSS), sans bibliothèque d'animation. Là où le navigateur ne les connaît pas, chaque étape s'affiche avec son illustration, sans effet. Les mouvements se coupent pour les visiteurs qui ont demandé à les réduire dans leurs réglages, et le bandeau de photos se resserre sur mobile.`,
    objectives: [
      "Faire comprendre le principe de l'échange de locaux à un responsable d'établissement, en une seule page",
      "Montrer les séjours avant de les expliquer : des photos et des verbes en tête de page",
      "Raconter un échange de bout en bout, de l'inscription au séjour",
      "Répondre aux questions de cadre : gratuité, réciprocité, convention, établissements concernés",
      "Amener le visiteur à rejoindre le groupe pilote",
    ],
    results: [
      "Landing page conçue et réalisée pour le réseau, première version déployée le 22 octobre 2026",
      "Bandeau de six photos en accordéon : une photo en couleur à la fois, relève automatique toutes les 4,2 secondes",
      "Parcours d'un échange en quatre étapes, animé au défilement, avec un exemple suivi de bout en bout",
      "Trois principes, trois conditions de participation et sept types d'établissements concernés, lisibles sans quitter la page",
      "Animations coupées pour les visiteurs qui ont réduit les mouvements, et affichage de repli sans animation là où le navigateur ne les prend pas en charge",
    ],
    galleryAlt:
      "Landing page de R.E.S.E.M.S. : barre flottante, bandeau de six photos dont une en couleur, et titre « Des séjours adaptés, par l'échange. »",
    tags: ["Médico-social", "Réseau d'établissements", "Landing page", "Séjours adaptés"],
    cardTitle: "R.E.S.E.M.S. · Échange de séjours",
    cardDescription:
      "Landing page d'un réseau d'échange de séjours entre établissements médico-sociaux : six photos en bandeau, un échange raconté en quatre étapes.",
    cardAlt:
      "Landing page de R.E.S.E.M.S., réseau d'échange de séjours entre établissements médico-sociaux",
  },
  // Démonstration (restaurant fictif). Faits relevés le 21/11/2026 dans le dépôt
  // lapetitevitrine-front (content/themes/glass-restaurant/fr.json, page du
  // modèle, historique git) et dans le profil fictif du 24/10/2026.
  "maison-verjus": {
    title: "Maison Verjus · Une vitrine de restaurant gastronomique",
    description:
      "Site de démonstration : la vitrine d'un restaurant gastronomique fictif, Maison Verjus. Une vidéo plein cadre, une carte de réservation posée sur l'image, quatre menus, l'univers de la maison et l'accès, sur une seule page.",
    detailedDescription: `Maison Verjus n'existe pas. C'est un restaurant inventé pour cette démonstration : une table deux étoiles installée dans une ancienne minoterie d'Angoulême, 38 couverts, une terrasse sur la Charente. J'ai d'abord établi son profil complet, de l'histoire de la maison aux menus, pour travailler avec des contenus crédibles plutôt qu'avec du faux texte. Un restaurant de ce niveau vend une expérience avant de vendre un repas : sa vitrine doit donner envie de venir, puis conduire à la réservation sans détour.\n\nJ'ai conçu et réalisé une vitrine d'une seule page, sombre et immersive. L'écran d'ouverture est une vidéo plein cadre : une table dressée, une bougie, le nom de la maison en grandes lettres. Juste dessous, une carte de réservation en verre dépoli (le fond reste visible, flouté, derrière le panneau) propose quatre choix : la date, le service, le nombre de convives et le menu, avec le rappel des prix, de 98 € à 245 € par personne. Le menu de navigation tient en cinq entrées : Menus, Table & cave, Maison, Paroles, Accès.\n\nLa suite déroule la maison dans l'ordre d'une visite. L'histoire du lieu et trois repères : 2014, 38 couverts, deux étoiles. Quatre menus, du déjeuner en quatre services au menu « Terroir » en neuf services : chacun affiche son prix et s'ouvre sur ses plats. Trois volets pour l'univers : la table, la cave de 14 000 bouteilles, le potager de 6 000 m² à douze kilomètres. Trois paroles de la maison, puis l'accès : l'adresse, la gare à 1 h 50 de Paris en TGV, les cinq chambres à proximité.\n\nCôté technique, la page est autonome : du HTML, du CSS et un peu de JavaScript, sans framework à charger. Tous les textes, les prix et les images sont lus dans un seul fichier de contenu : changer un menu ou un prix ne demande pas de toucher à la mise en page. La mise en page s'adapte du mobile au grand écran, et les animations se coupent pour les visiteurs qui ont demandé à réduire les mouvements. Cette vitrine sert de démonstration au modèle « Glass » de La Petite Vitrine, où elle est publiée depuis le 25 octobre 2026.`,
    objectives: [
      "Faire ressentir la maison dès l'ouverture : la salle, la lumière, le nom",
      "Mettre la réservation à portée de main dès le premier écran",
      "Présenter les quatre menus avec leurs prix et leurs plats",
      "Raconter ce qui fait la maison : la table, la cave, le potager",
      "Garder des contenus modifiables sans toucher à la mise en page",
    ],
    results: [
      "Vitrine d'une seule page, publiée comme démonstration du modèle « Glass » de La Petite Vitrine le 25 octobre 2026",
      "Vidéo plein cadre à l'ouverture et carte de réservation en quatre champs : date, service, convives, menu",
      "Quatre menus de 98 € à 245 €, trois volets d'univers, trois paroles de la maison",
      "Textes, prix et images lus dans un seul fichier de contenu",
      "Animations coupées pour les visiteurs qui ont réduit les mouvements, mise en page adaptée du mobile au grand écran",
    ],
    galleryAlt:
      "Vitrine de Maison Verjus : table dressée à la bougie en fond, nom de la maison en grandes lettres et carte de réservation en bas d'écran",
    tags: ["Démo", "Restaurant", "Vitrine une page", "La Petite Vitrine"],
    cardTitle: "Maison Verjus · Restaurant gastronomique",
    cardDescription:
      "Démo : la vitrine d'un restaurant gastronomique fictif, avec vidéo plein cadre, réservation dès le premier écran et quatre menus.",
    cardAlt: "Vitrine de démonstration de Maison Verjus, restaurant gastronomique fictif",
  },
  // Démonstration (formatrice fictive). Faits relevés le 21/11/2026 dans le dépôt
  // lapetitevitrine-front (content/themes/brutal-formatrice-rh/fr.json,
  // docs/catalog-sources/brutal-formatrice-rh/source-notes.md) et dans le profil
  // fictif du 19/10/2026.
  "verdier-rh": {
    title: "Verdier RH · Un site à deux entrées pour une formatrice et consultante",
    seoTitle: "Verdier RH : site à deux entrées d'une formatrice RH",
    description:
      "Site de démonstration : la vitrine d'une formatrice et consultante RH fictive, Verdier RH. Deux publics présentés à égalité, six profils qui affichent chacun leur offre, des tarifs filtrables et un formulaire qui se préremplit.",
    detailedDescription: `Verdier RH n'existe pas. C'est un profil inventé pour cette démonstration : Nathalie Verdier, formatrice et consultante RH à Lyon, organisme de formation certifié Qualiopi. Son activité a une particularité fréquente chez les indépendants : elle s'adresse à deux publics qui n'achètent pas la même chose. D'un côté les entreprises, avec des formations, du conseil et des bilans de compétences. De l'autre l'enseignement professionnel, du lycée à l'IUT. Formats, tarifs et financements diffèrent. Un site construit pour un seul public laisse l'autre chercher sa place.\n\nJ'ai conçu et réalisé un site d'une seule page à « double entrée » : les deux publics sont présentés au même niveau, chacun avec trois profils. Un dirigeant de TPE ou de PME sans service RH, un manager nouvellement nommé, un salarié en bilan de compétences ; un lycée professionnel, un CFA, un IUT. Choisir un profil affiche son panneau : ce qui lui est proposé, dans quel format, avec quel financement. Le même choix préremplit le formulaire de contact. Les liens du menu et du pied de page mènent directement au bon public.\n\nLe reste de la page apporte la preuve dans un ordre numéroté, de [01] à [08]. Huit domaines d'expertise, chacun marqué formation, conseil ou les deux. Six prestations avec leur format, leur public et leur tarif hors taxes, filtrables par type. La méthode, avec 70 % du temps consacré à la pratique et une évaluation en trois temps. Quatre références chiffrées et cinq indicateurs qualité avec leurs jauges, signalés comme fictifs. Le parcours et les diplômes, puis le contact. Le style est franc : grandes capitales, bleu marine et corail, numéros de section apparents.\n\nCôté technique, la page est écrite à la main : du HTML, du CSS et un seul script, sans framework. Je l'ai ensuite intégrée à La Petite Vitrine comme modèle « Brutal - Services » : tous les contenus sont lus dans un fichier, les onglets de profils se génèrent depuis la liste des profils, et un public laissé sans profil disparaît de la page. Les onglets se parcourent aux flèches du clavier, le menu mobile se ferme à la touche Échap. Le formulaire de la démonstration vérifie l'e-mail et le consentement, et n'envoie rien.`,
    objectives: [
      "Présenter deux publics au même niveau, sans en reléguer un en bas de page",
      "Permettre à chaque visiteur de se reconnaître dans un profil et de voir aussitôt ce qui le concerne",
      "Afficher l'offre et les tarifs hors taxes, filtrables par type de prestation",
      "Prouver par des références chiffrées et des indicateurs qualité",
      "Préparer la prise de contact : un formulaire prérempli selon le profil choisi",
    ],
    results: [
      "Site d'une seule page en huit sections numérotées, intégré à La Petite Vitrine comme modèle « Brutal - Services »",
      "Deux publics, six profils : choisir un profil affiche son panneau d'offre et préremplit le formulaire",
      "Huit domaines d'expertise et six prestations avec format, public et tarif hors taxes, filtrables par type",
      "Quatre références chiffrées et cinq indicateurs qualité, signalés comme fictifs",
      "Onglets de profils utilisables au clavier, menu mobile refermable à la touche Échap, formulaire de démonstration qui n'envoie rien",
    ],
    galleryAlt:
      "Site de Verdier RH : menu à six entrées, nom en grandes capitales bleu marine, encart « Certifiée Qualiopi » et photo d'un atelier de formation",
    tags: ["Démo", "Formation et conseil", "Vitrine une page", "La Petite Vitrine"],
    cardTitle: "Verdier RH · Formation et conseil",
    cardDescription:
      "Démo : le site d'une formatrice et consultante RH fictive, avec deux publics à égalité, six profils et des tarifs filtrables.",
    cardAlt: "Site de démonstration de Verdier RH, formatrice et consultante RH fictive",
  },
  // Produit interne. Faits relevés sur l'archive Substack publique (14/10/2026),
  // dans lib/newsletter.ts et dans la skill Claude `newsletter-hebdo`.
  // TODO(Agathe): nombre d'abonnés (Substack + LinkedIn) et taux d'ouverture si tu veux les publier.
  "newsletter-veille-ia": {
    title: "Quelle techno pour mon site web à l'heure de l'IA ? · Une newsletter de veille gratuite",
    seoTitle: "Newsletter de veille gratuite : quelle techno pour mon site web à l'heure de l'IA ?",
    description:
      "Une newsletter gratuite qui aide à trancher les choix techniques d'un site à l'heure de l'IA : un focus par semaine, une synthèse par mois. Un agent IA prépare chaque brouillon depuis ma base de veille ; je relis et je publie.",
    detailedDescription: `Une PME qui fait tourner un site WordPress depuis des années reçoit chaque semaine une nouvelle promesse : l'IA construit les sites, tel outil en remplace un autre, telle obligation arrive. La question qu'elle se pose est plus concrète : que faire de son site maintenant, avec quel budget et quel risque ? Les éléments de réponse existent, mais dispersés entre annonces d'éditeurs, articles techniques et textes réglementaires. Je pratique la veille depuis 2012 et je l'ai étudiée (master Veille technologique et innovation, Aix-Marseille) : je voulais en tirer une lecture régulière, gratuite, utile à quelqu'un qui décide sans être technicien.\n\nJ'ai lancé « Quelle techno pour mon site web à l'heure de l'IA ? » sur Substack le 18 mai 2026. Elle est aussi publiée comme newsletter LinkedIn, sous le titre « Quelle techno pour mon site ? ». Le rythme : un focus par semaine, une synthèse par mois. Chaque édition part d'un recadrage, la vraie question n'est pas X, c'est Y : « Faut-il refondre maintenant que l'IA construit les sites ? », « Combien coûte vraiment un site WordPress ? », « La sécurité WordPress devient un flux continu ». Certaines éditions sont déclinées par type de structure.\n\nLa production repose sur un agent Claude dédié, une skill que j'ai écrite pour ce rôle. Il choisit le sujet dans ma base Notion de veille concurrentielle, parmi les briefs datés des 7 à 10 derniers jours, selon quatre critères dans l'ordre : toucher au budget, au risque ou à la durée pour une PME au WordPress existant ; permettre un recadrage ; servir l'offre sans vendre frontalement ; être frais et sourcé, sans aucun chiffre inventé. Il rédige l'article, de 900 à 1 300 mots, selon une mécanique en sept temps, génère la bannière 1920 × 1080 aux couleurs de la charte par un script de rendu HTML, puis dépose un brouillon dans Notion avec ses sources et le second choix écarté. Dernier contrôle avant livraison : est-ce que ça sonne Next Impact ?\n\nLa publication reste un geste humain : je relis chaque brouillon, je l'ajuste et je le publie. Du 18 mai au 13 octobre 2026, l'archive compte 22 éditions et un épisode de podcast. Cette newsletter n'est pas une offre payante : c'est une preuve de méthode, lisible par tous, et une porte d'entrée gratuite. Elle montre en clair comment je lis un signal avant d'en tirer un arbitrage.`,
    objectives: [
      "Aider un décideur non technicien à trancher les choix techniques de son site à l'heure de l'IA",
      "Tenir un rythme régulier : un focus par semaine, une synthèse par mois",
      "Partir de signaux frais et sourcés, sans aucun chiffre inventé",
      "Confier à un agent IA la sélection du sujet, le premier jet et la bannière, en gardant la publication entre des mains humaines",
      "Offrir une porte d'entrée gratuite qui montre la méthode avant toute prestation",
    ],
    results: [
      "22 éditions et 1 épisode de podcast publiés du 18 mai au 13 octobre 2026 (archive Substack relevée le 14 octobre 2026)",
      "Une double diffusion : Substack et newsletter LinkedIn « Quelle techno pour mon site ? »",
      "Des éditions de 900 à 1 300 mots, 4 à 5 minutes de lecture, construites en sept temps",
      "Un sujet retenu parmi les briefs des 7 à 10 derniers jours, livré en brouillon Notion avec ses sources et le second choix écarté",
      "Des éditions générales et des éditions déclinées par type de structure",
    ],
    arbitrage: {
      consideredOptions: [
        "Newsletter écrite entièrement à la main",
        "Contenu généré par IA et publié sans relecture",
        "Revue de liens sans analyse",
        "Agent IA qui sélectionne et rédige un brouillon, relu et publié par un humain",
      ],
      decision:
        "Un agent IA qui choisit le sujet dans ma base de veille, rédige le premier jet et prépare la bannière ; un brouillon que je relis et publie moi-même.",
      rationale:
        "Écrire chaque édition de zéro demande un temps que la régularité ne supporte pas. Publier sans relecture ferait courir le risque d'un chiffre faux ou d'un ton qui n'est pas le mien, sur un support dont la seule valeur est la confiance. Une revue de liens informe sans aider à décider. L'agent fait le tri, la mise en forme et le premier jet ; il ne garde que des faits sourcés et signale le sujet écarté. Je garde ce qui engage : le choix final, la relecture et la publication.",
    },
    solution:
      "L'agent lit la base Notion de veille : des briefs datés, classés par thèmes (WordPress, IA et SEO, réglementaire, techno, conseil et accompagnement, entre autres). Il retient un sujet des 7 à 10 derniers jours selon quatre critères dans l'ordre, rédige l'article en sept temps, génère la bannière 1920 × 1080 par un script de rendu HTML aux couleurs de la charte, puis dépose le tout en brouillon dans Notion, avec les sources et le second choix écarté. Je relis, j'ajuste et je publie sur Substack et sur LinkedIn. Les abonnés reçoivent l'édition par e-mail.",
    // TODO(Agathe): remplacer quand la bannière d'édition sera fournie
    galleryAlt: "Visuel provisoire : arborescence de fichiers de code sur un écran sombre",
    tags: ["IA", "Automatisation", "Veille", "Newsletter"],
    cardTitle: "Newsletter de veille IA · Quelle techno pour mon site ?",
    cardDescription:
      "Une newsletter gratuite, un focus par semaine et une synthèse par mois, préparée par un agent IA depuis ma base de veille, relue et publiée par moi.",
  },
  // Produit interne. Faits relevés dans le dépôt signaux-faibles (README,
  // CLAUDE.md, docs/onboarding-organisation.md, docs/api-veille.md) le 13/10/2026.
  "signaux-faibles": {
    title: "Signaux Faibles · Une veille stratégique hebdomadaire par agents IA",
    seoTitle: "Signaux Faibles : veille stratégique par agents IA",
    description:
      "Une veille stratégique hebdomadaire, cadrée pour chaque organisation, produite par des agents IA et relue par un humain, avec un espace en ligne sans mot de passe. L'outil sur lequel j'appuie mes arbitrages techniques et mes recommandations.",
    detailedDescription: `Une cartographie ponctuelle répond à une question à une date donnée. Un arbitrage technique ou stratégique, lui, se tient dans la durée : il faut savoir quand le contexte qui l'a justifié change. Une fin de financement, un concurrent qui ouvre, une obligation qui tombe, une techno qui perd son support. Ces signaux existent, mais dispersés, et personne n'a le temps de les chercher chaque semaine. J'avais besoin d'une chaîne continue : du signal à l'arbitrage, de l'arbitrage à la décision, de la décision à la roadmap.\n\nJ'ai conçu Signaux Faibles comme cette chaîne. Chaque organisation est cadrée à partir de trois questions : ce qui remplit son carnet, qui signe et ce qui déclenche, ce qui tuerait l'activité à douze mois. Ce cadrage installe deux veilles : l'écosystème, qui suit ce qui s'impose à l'organisation, et la veille concurrentielle, qui compare sa position à d'autres. Une collectivité n'a pas de concurrents commerciaux, elle a des territoires voisins qui captent les mêmes ressources : la veille porte alors le nom qui lui correspond. Chaque axe de la note est scoré à trois niveaux seulement, fort, moyen ou rien à signaler.\n\nLa production repose sur des tâches Claude Cowork planifiées, qui cadrent, rédigent et relisent, puis écrivent dans Notion. Notion sert de back-office unique. Le lecteur, lui, ouvre un espace en ligne développé en Next.js et hébergé sur Vercel : des pages générées à l'avance, qui lisent Notion sans jamais y écrire et sans base de données à maintenir. Sept écrans : la vue d'ensemble, les lettres, les axes, les acteurs suivis d'édition en édition, les recommandations, les archives et le périmètre de la veille. L'accès se fait par un lien personnel, valable douze mois, sans mot de passe. L'espace s'installe comme une application et se relit hors ligne.\n\nJ'ai mis l'effort sur la fiabilité plus que sur la quantité. Tout ce qui est calculable est sorti des consignes données au modèle : dates, numéros d'édition, contrôle de forme. Le modèle garde ce qu'il fait bien : lire, scorer, rédiger. Chaque édition passe avant l'envoi dans le même code que celui qui l'affiche, et ce qui a été vérifié sans rien donner reste distingué d'un fait. La première lettre d'une organisation n'atteint personne avant d'avoir été relue. C'est sur cette veille que s'appuient mes recommandations : une preuve de méthode, pas un produit à part.`,
    objectives: [
      "Relier chaque signal à un arbitrage, une décision et une roadmap, plutôt qu'à un fil d'actualité",
      "Cadrer la veille de chaque organisation sur ce qui remplit son carnet, qui décide et ce qui la menace à douze mois",
      "Garder un humain aux étapes qui engagent : cadrage, première lettre, synthèse envoyée aux clients",
      "Donner à chaque lecteur un accès direct à ses éditions, sans mot de passe et sans jamais exposer les données d'un autre client",
      "Limiter la part du modèle de langage à ce qu'il fait bien : lire, scorer, rédiger",
    ],
    results: [
      "Dispositif conçu et livré en 3 semaines, du 9 au 26 septembre 2026, en 82 commits",
      "Deux veilles par organisation, l'écosystème et la position concurrentielle, chaque axe scoré à trois niveaux",
      "Un espace en ligne de 7 écrans, sans mot de passe, cloisonné par organisation, installable et lisible hors ligne",
      "Une organisation équipée en sept statuts et trois exécutions, avec ouverture automatique de son espace depuis le 11 septembre 2026",
      "Chaque édition contrôlée avant l'envoi ; « L'essentiel » tient en 8 lignes de 140 caractères au plus, repris tel quel dans la synthèse hebdomadaire des clients accompagnés",
    ],
    arbitrage: {
      consideredOptions: [
        "Agents IA de veille sur mesure, cadrés par organisation",
        "Outil de veille SaaS par mots-clés",
        "Veille manuelle",
        "Newsletters sectorielles ou étude de cabinet",
      ],
      decision:
        "Des agents IA cadrés pour chaque organisation, qui produisent une note hebdomadaire scorée, relue par un humain, et lisible dans un espace en ligne dédié.",
      rationale:
        "Un outil par mots-clés remonte des articles, pas un arbitrage : il ne sait pas ce qui compte pour une organisation donnée, et une absence ne déclenche aucune alerte. Une newsletter sectorielle parle à tout le secteur, jamais à une structure précise. Une étude de cabinet est figée le jour de sa remise. La veille manuelle demande un temps que ni mes clients ni moi ne pouvons garantir chaque semaine. Les agents lisent à partir du cadrage de l'organisation, scorent chaque axe et signalent ce qu'ils n'ont pas pu vérifier. La valeur n'est pas la lettre de la semaine, c'est la continuité : savoir quand le contexte d'une décision a changé.",
    },
    solution:
      "Trois exécutions Cowork équipent une organisation : la première lit son site et produit ses référentiels, la deuxième applique les réponses du client à chaque point de validation, la troisième produit la première lettre, qui reste en brouillon jusqu'à relecture. Ensuite, la veille tourne chaque semaine : deux lettres par organisation, chacune organisée en axes scorés, avec les dossiers ouverts suivis d'une édition à l'autre et une action de la semaine. Avant l'envoi, l'espace en ligne relit l'édition avec son propre code et bloque ce qu'il n'afficherait pas correctement. Le soir, il contrôle la dernière lettre envoyée de chaque client actif. « L'essentiel » de chaque édition, 8 lignes au plus, remonte dans la synthèse hebdomadaire des clients accompagnés, relue avant envoi.",
    galleryAlt:
      "Vue d'ensemble d'un espace Signaux Faibles : axes suivis, signal fort, acteurs suivis et action de la semaine",
    tags: ["IA", "Automatisation", "Veille", "Aide à la décision"],
    cardTitle: "Signaux Faibles · Veille stratégique par agents IA",
    cardDescription:
      "Une veille hebdomadaire cadrée pour chaque organisation, produite par des agents IA, relue par un humain et lue dans un espace sans mot de passe.",
  },
  "hermitage-sejours": {
    title: "L'Hermitage · Séjours de groupe et d'entreprise",
    description:
      "Création de la landing page des séjours de L'Hermitage : une vidéo aérienne du domaine, six briques pour composer un séminaire ou un séjour de groupe, et un bouton « Réserver » qui mène directement à l'interlocutrice du lieu.",
    detailedDescription: `L'Hermitage est un tiers-lieu rural installé à Autrêches, dans l'Oise : un domaine forestier de 30 hectares à 1h40 de Paris. Le lieu accueille des séminaires, des team-buildings et des séjours en groupe ou en famille, dans une grande maison d'hôtes, des maisons forestières, des chalets et, l'été, un campement de tipis. L'offre est riche mais composite : hébergement, restauration, espaces de travail, activités, logistique. Elle avait besoin d'une page à elle, sur un sous-domaine dédié, qui parle à la personne chargée d'organiser le séjour.\n\nJ'ai conçu et développé cette landing page avec Next.js et Tailwind CSS. Le héros installe le lieu avant tout argument : une vidéo aérienne du domaine, encadrée de photos du lieu, et un titre qui se déroule phrase par phrase, de « Votre séjour à l'Hermitage, en groupe, en famille » à « à très vite !! », en 19 phrases qui racontent le domaine. Vient ensuite « Construisons votre expérience » : six briques pour composer le séjour, chacune adossée à un chiffre du lieu. Plus de 100 couchages, plus de 16 options de restauration à la carte, 6 espaces de travail modulables, plus de 50 activités de groupe, des événements jusqu'à plus de 250 personnes, le transport et la logistique à la demande.\n\nLa suite de la page apporte la preuve : une galerie de séminaires et de team-buildings organisés sur place, le domaine en chiffres (30 hectares, 100+ couchages, 1h40 de Paris) et un bandeau de 38 références qui y ont déjà séjourné. Le parcours de réservation reste volontairement direct : le bouton « Réserver » de l'en-tête, comme chacune des six briques, ouvre un même panneau de contact avec l'interlocutrice du lieu, par e-mail ou par téléphone, avec ses horaires de disponibilité.\n\nCôté technique, la page est pré-rendue et servie en statique depuis Vercel ; les images passent par le composant d'optimisation de Next.js et chaque visuel porte un texte alternatif descriptif. La landing s'ajoute à l'écosystème web de L'Hermitage que je fais grandir projet après projet : site principal, jeu de piste, site du démonstrateur européen ECOLISE.`,
    objectives: [
      "Donner à l'offre de séjours de groupe et d'entreprise une page dédiée, distincte du site principal du tiers-lieu",
      "Faire ressentir le domaine dès l'arrivée sur la page : forêt, hébergements, espaces de travail",
      "Présenter une offre composite en briques lisibles, chacune adossée à un chiffre du lieu",
      "Rassurer les organisateurs par des images de séjours passés et des références",
      "Ramener chaque parcours vers une prise de contact directe avec l'interlocutrice du lieu",
    ],
    results: [
      "Landing page en ligne sur un sous-domaine dédié de l'écosystème L'Hermitage",
      "Héros avec vidéo aérienne du domaine et titre animé en 19 phrases qui racontent le lieu",
      "Six briques pour composer un séjour : 100+ couchages, 16+ options de restauration, 6 espaces modulables, 50+ activités, événements jusqu'à 250+ personnes, transport à la demande",
      "Galerie de séminaires organisés sur place et bandeau de 38 références clients",
      "Bouton « Réserver » et briques reliés à un même panneau de contact, par e-mail ou par téléphone",
    ],
    galleryAlt:
      "Landing page des séjours de L'Hermitage : en-tête avec bouton Réserver, photos des hébergements et titre animé",
    tags: ["ESS", "Tiers-lieu", "Landing page", "Next.js", "Séjours de groupe"],
    cardTitle: "L'Hermitage · Séjours",
    cardDescription:
      "Landing page Next.js des séjours de groupe et d'entreprise de L'Hermitage : vidéo du domaine, six briques et réservation directe.",
    cardAlt: "Landing page des séjours de groupe et d'entreprise de L'Hermitage",
  },
  "aloyse-leledy-becue": {
    title: "Aloyse Leledy-Bécue",
    description:
      "Création du portfolio WordPress de la cinéaste Aloyse Leledy-Bécue : 33 films présentés en bande défilante, filtrables par 12 thématiques, sur un thème sur mesure qu'elle administre elle-même.",
    detailedDescription: `Aloyse Leledy-Bécue est cinéaste : documentaire, film d'artiste, court-métrage, web. Sur ses projets, elle tient un ou plusieurs rôles : réalisatrice, cheffe-opératrice, monteuse, voix off. Pour une cinéaste, le portfolio est un outil de travail. Programmateurs, commanditaires et collaborateurs doivent pouvoir parcourir la filmographie, comprendre qui a fait quoi et lancer un film sans détour.\n\nJ'ai développé un thème WordPress sur mesure, pensé comme une table de montage. Sur un fond sombre qui laisse la place aux images, les films défilent en bande horizontale ; chaque vignette affiche sa durée, de 2 à 109 minutes. Un clic ouvre le film dans une visionneuse en surimpression, sans quitter la page. Une colonne de filtres, à droite, trie la filmographie par thématique : architecture, art contemporain, danse et performance, féminisme, paysage, spectacle vivant, et six autres.\n\nSous l'interface, chaque film est un contenu à part entière dans WordPress, classé selon trois axes : la thématique, le rôle tenu par Aloyse et la nature du projet (réalisations personnelles, commandes, collaborations). Ces trois familles de projets forment aussi la navigation principale, avec la biographie et le contact. Aloyse ajoute un film depuis l'administration WordPress qu'elle connaît : il rejoint la bande et les filtres sans intervention technique. Le thème est un thème bloc (Full Site Editing : les gabarits se modifient dans l'éditeur de WordPress, sans code), et les interactions (défilement, filtres, visionneuse) reposent sur l'API d'interactivité native de WordPress.\n\nLe résultat est un portfolio en ligne qui présente 33 films dans une seule vue, filtrable par 12 thématiques et par 4 métiers. Côté visiteur, le site ne charge ni jQuery ni extension tierce : moins de mises à jour, moins de failles, moins de pannes.`,
    objectives: [
      "Présenter l'ensemble de la filmographie dans une interface qui laisse la place aux images",
      "Permettre de parcourir les films par thématique, par rôle tenu et par nature de projet",
      "Lancer la lecture d'un film sans quitter la page",
      "Donner à la cinéaste l'autonomie pour ajouter et classer ses films dans WordPress",
    ],
    results: [
      "Portfolio en ligne présentant 33 films, avec leur durée, en bande défilante horizontale",
      "Filtres par 12 thématiques, et navigation par 4 rôles et 3 familles de projets",
      "Visionneuse en surimpression : le film se lance sans changer de page",
      "Thème WordPress sur mesure, sans jQuery ni extension tierce chargée côté visiteur",
      "Nouveaux films ajoutés depuis l'administration WordPress, sans intervention technique",
    ],
    galleryAlt:
      "Page Films du portfolio d'Aloyse Leledy-Bécue : vignettes de films sur fond sombre en défilement horizontal et filtres par thématique",
    tags: ["Indépendante", "Cinéma", "Portfolio", "WordPress", "Thème sur mesure"],
    cardDescription:
      "Portfolio WordPress sur mesure d'une cinéaste : 33 films en bande défilante, filtrables par thématique.",
    cardAlt: "Portfolio de la cinéaste Aloyse Leledy-Bécue, page Films",
  },
  "hermitage-ecolise": {
    title: "L'Hermitage — Démonstrateur européen ECOLISE",
    description:
      "Création du site one-page qui annonce la sélection de L'Hermitage parmi les 15 Démonstrateurs européens du Regenerative Communities Fund d'ECOLISE : un récit clair, des chiffres concrets et un parcours qui mène du terrain à la prise de contact.",
    detailedDescription: `Fin 2025, ECOLISE — le réseau européen des initiatives citoyennes pour le climat — a retenu quinze lieux dans cinq pays, parmi près de 70 candidatures, pour devenir les démonstrateurs de son Regenerative Communities Fund, cofinancé par l'Union européenne (programme DEAR). L'Hermitage, tiers-lieu rural de 30 hectares à Autrêches dans l'Oise, est l'un d'eux. Ce mandat européen méritait mieux qu'un communiqué : il fallait un site dédié, capable d'expliquer l'engagement à des publics très différents — habitants du territoire, collectivités, entreprises, chercheurs et les quatorze autres lieux du réseau.\n\nJ'ai conçu et développé un site one-page avec Next.js et Tailwind CSS, construit comme un récit : l'engagement européen (qui est ECOLISE, ce qu'est un démonstrateur, le chemin « de Bruxelles à Autrêches »), la boussole 3Zéro — zéro exclusion, zéro carbone, zéro pauvreté —, la mission en trois gestes (expérimenter, partager, inspirer), le laboratoire vivant, puis les six chantiers ouverts : hospitalité, coopération, agroécologie, forêt, innovation sociale et formation. Chaque chantier est adossé à un chiffre concret du lieu — 100+ couchages, 100 sociétaires de la coopérative, 22 hectares de forêt en gestion raisonnée — pour rester fidèle à l'esprit du lieu : prouver par le terrain, pas par le discours.\n\nCôté technique, la page est entièrement pré-rendue et servie statiquement depuis Vercel : navigation par ancres, images optimisées et préchargées, métadonnées SEO et Open Graph soignées. Les mentions obligatoires du cofinancement européen (projet Funding Fairer Futures, programme DEAR) sont intégrées conformément aux exigences du fonds.\n\nLe site s'insère dans l'écosystème web de L'Hermitage que je fais grandir projet après projet — site principal, jeu de piste, landing séjours — et referme le parcours sur trois appels à l'action gradués : visiter le lieu, organiser un séminaire, construire un partenariat.`,
    objectives: [
      "Annoncer la sélection de L'Hermitage parmi les 15 Démonstrateurs européens d'ECOLISE avec un site dédié",
      "Rendre lisible un dispositif européen complexe (fonds, réseau, boussole 3Zéro) pour des publics variés",
      "Présenter les six chantiers d'expérimentation du lieu, chacun adossé à un chiffre concret",
      "Orienter les visiteurs vers l'action : visite, séminaire, partenariat, contact",
      "Livrer une page légère et rapide, cohérente avec l'écosystème de sites déjà en place",
    ],
    results: [
      "Site one-page en ligne sur un sous-domaine dédié de l'écosystème L'Hermitage",
      "Un récit complet : engagement européen, boussole 3Zéro, mission, laboratoire vivant et six chantiers",
      "Page entièrement pré-rendue et servie statiquement depuis le CDN Vercel",
      "Mentions du cofinancement européen (programme DEAR) intégrées conformément aux obligations du fonds",
      "Trois appels à l'action gradués : visiter, organiser un séminaire, construire un partenariat",
    ],
    galleryAlt: "Site one-page du démonstrateur européen ECOLISE de L'Hermitage",
    tags: ["ESS", "Tiers-lieu", "One-page", "Next.js", "Europe"],
    cardTitle: "L'Hermitage — Démonstrateur ECOLISE",
    cardDescription: "One-page Next.js annonçant la sélection de L'Hermitage parmi les 15 Démonstrateurs européens du réseau ECOLISE.",
  },
  reseauteurs: {
    title: "Réseauteurs",
    description:
      "Développement de Réseauteurs, la plateforme nationale du networking : un annuaire, un agenda et une carte interactive qui rassemblent les professionnels, les événements et les réseaux d'affaires français en un seul endroit.",
    detailedDescription: `Le networking professionnel français est éclaté entre des dizaines de réseaux d'affaires — BNI, CJD, Dynabuy, Rotary, CPME… — chacun avec ses membres, ses agendas et ses formats. Pour un professionnel qui veut réseauter, impossible d'avoir une vue d'ensemble : qui est actif près de chez moi, quels événements ont lieu cette semaine, quels réseaux méritent le détour ? Réseauteurs est né de ce constat, avec un parti pris assumé : « Réseauteurs ne remplace aucun réseau — il les rassemble. »\n\nJ'ai développé la plateforme sur-mesure de bout en bout avec Next.js et Payload CMS : un annuaire des réseauteurs filtrable par ville, secteur et réseau ; un agenda des événements (afterworks, petits-déjeuners, conférences) ; et une carte interactive qui géolocalise professionnels et rendez-vous partout en France, sur fonds OpenStreetMap avec géocodage via l'API Adresse de data.gouv.fr.\n\nAu-delà de la consultation, Réseauteurs est un vrai produit avec son modèle économique : comptes membres gratuits, système de badges d'assiduité (Bronze, Argent, Gold, Platinum) pour gamifier la participation aux événements, et abonnement payant Réseauteur+ — souscrit et réglé en ligne via Stripe — qui débloque la création d'événements et de réseaux locaux.\n\nLe tout repose sur une fondation pensée pour durer : rendu Next.js optimisé pour le SEO et la performance, back-office Payload pour administrer les contenus en autonomie, en-têtes de sécurité stricts (CSP, HSTS) et hébergement Vercel. La plateforme est en ligne et prête à fédérer la communauté des réseauteurs français.`,
    objectives: [
      "Rassembler professionnels, événements et réseaux d'affaires français sur une plateforme unique",
      "Donner une visibilité géographique au networking : annuaire filtrable et carte interactive",
      "Encourager l'assiduité aux événements par un système de badges",
      "Monétiser la plateforme avec un abonnement en ligne débloquant la création d'événements et de réseaux",
      "Poser une fondation technique évolutive, performante et sécurisée",
    ],
    results: [
      "Plateforme complète en ligne : annuaire, agenda, carte, comptes membres et paiement",
      "Annuaire des réseauteurs filtrable par ville, secteur et réseau",
      "Carte interactive des professionnels et des événements partout en France",
      "Gamification opérationnelle : badges Bronze, Argent, Gold et Platinum selon l'assiduité",
      "Modèle freemium fonctionnel : abonnement Réseauteur+ payé en ligne via Stripe",
    ],
    galleryAlt: "Plateforme Réseauteurs : annuaire, agenda et carte du networking professionnel",
    tags: ["Plateforme", "Networking B2B", "Next.js", "Payload CMS", "Stripe"],
    cardDescription: "La plateforme nationale du networking : annuaire, agenda et carte des réseaux d'affaires français.",
    cardAlt: "Plateforme Réseauteurs, annuaire et carte du networking professionnel",
  },
  "arguin-marine": {
    title: "Arguin Marine",
    description:
      "Création du site vitrine WordPress d'Arguin Marine, service de location de bateaux haut de gamme sur le Bassin d'Arcachon : une présence en ligne simple, soignée et facile à administrer.",
    detailedDescription: `Arguin Marine propose de la location de bateaux haut de gamme sur le Bassin d'Arcachon. L'entreprise avait besoin d'une présence en ligne simple et soignée, à la hauteur de son positionnement, pour présenter son activité et faciliter la prise de contact.\n\nJ'ai créé un site vitrine WordPress clair et épuré, qui met en avant l'offre de location, les bateaux et les informations pratiques, avec une prise de contact directe. Le site a été pensé pour rester facile à administrer côté client et pour bien se positionner sur les recherches locales (Bassin d'Arcachon, Arcachon, location de bateau).\n\nLe résultat est une vitrine professionnelle, responsive et rapide, qui donne à Arguin Marine une image à la hauteur de son positionnement haut de gamme et un canal de contact simple pour ses clients.`,
    objectives: [
      "Donner à Arguin Marine une présence en ligne simple, soignée et professionnelle",
      "Présenter l'offre de location de bateaux et les informations pratiques",
      "Faciliter la prise de contact avec les clients",
      "Livrer un site facile à administrer et optimisé pour les recherches locales",
    ],
    results: [
      "Site vitrine WordPress clair, épuré et responsive",
      "Offre de location et informations pratiques mises en avant",
      "Prise de contact directe pour les clients",
      "Site simple à administrer côté client",
    ],
    galleryAlt: "Site vitrine d'Arguin Marine, location de bateaux sur le Bassin d'Arcachon",
    tags: ["PME", "Nautisme", "Site vitrine", "WordPress"],
    cardDescription: "Vitrine WordPress d'un service de location de bateaux haut de gamme sur le Bassin d'Arcachon.",
  },
  "la-petite-vitrine": {
    title: "La Petite Vitrine",
    description:
      "Conception de La Petite Vitrine, un service packagé de mise en ligne pour indépendants, TPE et artisans : des modèles pensés par métier, intégrés avec votre contenu et publiés après validation, avec hébergement et maintenance gérés.",
    detailedDescription: `Les indépendants, petites structures et artisans ont besoin d'une présence en ligne nette et professionnelle, mais se retrouvent coincés entre deux extrêmes : le site sur-mesure, trop long et trop cher, et l'éditeur DIY, chronophage et vite bâclé. La Petite Vitrine est née de ce constat — offrir un troisième chemin, simple et encadré.\n\nJ'ai conçu et développé La Petite Vitrine, une plateforme qui industrialise la création de mini-sites par métier. On part d'un modèle adapté à la profession (santé, commerce, services, bien-être, loisirs), j'y intègre le contenu du client, et le site est mis en ligne après validation. Chaque site suit une structure claire et éprouvée : présentation, offre, infos pratiques, contact, mentions légales.\n\nSous le capot, c'est une application Next.js (React, TypeScript, Tailwind) : un catalogue de modèles thématiques, un pipeline d'export et de publication des sites, et un stockage des contenus sur Vercel Blob. L'hébergement et la maintenance sont gérés de bout en bout — le client n'a rien à installer ni à administrer. RGPD par défaut : aucune publicité, aucun traceur.\n\nLe résultat est une offre lisible et sans surprise : 650 € HT pour la mise en ligne (intégration comprise), puis dès 14 € HT/mois pour l'hébergement et la maintenance, avec paiement après cadrage. Un programme pilote de 10 projets (5 cabinets en santé mentale, 5 ateliers d'artisans) documente le service avec de vrais exemples exploitables plutôt qu'avec des visuels promotionnels.`,
    objectives: [
      "Offrir aux indépendants et TPE une présence en ligne professionnelle, sans la complexité d'un site sur-mesure ni le bricolage d'un éditeur DIY",
      "Industrialiser la création de mini-sites par métier à partir de modèles prêts à publier",
      "Prendre en charge tout le cycle : intégration du contenu, mise en ligne, hébergement et maintenance",
      "Garantir un cadre clair : prix fixe, RGPD, sans publicité ni traceur",
    ],
    results: [
      "Offre packagée et lisible : 650 € HT la mise en ligne, dès 14 € HT/mois hébergement et maintenance",
      "Plateforme Next.js avec catalogue de modèles par métier et pipeline de publication",
      "Sites livrés clés en main, sans installation ni administration côté client",
      "Programme pilote de 10 projets (santé mentale et artisans) pour documenter le service",
    ],
    galleryAlt: "La Petite Vitrine — service de mise en ligne de mini-sites par métier",
    tags: ["Indépendants", "TPE", "Produit", "Web App", "Next.js"],
    cardDescription: "Service packagé de mise en ligne de mini-sites par métier pour indépendants et TPE.",
  },
  "peer-to-peer": {
    title: "Peer to Peer",
    description:
      "Création de Peer to Peer, une plateforme libre d'auto-observation et de soutien au rétablissement en santé mentale : 14 outils utilisables directement dans le navigateur, sans compte et sans aucune donnée envoyée.",
    detailedDescription: `Peer to Peer est une initiative à impact de Next Impact : mettre à disposition de toutes et tous, gratuitement, une boîte à outils d'auto-observation et de soutien au rétablissement en santé mentale, inspirée de la pair-aidance et de méthodes et guides existants. L'enjeu central : proposer des outils sensibles — questionnaires, échelles, parcours, carnets — dans un cadre qui protège absolument l'intimité des personnes.\n\nJ'ai conçu une application web pensée « local-first » : aucune création de compte, rien à installer, et surtout aucune donnée envoyée à un serveur. Toutes les saisies de la personne restent dans son propre navigateur, le temps de la session. Cette exigence de confidentialité a guidé toute l'architecture — le traitement se fait intégralement côté client, ce qui est à la fois un parti pris éthique et un gage de confiance pour un public vulnérable.\n\nLa plateforme regroupe 14 outils répartis en deux familles : 9 questionnaires et échelles d'auto-observation (Inventaire de Burns, échelle RAS, pensées négatives, attaques de panique, plan de crise…) et 5 parcours et carnets guidés (directives anticipées, composer avec la psychose, La Fleur de Patricia…). Trois portes d'entrée sont proposées — choisir directement un outil, suivre un parcours guidé, ou explorer librement — pour respecter le rythme de chacun.\n\nLe ton, sans jugement, et le cadrage sont soignés : les outils ne posent aucun diagnostic, ne remplacent pas un professionnel de santé et orientent vers les ressources d'aide. Le résultat est une plateforme sobre, rapide et rassurante, qui rend des outils de rétablissement accessibles à tous, sans barrière et sans collecte de données.`,
    objectives: [
      "Rendre accessibles, gratuitement et sans barrière, des outils d'auto-observation en santé mentale",
      "Garantir une confidentialité absolue : aucun compte, aucune donnée envoyée à un serveur",
      "Proposer plusieurs portes d'entrée (outil direct, parcours guidé, exploration libre) pour respecter le rythme de chacun",
      "Inscrire les outils dans un cadre responsable, sans diagnostic et orientant vers l'aide",
    ],
    results: [
      "14 outils d'auto-observation en accès libre (9 questionnaires/échelles, 5 parcours/carnets)",
      "Traitement 100 % local : les saisies restent dans le navigateur, aucune donnée transmise",
      "Aucun compte ni installation requis — une porte d'entrée immédiate",
      "Une expérience sobre et rassurante, adaptée à un public sensible",
    ],
    galleryAlt: "Plateforme Peer to Peer d'auto-observation en santé mentale",
    tags: ["Impact", "Santé mentale", "Web App", "Local-first", "Next.js"],
    cardDescription: "Plateforme libre d'auto-observation en santé mentale, 100 % locale et sans compte.",
  },
  "cafe-citoyen": {
    title: "Café citoyen",
    description:
      "Création du site vitrine du Café citoyen d'Auger-Saint-Vincent : un site WordPress Headless avec Next.js, pour promouvoir les événements et faciliter les réservations de cette association citoyenne.",
    detailedDescription: `Le Café citoyen d'Auger-Saint-Vincent, un lieu de rencontre et d'échange pour les citoyens, souhaitait créer un site vitrine pour promouvoir ses activités et faciliter la prise de contact. L'objectif était de créer un site moderne et fonctionnel qui reflète l'esprit convivial du café.\n\nJ'ai développé un site WordPress en mode Headless avec Next.js, offrant une expérience utilisateur fluide et rapide. Le design est épuré, mettant en avant les événements et les actualités du café.\n\nLe site comprend une section d'actualités régulièrement mise à jour, une page dédiée aux événements à venir et un formulaire de contact pour faciliter les réservations et les demandes d'information.`,
    objectives: [
      "Créer un site vitrine pour le Café citoyen d'Auger-Saint-Vincent",
      "Mettre en avant les événements et les actualités du café",
      "Faciliter la prise de contact et les réservations",
    ],
    results: [
      "Site vitrine moderne et épuré",
      "Section d'actualités et d'événements à jour",
      "Formulaire de contact fonctionnel",
    ],
    galleryAlt: "Page d'accueil du site Café citoyen",
    tags: ["Association", "WordPress", "Headless", "Next.js"],
    cardDescription: "Site vitrine du Café citoyen",
    cardAlt: "Site vitrine du Café citoyen",
  },
  "hermitage-jeu-de-piste": {
    title: "L'hermitage - Jeu de piste",
    description:
      "Création d'une application mobile (PWA) pour le domaine forestier du Tiers Lieu L'Hermitage. Une expérience ludique et géolocalisée, installable sur smartphone sans passer par les stores et fonctionnant sans connexion permanente.",
    detailedDescription: `Le Tiers Lieu L'Hermitage, un lieu de séjours sur-mesure pour entreprises et de rencontres situé dans un domaine forestier, souhaitait offrir aux équipes en séjour une expérience ludique et interactive pour découvrir le domaine. L'objectif : un jeu de piste mobile, fluide en pleine forêt, sans contrainte de téléchargement sur les stores ni dépendance à une connexion stable.\n\nJ'ai développé une Progressive Web App (PWA) avec Next.js : aucun serveur dédié, aucun compte à créer. L'application tourne entièrement sur le smartphone des visiteurs et s'installe d'un tap depuis le navigateur sur l'écran d'accueil iOS ou Android, en mode plein écran comme une vraie app.\n\nLa géolocalisation native du navigateur déclenche les énigmes contextuelles selon la position des joueurs dans le domaine. Toute la progression et les scores sont persistés localement sur l'appareil (LocalStorage / IndexedDB) — la partie reste exploitable même hors-ligne et reprend où elle s'est arrêtée.\n\nLe jeu a été un succès, avec un engagement accru des visiteurs et une expérience utilisateur fluide, immédiate et adaptée à un usage en pleine nature.`,
    objectives: [
      "Créer une application mobile pour explorer le domaine forestier du Tiers Lieu L'Hermitage",
      "Offrir une expérience ludique, géolocalisée et interactive aux visiteurs",
      "Permettre une installation sans store et un fonctionnement hors-ligne",
    ],
    results: [
      "Application mobile (PWA) installable sans passer par les stores iOS / Android",
      "Énigmes déclenchées par la géolocalisation des joueurs dans le domaine",
      "Progression et scores persistés localement, fonctionnement hors-ligne",
      "Visiteurs des séjours engagés dans la découverte active du domaine",
    ],
    arbitrage: {
      consideredOptions: [
        "Application native iOS/Android publiée sur les stores",
        "Site web mobile classique consulté dans le navigateur",
        "Progressive Web App (PWA) installable sans store",
      ],
      decision: "PWA Next.js, installable d'un tap depuis le navigateur, sans serveur dédié.",
      rationale:
        "Le natif imposait le coût et les délais de publication sur deux stores pour un usage événementiel ; le site web classique ne tenait pas le mode plein écran ni le hors-ligne en forêt. La PWA offre l'installation immédiate, la géolocalisation native et la persistance locale (LocalStorage / IndexedDB) — la partie continue même sans réseau.",
    },
    testimonial: {
      content:
        "Merci à Agathe pour son travail sérieux et créatif pour la création d'un jeu de piste sur le site du Tiers-Lieux l'Hermitage. C'était un plaisir de co-créer ce jeu de piste avec Agathe. Réactive, à l'écoute et très efficace dans nos échanges. Premier test avec 120 personnes.",
      author: "Charlotte Bourez",
      position: "Gérante du café associatif, L'Hermitage",
    },
    galleryAlt: "Application mobile de jeu de piste du domaine forestier du Tiers Lieu L'Hermitage",
    tags: ["ESS", "App mobile", "PWA", "Géolocalisation", "Gamification", "Hors-ligne"],
    cardDescription: "Jeu de piste du domaine forestier du Tiers Lieu L'Hermitage",
    cardAlt: "Jeu de piste du domaine forestier du Tiers Lieu L'Hermitage",
  },
  "comme-des-fous-jeux": {
    title: "Comme des fous - Jeux en ligne",
    description: "Jeux en ligne du média participatif Comme des fous",
    detailedDescription: `Comme des fous, un média participatif, souhaitait créer une section de jeux en ligne pour engager davantage ses lecteurs. L'objectif était d'offrir une expérience ludique et interactive tout en utilisant une architecture Headless pour garantir des performances optimales.\n\nNous avons développé une section de jeux en ligne intégrée au site WordPress en mode Headless avec Next.js. Les jeux sont conçus pour être engageants et interactifs, encourageant les lecteurs à passer plus de temps sur le site.\n\nLa section de jeux a été un succès, avec un engagement accru des lecteurs et une expérience utilisateur fluide et réactive.`,
    objectives: [
      "Créer une section de jeux en ligne pour engager les lecteurs",
      "Utiliser une architecture Headless pour une meilleure performance",
      "Offrir une expérience utilisateur ludique et interactive",
    ],
    results: [
      "Section de jeux en ligne intégrée avec succès",
      "Engagement accru des lecteurs avec les jeux",
      "Expérience utilisateur fluide et réactive",
    ],
    galleryAlt: "Jeux en ligne du média Comme des fous",
    tags: ["Média", "WordPress", "Headless", "Next.js"],
  },
  "comme-des-fous": {
    title: "Comme des fous",
    description: "Site du média participatif Comme des fous",
    detailedDescription: `Comme des fous est un média participatif qui souhaitait moderniser son site web en adoptant une architecture Headless. L'objectif principal était d'améliorer l'expérience utilisateur tout en offrant des performances optimales.\n\nJ'ai migré le site existant vers une architecture Headless en utilisant WordPress comme CMS pour la gestion de contenu et Next.js pour le front-end. Cette approche a permis de séparer la gestion du contenu de l'affichage, offrant ainsi une plus grande flexibilité et des performances accrues.\n\nLe nouveau site offre une expérience utilisateur fluide et réactive, avec des temps de chargement considérablement réduits. De plus, les rédacteurs ont pu conserver exactement la même interface d'administration WordPress qu'ils connaissaient déjà, facilitant ainsi la transition.\n\nJ'ai également conservé tout le contenu existant et la structure du site WordPress, seul le front-end a changé, garantissant ainsi une continuité pour les lecteurs fidèles du média.`,
    objectives: [
      "Migrer le site existant vers une architecture Headless",
      "Améliorer les performances et la rapidité du site",
      "Offrir une meilleure expérience utilisateur",
    ],
    results: [
      "Temps de chargement de 56 à 98 sur PageSpeed Insights",
      "Expérience utilisateur fluide et réactive",
      "Interface d'administration inchangée pour les rédacteurs",
      "Récupération de tout le contenu existant du site WordPress",
    ],
    arbitrage: {
      consideredOptions: [
        "Refonte du thème WordPress classique (PHP)",
        "Réécriture complète hors WordPress (autre CMS ou sur-mesure)",
        "Migration vers WordPress headless : WordPress conservé en back-end, front Next.js",
      ],
      decision: "WordPress headless — WordPress conservé pour la rédaction, Next.js pour le rendu public.",
      rationale:
        "La rédaction maîtrisait l'admin WordPress et le site portait des années de contenu : en sortir aurait coûté une migration éditoriale complète et une re-formation de l'équipe. Une refonte de thème classique ne pouvait pas atteindre les performances visées. Le headless a permis les deux : interface d'administration inchangée, contenu intégralement conservé, et un score PageSpeed passé de 56 à 98.",
    },
    testimonial: {
      content:
        "Agathe a confirmé ses compétences sur WordPress Headless pour réaliser une refonte complète du site internet commedesfous.com avec une interface utilisateur compatible sur PC comme sur smartphone. Un design impeccable, une ergonomie sans comparaison, une vitesse d'affichage performante. Agathe est très à l'écoute, réactive et pointilleuse. Je recommande vivement.",
      author: "Joan Sidawy",
      position: "Architecte & Community Manager, Comme des Fous",
    },
    galleryAlt: "Comme des fous",
    tags: ["Média", "WordPress", "Headless", "Next.js"],
    cardTitle: "Comme des fous - Media WordPress Headless",
    cardAlt: "Site du média Comme des fous",
  },
  "next-event": {
    title: "Next Event - Démo WordPress Headless",
    description: "Site de démonstration pour une billetterie événementielle.",
    detailedDescription:
      "Next Event est un site de démonstration conçu pour présenter une solution de billetterie événementielle utilisant WordPress en mode Headless. Le site met en avant les événements à venir, permet la gestion des billets et offre une expérience utilisateur optimale.\n\nJ'ai développé un site WordPress en Headless avec Next.js, permettant une expérience utilisateur fluide et rapide. Le design est épuré, mettant en avant les événements et facilitant la navigation.\n\nLe site comprend un système d'agenda pour les événements, une billetterie intégrée et des pages dédiées pour chaque événement.\n\nLe site est entièrement responsive et optimisé pour le référencement naturel, afin d'attirer un maximum de visiteurs et de promouvoir les événements efficacement.",
    objectives: [
      "Présenter les événements de manière professionnelle",
      "Faciliter la gestion des billets et inscriptions",
      "Offrir une expérience utilisateur fluide et rapide",
    ],
    results: [
      "Système d'agenda et de gestion des événements fonctionnel",
      "Intégration d'une billetterie fonctionnelle",
      "Navigation fluide et responsive",
    ],
    galleryAlt: "Page d'accueil du site Next Event",
    tags: ["Evénementiel", "WordPress", "Headless", "Next.js"],
    cardAlt: "Site de démonstration Next Event",
  },
  "les-etats-generaux-communaux": {
    title: "Les Etats Généraux Communaux",
    description: "Site vitrine des Etats Généraux Communaux",
    detailedDescription:
      "Les Etats Généraux Communaux est un site vitrine conçu pour promouvoir un événement citoyen visant à encourager la participation locale. Le site met en avant les ressources, les actualités et facilite la constitution des groupes locaux.\n\nJ'ai développé un site WordPress en Headless avec Next.js, permettant une expérience utilisateur fluide et rapide. Le design est épuré, mettant en avant l'événement et ses objectifs.\n\nLe site comprend une section de ressources téléchargeables, un calendrier des événements et une carte interactive des groupes locaux constitués.\n\nLe site est entièrement responsive et optimisé pour le référencement naturel, afin d'attirer un maximum de visiteurs et de sensibiliser le public à l'initiative.",
    objectives: [
      "Présenter l'événement de manière professionnelle",
      "Faciliter la constitution des groupes locaux",
      "Mettre en avant les ressources et les actualités",
    ],
    results: [
      "Mise en ligne du site avant la date de l'événement",
      "Augmentation du nombre de groupes locaux constitués",
      "Navigation fluide et responsive",
    ],
    galleryAlt: "Page d'accueil du site Les Etats Généraux Communaux",
    tags: ["Association", "WordPress", "Headless", "Next.js"],
    cardAlt: "Site vitrine des Etats Généraux Communaux",
  },
  "panorama-pub": {
    title: "Panorama Pub",
    description:
      "Lancement de Panorama Pub, premier annuaire en ligne dédié aux fournisseurs d'objets publicitaires : un nouveau marché digital pour connecter acheteurs et fournisseurs sur un secteur encore éclaté.",
    detailedDescription: `Le marché des objets publicitaires reste l'un des derniers secteurs B2B sans plateforme de référence : les acheteurs (agences de communication, services marketing, événementiel) doivent encore composer avec des recherches éclatées, des bases incomplètes et des heures perdues à identifier le bon fournisseur. Panorama Pub est né de ce constat : créer l'annuaire qui n'existe pas encore et s'imposer comme la référence digitale du secteur.\n\nJ'ai accompagné le projet du concept à la mise en ligne : structuration de la base fournisseurs, parcours utilisateur orienté efficacité de sourcing, fiches fournisseurs riches et lisibles, recherche performante, et back-office permettant d'enrichir le catalogue en toute autonomie. L'enjeu n'était pas seulement de livrer un site, mais de poser les fondations d'un produit destiné à grandir : SEO solide pour capter une demande encore non adressée, performances optimales pour un référencement durable, architecture évolutive pour absorber l'ajout de milliers de fiches et de futures fonctionnalités (espaces fournisseurs, mise en relation, contenus éditoriaux).\n\nLivré en 2 mois, Panorama Pub est aujourd'hui en ligne et prêt à conquérir son marché : un positionnement de pionnier, une plateforme déjà solide, et une feuille de route claire pour devenir l'incontournable du sourcing d'objets publicitaires en France.`,
    objectives: [
      "Occuper un marché vacant en créant la référence digitale du secteur des objets publicitaires",
      "Centraliser une offre fournisseurs aujourd'hui dispersée et difficile à comparer",
      "Faire gagner un temps précieux aux acheteurs (agences, services com', marketing) dans leur sourcing",
      "Offrir aux fournisseurs une visibilité qualifiée auprès d'une cible B2B engagée",
      "Poser une fondation technique capable d'absorber la croissance du catalogue et du trafic",
    ],
    results: [
      "Plateforme inédite sur son segment : aucun équivalent existant sur le marché français",
      "Sourcing fournisseurs simplifié : recherche, filtrage et comparaison en quelques clics",
      "Catalogue évolutif : ajout, mise à jour et enrichissement des fiches fournisseurs en autonomie",
      "Architecture pensée pour le SEO et la croissance : prête à monter en charge",
      "Mise en ligne en 2 mois, du concept à la production",
    ],
    arbitrage: {
      consideredOptions: [
        "Annuaire sur WordPress + plugin directory",
        "Solution no-code (type Webflow + base externe)",
        "Application sur-mesure Next.js + PostgreSQL",
      ],
      decision: "Application sur-mesure Next.js + PostgreSQL avec back-office dédié.",
      rationale:
        "Un annuaire destiné à absorber des milliers de fiches et des fonctionnalités produit (espaces fournisseurs, mise en relation) dépasse ce qu'un plugin WordPress ou une stack no-code tiennent sans dette : requêtes structurées, recherche performante et SEO programmatique exigeaient une base relationnelle et un rendu contrôlé. Le sur-mesure posait la fondation évolutive dès le lancement — livré en 2 mois.",
    },
    testimonial: {
      content:
        "Agathe est très pro, réactive et se met à la portée du client même sur les sujets techniques, je recommande !",
      author: "Benoit Huberd",
      position: "Fondateur, Panorama Pub",
    },
    galleryAlt: "Annuaire en ligne Panorama Pub",
    tags: ["PME", "Annuaire B2B", "Marketplace", "Lancement produit"],
    cardDescription: "Premier annuaire en ligne des fournisseurs d'objets publicitaires",
    cardAlt: "Annuaire Panorama Pub - fournisseurs d'objets publicitaires",
  },
  proditec: {
    title: "Proditec",
    description:
      "Refonte du site vitrine pour une entreprise de l'industrie robotique internationale.",
    detailedDescription: `Proditec, une entreprise spécialisée dans la robotique industrielle, avait besoin d'une refonte complète de son site web pour refléter son travail et sa reconnaissance internationale. Leur ancien site était obsolète, difficile à naviguer et à administrer et ne prenait pas en charge le multilingue.\n\nJ'ai créé un site WordPress avec un design responsive et une interface utilisateur et administrateur technique et efficace pour être utilisées par tous. Le site est entièrement multilingue grâce à l'intégration de Polylang, permettant aux visiteurs de choisir leur langue préférée.\n\nLe nouveau site met en avant les produits phares de Proditec avec des détails précis sur leurs machines. Des optimisations techniques ont été mises en place pour améliorer la vitesse de chargement du site, ce qui a permis d'atteindre un score PageSpeed de 98 sur mobile et desktop.`,
    objectives: [
      "Améliorer l'expérience mobile",
      "Gérer le contenu multilingue",
      "Optimiser la vitesse de chargement du site",
    ],
    results: [
      "Amélioration du score d'accessibilité de 30%",
      "Prise en charge de 5 langues",
      "Amélioration du score PageSpeed de 45 à 98",
    ],
    testimonial: {
      content:
        "J'ai eu le plaisir de collaborer avec Agathe pour la refonte de notre site multilingue, et je ne peux que recommander ses services. Agathe se distingue par sa capacité à comprendre rapidement les enjeux business et à les traduire en solutions techniques efficaces. Pour notre projet, elle a su créer une landing page sur mesure qui reflète parfaitement notre identité de marque, tout en intégrant un système multilingue fluide et intuitif.",
      author: "Christophe Riboulet",
      position: "PDG, Proditec",
    },
    galleryAlt: "Page d'accueil du site Proditec",
    tags: ["Corporate", "WordPress", "Polylang"],
    cardDescription: "Site corporate multilingue",
    cardAlt: "Site corporate Proditec",
  },
  doleances: {
    title: "Association des Doléances",
    description:
      "Création d'un site vitrine inspiré de Wikipédia destiné à promouvoir l'action de l'association.",
    detailedDescription:
      "L'association Les Doléances, nouvellement créée a pour vocation de mettre à disposition des citoyens les Doléances de 2018-2019. Pour évoquer l'esprit communautaire et participatif, ainsi que la liberté d'accès à l'information, un template très largement inspiré de Wikipédia a été choisi.\n\nLe site est construit sur WordPress en Headless avec Next.js, permettant une expérience utilisateur fluide et rapide. Le design est épuré, mettant en avant l'action et la démarche.\n\nLe site comprend une cartographie de ses groupes locaux et une section d'articles catégorisés.\n\nLe site est entièrement responsive et optimisé pour le référencement naturel, afin d'attirer un maximum de visiteurs et de sensibiliser le public aux actions de l'association.",
    objectives: [
      "Présenter les actions et les projets de l'association",
      "S'inspirer de Wikipédia pour communiquer l'idée de participation libre",
      "Inciter à l'engagement citoyen",
    ],
    results: [
      "Cartographie interactive des groupes locaux",
      "Section Agenda pour les événements",
      "Administration simplifiée via WordPress en Headless",
    ],
    galleryAlt: "Page d'accueil du site Les Doléances",
    tags: ["WordPress", "Next.js", "Association"],
    cardTitle: "Les Doléances",
    cardDescription: "Vitrine des Doléances de 2018-2019",
    cardAlt: "Vitrine des Doléances",
  },
  sowee: {
    title: "Sowee",
    description:
      "Création d'une section blog pour le portail de l'entreprise Sowee, spécialisée dans les solutions énergétiques.",
    detailedDescription:
      "Sowee, une entreprise spécialisée dans les solutions énergétiques, souhaitait créer une section blog pour son portail Drupal tout en utilisant WordPress. L'objectif était de fournir un espace où l'équipe marketing pourrait publier des articles sur les tendances du secteur, les innovations et les conseils pour les consommateurs.\n\nJ'ai développé un thème WordPress personnalisé en respectant les maquettes fournies par l'équipe marketing. Le design est moderne et épuré, avec une navigation intuitive pour les lecteurs.\n\nLa section blog permet à l'équipe de publier facilement des articles, d'ajouter des images et de gérer les catégories.",
    objectives: [
      "Créer un thème WordPress personnalisé pour le blog",
      "Respecter les maquettes fournies par l'équipe marketing",
      "Réaliser le projet dans un délai de 10 jours",
    ],
    results: [
      "Intégration réussie du thème personnalisé",
      "Respect des maquettes et de l'identité visuelle",
      "Tenue du délai de 10 jours",
      "Administration simplifiée pour l'équipe marketing",
    ],
    galleryAlt: "Interface de la section blog Sowee",
    tags: ["WordPress", "Blog", "Thème custom"],
    cardDescription: "Section blog de Sowee",
    cardAlt: "Section blog de Sowee",
  },
  "salon-de-la-carrosserie": {
    title: "Salon de la Carrosserie 2024",
    description:
      "Création d'un site vitrine pour le Salon de la Carrosserie 2024, avec un design moderne et un espace d'inscription pour exposants.",
    detailedDescription:
      "Le Salon de la Carrosserie, un événement majeur pour les professionnels du secteur, avait besoin d'un site vitrine pour promouvoir l'événement et faciliter l'inscription des exposants. L'objectif était de créer un site moderne et fonctionnel qui reflète l'importance de l'événement.\n\nJ'ai développé un site WordPress avec un design épuré et une navigation intuitive. La page d'accueil présente les informations clés sur l'événement, les exposants et les partenaires.\n\nUn espace d'inscription pour les exposants a été mis en place, permettant aux entreprises de s'inscrire facilement et de gérer leurs disponibilités. Le site est entièrement responsive et optimisé pour le référencement naturel.",
    objectives: [
      "Communiquer sur l'événement et ses exposants",
      "Créer un espace d'inscription pour les exposants",
      "Mettre en avant les partenaires et sponsors",
      "Optimiser le référencement naturel pour attirer les visiteurs",
      "Faciliter la navigation et l'accès aux informations",
    ],
    results: [
      "Informations claires sur l'événement et les exposants",
      "Espace d'inscription pour les exposants avec gestion des disponibilités",
      "Partenaires et sponsors mis en avant sur la page d'accueil",
    ],
    testimonial: {
      content:
        "Du professionnalisme, un réel esprit d'initiative, le sens du conseil et une réactivité totale ! Ajouter un bon état d'esprit d'une personne qui n'hésite pas à « dépasser » la charge de travail et sa fonction pour améliorer la qualité de la prestation.",
      author: "Luc Poigniez",
      position: "Fondateur, Agence Créaclic",
    },
    galleryAlt: "Page d'accueil du site Salon de la Carrosserie",
    tags: ["WordPress", "Evénementiel", "Espace membres"],
    cardDescription: "Site vitrine du Salon de la Carrosserie 2024",
    cardAlt: "Site vitrine du Salon de la Carrosserie 2024",
  },
  hermitage: {
    title: "Tiers Lieu L'Hermitage",
    description:
      "Refonte progressive à la marge du site vitrine du Tiers Lieu L'Hermitage.",
    detailedDescription:
      "Le Tiers Lieu L'Hermitage, un espace collaboratif d'innovation rurale, souhaitait moderniser son site vitrine tout en conservant son identité. Le site existant était construit avec Divi, ce qui posait des problèmes de performance et de stabilité.\n\nJ'ai entrepris une refonte progressive du site en passant à Elementor, un constructeur de pages plus performant et flexible. Le design a été modernisé pour refléter l'identité du Tiers Lieu tout en restant fidèle à ses valeurs.\n\nDes fonctionnalités ont été ajoutées pour faciliter les dons récurrents et les dons dédiés à des projets spécifiques. Le site est désormais stable, rapide et facile à administrer.",
    objectives: [
      "Passer du builder Divi à Elementor pour une meilleure performance",
      "Passer à un design moderne et épuré dans la continuité",
      "Faciliter les dons récurrents et les dons dédiés à des projets spécifiques",
      "Stabiliser le site pour éviter les bugs récurrents",
    ],
    results: [
      "Passage réussi de Divi à Elementor avec une meilleure performance",
      "Design plus moderne et épuré qui reflète l'identité du Tiers Lieu",
      "Facilitation des dons récurrents et des dons dédiés",
      "Stabilisation du site avec une réduction significative des bugs",
      "Hausse des performances du site avec gain de 30pt sur le score PageSpeed",
    ],
    // Citation de Jean Karinthi portée au niveau du client (CLIENT_TESTIMONIALS_FR) :
    // elle vaut pour toutes les fiches L'Hermitage, pas seulement celle-ci.
    galleryAlt: "Page d'accueil du site Tiers Lieu L'Hermitage",
    tags: ["Refonte", "Impact", "WordPress"],
    cardDescription: "Site vitrine du Tiers Lieu L'Hermitage",
    cardAlt: "Site vitrine du Tiers Lieu L'Hermitage",
  },
  "erp-services": {
    title: "ERP Services",
    description:
      "Refonte à l'identique du site vitrine d'ERP Services, bureau d'études en ingénierie.",
    detailedDescription:
      "ERP Services, un bureau d'études en ingénierie, avait besoin d'une refonte de son site vitrine pour améliorer la performance et la sécurité tout en conservant l'identité visuelle existante. Le site devait également être plus facile à administrer pour l'équipe interne.\n\nJ'ai réalisé une refonte à l'identique du site existant, en améliorant les performances et la sécurité. Le design a été légèrement revu pour une meilleure lisibilité et une navigation intuitive.\n\nLe site met en avant les projets phares d'ERP Services avec des descriptions détaillées et des photos de haute qualité. Des moyens de contact ont été développés pour faciliter la prise de contact avec les clients potentiels.",
    objectives: [
      "Renover le site vitrine existant",
      "Améliorer la performance et la sécurité",
      "Revoir marginalement le design",
      "Organiser le contenu pour une meilleure lisibilité",
    ],
    results: [
      "Passage des performances de 45 à 99 sur mobile",
      "Mise en avant des projets phares",
      "Développement des moyens de contact",
      "Amélioration de la sécurité du site",
    ],
    galleryAlt: "Page de service du site ERP Services",
    tags: ["WordPress", "Site vitrine", "Refonte"],
    cardDescription: "Site vitrine d'ERP Services",
    cardAlt: "Site vitrine d'ERP Services",
  },
  "senza-nature": {
    title: "Senza Nature",
    description:
      "Création d'un site e-commerce pour la vente de produits naturels et bio.",
    detailedDescription:
      "Senza Nature, une entreprise spécialisée dans la vente de produits naturels et bio, avait besoin d'un support et suivi global du site e-commerce pour vendre ses produits en ligne. L'objectif était de maintenir une boutique en ligne stable et performante tout en réalisant des évolutions continues.\n\nJ'ai mis en place un suivi global du site, en assurant la maintenance, les mises à jour et les évolutions nécessaires. Le site est construit sur WooCommerce, permettant une gestion facile des produits et des commandes.\n\nDes optimisations techniques ont été mises en place pour améliorer la vitesse de chargement du site, ce qui a permis d'atteindre un score PageSpeed élevé sur mobile et desktop.",
    objectives: [
      "Maintenir une boutique en ligne pour vendre des produits naturels",
      "Réaliser les évolutions du site en continu",
      "Optimiser les performances du site",
    ],
    results: [
      "Stabilisation du site avec une réduction significative des bugs",
      "Amélioration de la vitesse de chargement du site",
    ],
    testimonial: {
      content:
        "Nous travaillons exclusivement avec Agathe depuis plusieurs mois. Très pro, rapide et pédagogue, elle est aussi de très bon conseil ! Notre site est entre de bonnes mains, et nous la recommandons vivement !",
      author: "Laura Schorestene",
      position: "Fondatrice, Senza Nature",
    },
    galleryAlt: "Page d'accueil du site Senza Nature",
    tags: ["Ecommerce", "Woocommerce", "WordPress"],
    cardDescription: "Site ecommerce Senza Nature",
    cardAlt: "Site ecommerce Senza Nature",
  },
  "wagner-hamisky": {
    title: "Wagner Hamisky",
    description:
      "Création d'un site vitrine pour la galerie d'art Wagner Hamisky.",
    detailedDescription:
      "Wagner Hamisky, une galerie d'art spécialisée dans la restauration d'œuvres d'art, souhaitait créer un site vitrine pour présenter ses artistes et leurs œuvres, à l'occasion de son ouverture. L'objectif était de fournir un espace d'exposition tout en facilitant la prise de contact avec les clients potentiels.\n\nJ'ai développé un site WordPress avec un design moderne et épuré, mettant en avant les œuvres des deux artistes. Le site comprend une galerie d'images et des descriptions détaillées des œuvres.\n\nLe site est entièrement optimisé pour une gestion simple du catalogue des œuvres afin de permettre l'autonomie ultérieure.",
    objectives: [
      "Présenter les œuvres des artistes et de la galerie",
      "Créer un espace de gestion des œuvres simple et efficace",
      "Faciliter la prise de contact pour les acheteurs potentiels",
    ],
    results: [
      "Site vitrine moderne et épuré",
      "Espace d'exposition des œuvres",
      "Descriptions détaillées des œuvres",
      "Facilitation de la prise de contact avec les acheteurs",
    ],
    galleryAlt: "Page d'accueil du site Wagner Hamisky",
    tags: ["WordPress", "Galerie d'art", "Site vitrine"],
    cardDescription: "Site vitrine de la galerie Wagner Hamisky",
    cardAlt: "Site vitrine Wagner Hamisky",
  },
  mediatico: {
    title: "Mediatico",
    description:
      "Création d'un Média en ligne pour Mediatico, toute l'actualité de l'ESS.",
    detailedDescription:
      "Mediatico, un média en ligne dédié à l'actualité de l'économie sociale et solidaire, souhaitait refondre son média pour présenter ses articles et ses partenaires. L'objectif était de fournir un espace d'information accessible et attrayant pour les lecteurs.\n\nJ'ai développé un site WordPress avec un design moderne et une navigation intuitive. Le site met en avant les articles récents, les partenaires et sponsors, ainsi qu'un espace dédié aux publications des visiteurs.\n\nLe site est entièrement responsive et optimisé pour le référencement naturel, permettant à Mediatico d'attirer un large public intéressé par l'ESS.",
    objectives: [
      "Moderniser le thème WordPress existant",
      "Améliorer l'expérience utilisateur",
      "Permettre la publication d'articles par les visiteurs",
    ],
    results: [
      "Site moderne et professionnel",
      "Espace dédié aux partenaires et sponsors",
      "Stabilisation du site avec une réduction significative des bugs",
    ],
    galleryAlt: "Page d'accueil du site Mediatico",
    tags: ["WordPress", "Media en ligne", "Full Site Editing"],
    cardDescription: "Site vitrine de Mediatico",
    cardAlt: "Site vitrine de Mediatico",
  },
  infralliance: {
    title: "Infralliance · Refonte headless",
    seoTitle: "Infralliance : refonte du site en WordPress headless et Next.js",
    description:
      "Refonte du site d'Infralliance, think & do tank des opérateurs d'infrastructures numériques : l'équipe publie toujours dans WordPress et compose ses pages avec 20 blocs, le site affiché est reconstruit avec Next.js.",
    detailedDescription: `Infralliance est le think & do tank des opérateurs d'infrastructures numériques : opérateurs, hébergeurs et institutions y travaillent à une souveraineté numérique construite depuis l'infrastructure. J'avais réalisé son premier site en 2023, un WordPress mis en ligne avant l'événement de lancement. Trois ans plus tard, le collectif a grandi : des membres à présenter un par un, des publications à diffuser, un agenda, des actualités. Le site devait suivre, sans que l'équipe change d'outil.\n\nJ'ai donc reconstruit le site en WordPress headless. WordPress reste l'outil de publication : l'équipe y compose ses pages avec 20 blocs conçus pour le site (héros animé, manifeste, missions, gouvernance, frise historique, annuaire et bandeau des membres, agenda, journal, ressources, contact) et y gère 4 types de contenu, membres, publications, événements et actualités. Le site que voient les visiteurs est une application Next.js : les pages sont générées à l'avance et mises à jour dès qu'un contenu est publié, sans intervention technique.\n\nLe héros donne le ton : un réseau de nœuds qui s'allument, sur un fond bleu nuit quadrillé qui court sur tout le site. Chaque membre a sa fiche. Les publications se téléchargent après identification : nom, organisation et adresse e-mail arrivent dans WordPress, où l'équipe retrouve qui a téléchargé quoi. Depuis WordPress, un lien d'aperçu montre un brouillon tel qu'il s'affichera une fois en ligne, avant de le publier.\n\nCôté référencement, chaque page reçoit ses métadonnées, ses données structurées et son image de partage générée automatiquement ; ce que l'équipe saisit dans WordPress garde la priorité. Le site publie aussi un flux des actualités et un fichier llms.txt, la présentation destinée aux assistants IA. Le site affiché a son propre serveur ; WordPress vit sur un sous-domaine séparé du site public.`,
    objectives: [
      "Refondre le site de 2023 sans changer l'outil de publication de l'équipe",
      "Donner à l'équipe des blocs pour composer ses pages elle-même, sans développeur",
      "Présenter les membres, les publications, l'agenda et les actualités comme des contenus à part entière",
      "Savoir qui télécharge les publications, pour animer le réseau",
      "Rendre le site lisible par les moteurs de recherche et par les assistants IA",
    ],
    results: [
      "Site en ligne en novembre 2026, à la même adresse que le site de 2023",
      "20 blocs de page et 4 types de contenu (membres, publications, événements, actualités) administrés dans WordPress",
      "Pages générées à l'avance par Next.js et mises à jour à chaque publication",
      "Publications téléchargeables après identification : nom, organisation et e-mail enregistrés dans WordPress",
      "Aperçu des brouillons depuis WordPress, données structurées, images de partage générées et fichier llms.txt",
    ],
    galleryAlt:
      "Page d'accueil du site d'Infralliance : menu, titre « Infralliance » et réseau de nœuds lumineux sur fond bleu nuit",
    tags: ["Groupement", "WordPress headless", "Next.js", "Refonte"],
    cardTitle: "Infralliance",
    cardDescription:
      "Refonte en WordPress headless et Next.js du site du think & do tank des opérateurs d'infrastructures numériques.",
    cardAlt: "Page d'accueil du site d'Infralliance, refondu en WordPress headless",
  },
  "connexion-plus": {
    title: "GEM Connexion",
    description:
      "Création d'un site vitrine pour le GEM Connexion Plus, association socio-culturelle parisienne.",
    detailedDescription:
      "GEM Connexion Plus, un groupe d'entraide mutuelle (GEM) parisien, souhaitait créer un site vitrine pour donner de la visibilité à ses activités et à ses projets. L'objectif était de fournir un espace professionnel et moderne pour attirer de nouveaux membres et partenaires.\n\nJ'ai développé un site WordPress avec un design épuré et une navigation intuitive. Le site met en avant les activités du GEM, ainsi que les projets en cours.\n\nUn espace dédié aux membres a été intégré, permettant à chacun de publier ses actualités et de partager ses expériences. Le site est entièrement responsive et optimisé pour le référencement naturel.",
    objectives: [
      "Donner de la visibilité à GEM Connexion aux partenaires et au public",
      "Permettre aux membres de l'association de publier leur actualité",
      "Rendre accessible les informations sur les activités et les projets",
    ],
    results: [
      "Site vitrine moderne et professionnel",
      "Espace dédié aux membres pour publier des actualités",
      "Facilitation de la prise de contact pour les partenaires et le public",
    ],
    galleryAlt: "Page d'accueil du site GEM Connexion",
    tags: ["WordPress", "Site vitrine", "Association"],
    cardTitle: "Connexion Plus",
    cardDescription: "Site vitrine Connexion Plus",
    cardAlt: "Connexion Plus - Développeur WordPress Freelance",
  },
  sdevo: {
    title: "SDEVO",
    description:
      "Création d'un plugin de gestion des demandes de subventions pour le Syndicat départemental des énergies du Val d'Oise.",
    detailedDescription:
      "Le Syndicat départemental des énergies du Val d'Oise (SDEVO) souhaitait créer un plugin WordPress pour gérer les demandes de subventions des communes. L'objectif était de permettre aux communes de soumettre leurs demandes en ligne et de faciliter le suivi pour le SDEVO.\n\nJ'ai développé un plugin personnalisé qui permet aux communes de soumettre leurs demandes de subventions via une interface utilisateur intuitive. Le plugin gère également le suivi des demandes, permettant au SDEVO de centraliser et de suivre les demandes de manière efficace.\n\nLe plugin est entièrement intégré à WordPress, ce qui permet une gestion facile et une administration simplifiée pour les utilisateurs du SDEVO.",
    objectives: [
      "Permettre aux communes de soumettre des demandes de subventions en ligne",
      "Gérer les demandes de subventions de manière centralisée",
      "Faciliter le suivi des demandes pour les communes et le SDEVO",
    ],
    results: [
      "Plugin WordPress personnalisé pour la gestion des subventions",
      "Interface utilisateur intuitive pour les communes",
      "Suivi des demandes de subventions simplifié pour le SDEVO",
    ],
    galleryAlt: "Page de gestion des subventions du SDEVO",
    tags: ["WordPress", "Plugin custom", "Gestion des subventions"],
    cardTitle: "Syndicat départemental d'énergie du Val d'Oise",
    cardDescription: "Plugin de gestion des subventions SDEVO",
    cardAlt: "Plugin de gestion des subventions SDEVO",
  },
  // ─── Gabarits automatisation (chantier D2) — brouillons, rien d'inventé :
  // tout ce qui n'est pas fourni par la cliente reste [À COMPLÉTER].
  "hermitage-veille": {
    title: "L'Hermitage — Veille sectorielle et concurrentielle sur le séjour d'entreprise",
    seoTitle: "L'Hermitage : veille sectorielle et concurrentielle",
    description:
      "Une veille sur le secteur des tiers-lieux doublée d'une cartographie de cinquante concurrents du séjour sur mesure en lieu patrimonial, classés par type d'offre, avec identification des niches selon le marché et la concurrence.",
    detailedDescription: `L'Hermitage est un tiers-lieu rural de 30 hectares à Autrêches, dans l'Oise, porté par une coopérative et retenu parmi les quinze Démonstrateurs européens du réseau ECOLISE. Une part de son équilibre économique repose sur l'accueil de groupes : séminaires d'entreprise, séjours d'équipe, résidences. Or ce revenu dépend de deux marchés qui bougent vite et dans des directions différentes — celui des tiers-lieux, avec ses financements publics et ses modèles économiques fragiles, et celui du séminaire d'entreprise, avec ses budgets sous contrainte et ses exigences RSE croissantes.\n\nAvant, l'information arrivait par bribes : une conversation, un article partagé, un appel d'offres découvert trop tard. Personne dans l'équipe n'avait le temps de tenir une veille structurée, et surtout personne ne savait répondre précisément à la question qui compte quand on perd un dossier : contre qui étions-nous mis en concurrence, et sur quel critère avons-nous perdu ?\n\nJ'ai mis en place un dispositif d'agents IA à deux étages. Le premier assure une veille sectorielle continue sur les tiers-lieux — financements, dispositifs publics, modèles économiques, signaux de fragilité et de fermeture. Le second a produit une cartographie concurrentielle approfondie du séjour d'entreprise en lieu patrimonial : cinquante acteurs identifiés et classés par type d'offre, depuis l'opérateur intégré qui industrialise le séminaire résidentiel jusqu'au monument privatisable sans prestation, en passant par les éco-lieux qui racontent la même histoire d'impact que L'Hermitage.\n\nLa règle de travail était la même que sur toutes mes missions de veille : chaque lieu est vérifié à sa source, chaque capacité et chaque tarif sont relevés là où ils sont publiés, et ce qui relève de la déduction est signalé comme tel. Les acteurs invérifiables sont écartés plutôt que gonflés au comptage, et les zones d'ombre sont listées comme telles en fin de document.`,
    objectives: [
      "Savoir contre qui L'Hermitage est réellement mis en concurrence quand une entreprise cherche un lieu de séminaire",
      "Classer ces concurrents par type d'offre plutôt que par simple proximité géographique",
      "Identifier les niches défendables en croisant l'état du marché et la densité concurrentielle",
      "Suivre en continu un secteur des tiers-lieux dont les financements et les modèles évoluent vite",
      "Remplacer une information reçue par hasard par une information triée qui arrive",
    ],
    results: [
      "50 concurrents identifiés et classés par type d'offre, de l'opérateur intégré au lieu patrimonial nu",
      "Niches identifiées par croisement du niveau de maturité du marché et de la densité concurrentielle",
      "Veille sectorielle continue sur les tiers-lieux : financements publics, modèles économiques, signaux de fragilité",
      "Écart de lisibilité mis en évidence : la quasi-totalité des concurrents publient capacité et tarifs, L'Hermitage ne publie ni l'un ni l'autre",
      "Prix d'ancrage du segment documenté à partir des grilles publiques des concurrents de la zone",
      "Positionnement RSE objectivé : les concurrents ont soit le récit, soit la certification opposable au service achats, rarement les deux",
      "Concurrent n°1 identifié hors du panel des lieux : les entreprises elles-mêmes, qui tenaient 80 % de leurs événements dans leurs propres locaux en 2025 contre 57 % un an plus tôt",
      "Tendance de fond confirmée en faveur du positionnement : les châteaux et demeures de caractère sont passés d'environ 20 % à 58 % des lieux retenus en dix ans",
      "Signal sectoriel capté à temps : le retrait de l'État du financement des tiers-lieux en 2026, alors que ce secteur tire en moyenne 43 % de son chiffre d'affaires de subventions publiques",
    ],
    arbitrage: {
      consideredOptions: [
        "Agent IA de veille sur mesure",
        "Agence de conseil en tourisme d'affaires",
        "Abonnement à une revue sectorielle",
        "Veille manuelle par l'équipe",
      ],
      decision:
        "Un dispositif d'agents IA associant une veille sectorielle récurrente sur les tiers-lieux et une cartographie concurrentielle approfondie du séjour d'entreprise en lieu patrimonial.",
      rationale:
        "Une revue sectorielle informe sur un secteur mais ne dit jamais contre qui on perd un dossier. Une agence livre une étude datée du jour de sa remise, pour un budget sans rapport avec celui d'un tiers-lieu associatif. Et la veille manuelle suppose du temps que l'équipe n'a pas. L'agent produit la cartographie en quelques heures, cite chacune de ses sources, et se relance quand le marché bouge : la valeur n'est pas le rapport, c'est la capacité à le refaire.",
    },
    solution:
      "Des agents de recherche spécialisés, lancés en parallèle sur chaque famille de concurrents — opérateurs intégrés du séminaire résidentiel, monuments et domaines patrimoniaux privatisables, éco-lieux et lieux à impact, hôtellerie de château, plateformes d'intermédiation — puis un agent dédié au contexte sectoriel des tiers-lieux et du tourisme d'affaires. Chaque lieu retenu est vérifié sur ses propres pages : capacité en couchages et en salles, prestations intégrées, tarifs publiés, exploitant, et revendication environnementale ou sociale. Les résultats sont consolidés en un document unique : la carte des concurrents par type d'offre, la lecture des niches, et la liste explicite de ce qui n'a pas pu être vérifié.",
    galleryAlt:
      "Logo du Tiers Lieu L'Hermitage, tiers-lieu rural de l'Oise",
    tags: ["IA", "Automatisation", "Veille", "Tiers-lieu"],
    cardTitle: "L'Hermitage — Veille concurrentielle par agents IA",
    cardDescription:
      "Veille sectorielle sur les tiers-lieux et cartographie de 50 concurrents du séjour d'entreprise en lieu patrimonial, par type d'offre.",
  },
  "urban-pousses-veille": {
    title: "Urban Pousses — Veille concurrentielle et arbitrage de niches par agents IA",
    seoTitle: "Urban Pousses : veille concurrentielle par agents IA",
    description:
      "Trente concurrents cartographiés en cinq types d'offres, huit niches comparées sur quatre critères et une recommandation stratégique, pour un producteur de micro-pousses de l'Oise — chaque acteur vérifié au registre des entreprises.",
    detailedDescription: `Urban Pousses cultive des micro-pousses en intérieur dans l'Oise et les vend à des chefs, des collectivités et des distributeurs régionaux. C'est un métier de niche, et cette niche a une particularité gênante : elle n'existe dans aucune statistique publique. Ni Agreste, ni FranceAgriMer, ni les notes de conjoncture ne recensent la micro-pousse. Les seuls chiffres de marché disponibles proviennent de cabinets d'études privés qui se recopient entre eux et affichent le même taux de croissance d'une édition à l'autre sur des bases différentes.\n\nRésultat : un producteur avance sans savoir qui produit quoi, à quelle distance, à quel prix, et surtout sans savoir lesquelles de ses idées de développement sont réalistes. Faut-il vendre des graines ? Former d'autres producteurs ? Vendre des containers clés en main ? Viser les cantines ? Chacune de ces questions vaut un investissement, et aucune n'avait de réponse documentée.\n\nJ'ai monté un dispositif de cinq agents de recherche lancés en parallèle, chacun sur un segment du marché : les producteurs de micro-pousses en circuit régional, les acteurs de l'agriculture indoor à l'échelle industrielle, les fournisseurs d'équipements et de savoir-faire, le grand public et la distribution, et enfin le contexte de marché et les tendances. Chaque entreprise citée est vérifiée à l'annuaire des entreprises — forme juridique, date de création, effectif, état d'activité — et chaque affirmation est marquée comme lue à la source ou déduite.\n\nCe protocole a produit deux découvertes que personne n'aurait trouvées en surveillant des mots-clés. D'abord, le marché n'est pas concurrentiel mais constitué de quasi-monopoles régionaux, parce que le produit ne voyage pas : presque tous les producteurs vérifiés livrent uniquement leur bassin. Ensuite, l'Oise, la Somme et l'Aisne sont un trou blanc — aucun producteur de micro-pousses actif n'y a été identifié, contrôle croisé fait sur l'annuaire des maraîchers du département. La question stratégique n'était donc pas « comment se différencier », mais « comment occuper un territoire déjà vide avant qu'il ne se referme ».`,
    objectives: [
      "Savoir qui sont les concurrents réels, à quelle distance et sur quel positionnement",
      "Distinguer la menace immédiate de la menace structurelle, et le concurrent du canal de vente",
      "Évaluer honnêtement quelles pistes de diversification sont accessibles et lesquelles sont des pièges",
      "Disposer d'une recommandation d'offre, de positionnement et de conquête commerciale, pas d'un rapport de veille",
      "Remplacer une information cherchée au coup par coup par une information triée qui arrive",
    ],
    results: [
      "30 concurrents cartographiés en 5 types d'offres, chacun situé par sa proximité concurrentielle réelle et non par sa seule distance",
      "8 niches comparées sur 4 critères : maturité, accessibilité pour l'entreprise, tendance à trois ans et concurrents en place",
      "Une recommandation en 3 volets : stratégie d'offre, stratégie concurrentielle et séquence commerciale",
      "Constat structurant : aucun producteur de micro-pousses actif identifié dans l'Oise, la Somme et l'Aisne",
      "Six liquidations vérifiées au registre en quatre ans sur ce marché, dont deux à moins de 100 km du site de production",
      "Une piste de diversification écartée sur pièces : cinq acteurs de l'équipement clé en main ont disparu entre 2022 et 2026",
    ],
    arbitrage: {
      consideredOptions: [
        "Agent IA de veille et d'analyse sur mesure",
        "Cabinet d'études ou mission d'école de commerce",
        "Outil de veille SaaS par mots-clés",
        "Veille manuelle par le dirigeant",
      ],
      decision:
        "Un dispositif d'agents IA spécialisés par segment de marché, lancés en parallèle, avec vérification systématique de chaque acteur au registre des entreprises.",
      rationale:
        "Un outil SaaS surveille des mots-clés : il aurait remonté des articles, pas une carte de marché, et n'aurait jamais vu que trois départements sont vides — une absence ne déclenche aucune alerte. Un cabinet facture plusieurs milliers d'euros une étude figée le jour de sa remise. La veille manuelle coûte au dirigeant le temps qu'il passe déjà en production. L'agent construit la carte en quelques heures, cite chacune de ses sources, écarte ce qu'il ne peut pas vérifier, et se relance quand le marché bouge. La valeur n'est pas le document, c'est la capacité à le refaire.",
    },
    solution:
      "Cinq agents de recherche lancés en parallèle, un par segment de marché, avec une consigne commune et non négociable : ne citer que des entreprises réelles et vérifiables, distinguer systématiquement le fait lu à la source de la déduction, et signaler les données manquantes comme manquantes plutôt que les combler par des estimations. Chaque acteur est recoupé avec l'annuaire des entreprises pour confirmer son existence et son état d'activité — ce qui a permis d'écarter plusieurs concurrents apparents dont l'activité avait cessé, et d'en requalifier d'autres qui ne produisaient pas ce qu'ils semblaient produire. Le livrable consolide la cartographie par type d'offre, le tableau comparatif des niches, la recommandation, et la liste explicite des points restés invérifiés.",
    galleryAlt:
      "Logo Urban Pousses, producteur de micro-pousses dans l'Oise",
    tags: ["IA", "Automatisation", "Veille", "Étude de marché"],
    cardTitle: "Urban Pousses — Veille concurrentielle par agents IA",
    cardDescription:
      "30 concurrents cartographiés en 5 types d'offres, 8 niches comparées et une recommandation stratégique pour un producteur de micro-pousses.",
  },
};

// ─── English content ───────────────────────────────────────────────────────

const CONTENT_EN: Record<string, CaseStudyContent> = {
  "maison-verjus": {
    title: "Maison Verjus · A fine-dining restaurant website",
    description:
      "Demo site: the website of a fictional fine-dining restaurant, Maison Verjus. A full-screen video, a booking card laid over the image, four menus, the world of the house and directions, on a single page.",
    detailedDescription: `Maison Verjus does not exist. It is a restaurant invented for this demo: a two-star table set in a former flour mill in Angoulême, 38 covers, a terrace on the Charente river. I first drew up its full profile, from the history of the house to the menus, to work with credible content rather than filler text. A restaurant at this level sells an experience before it sells a meal: its website must make people want to come, then lead to the booking without detours.\n\nI designed and built a single-page website, dark and immersive. The opening screen is a full-screen video: a laid table, a candle, the name of the house in large letters. Right below, a frosted-glass booking card (the background stays visible, blurred, behind the panel) offers four choices: date, service, number of guests and menu, with a reminder of the prices, from €98 to €245 per person. The navigation menu holds five entries: Menus, Table & cave, Maison, Paroles, Accès.\n\nThe rest unfolds the house in the order of a visit. The history of the place and three markers: 2014, 38 covers, two stars. Four menus, from the four-course lunch to the nine-course "Terroir" menu: each shows its price and opens onto its dishes. Three panels for the world of the house: the table, the 14,000-bottle cellar, the 6,000 m² kitchen garden twelve kilometres away. Three quotes from the house, then directions: the address, the station 1h50 from Paris by TGV, the five rooms nearby.\n\nOn the technical side, the page is self-contained: HTML, CSS and a little JavaScript, with no framework to load. All texts, prices and images are read from a single content file: changing a menu or a price does not require touching the layout. The layout adapts from mobile to large screens, and animations are switched off for visitors who have asked to reduce motion. This website serves as the demo for the "Glass" template of La Petite Vitrine, where it has been published since 25 October 2026.`,
    objectives: [
      "Let visitors feel the house from the first screen: the room, the light, the name",
      "Put the booking within reach from the first screen",
      "Present the four menus with their prices and their dishes",
      "Tell what makes the house: the table, the cellar, the kitchen garden",
      "Keep content editable without touching the layout",
    ],
    results: [
      "Single-page website, published as the demo of the \"Glass\" template of La Petite Vitrine on 25 October 2026",
      "Full-screen video on opening and a booking card with four fields: date, service, guests, menu",
      "Four menus from €98 to €245, three panels on the world of the house, three quotes from the house",
      "Texts, prices and images read from a single content file",
      "Animations switched off for visitors who have reduced motion, layout adapted from mobile to large screens",
    ],
    galleryAlt:
      "Maison Verjus website: candlelit laid table in the background, name of the house in large letters and booking card at the bottom of the screen",
    tags: ["Demo", "Restaurant", "Single-page website", "La Petite Vitrine"],
    cardTitle: "Maison Verjus · Fine-dining restaurant",
    cardDescription:
      "Demo: the website of a fictional fine-dining restaurant, with a full-screen video, booking from the first screen and four menus.",
    cardAlt: "Demo website for Maison Verjus, a fictional fine-dining restaurant",
  },
  "verdier-rh": {
    title: "Verdier RH · A two-entry website for a trainer and consultant",
    seoTitle: "Verdier RH: two-entry website for an HR trainer",
    description:
      "Demo site: the website of a fictional HR trainer and consultant, Verdier RH. Two audiences presented on an equal footing, six profiles that each display their offer, filterable prices and a form that fills itself in.",
    detailedDescription: `Verdier RH does not exist. It is a profile invented for this demo: Nathalie Verdier, HR trainer and consultant in Lyon, a Qualiopi-certified training organisation. Her business has a feature that is common among freelancers: it speaks to two audiences that do not buy the same thing. On one side, companies, with training, consulting and skills assessments. On the other, vocational education, from vocational high school to the IUT. Formats, prices and funding differ. A website built for a single audience leaves the other looking for its place.\n\nI designed and built a single-page "two-entry" website: the two audiences are presented at the same level, each with three profiles. The head of a small or medium-sized business with no HR department, a newly appointed manager, an employee taking a skills assessment; a vocational high school, a CFA, an IUT. Choosing a profile displays its panel: what is offered, in which format, with which funding. The same choice pre-fills the contact form. The links in the menu and the footer lead straight to the right audience.\n\nThe rest of the page provides the proof in a numbered order, from [01] to [08]. Eight areas of expertise, each marked training, consulting or both. Six services with their format, their audience and their price excluding VAT, filterable by type. The method, with 70% of the time spent on practice and a three-stage assessment. Four references with figures and five quality indicators with their gauges, flagged as fictional. The career path and the qualifications, then the contact section. The style is blunt: large capitals, navy blue and coral, visible section numbers.\n\nOn the technical side, the page is written by hand: HTML, CSS and a single script, with no framework. I then integrated it into La Petite Vitrine as the "Brutal - Services" template: all content is read from a file, the profile tabs are generated from the list of profiles, and an audience left without a profile disappears from the page. The tabs can be browsed with the keyboard arrows, the mobile menu closes with the Escape key. The demo form checks the email and the consent, and sends nothing.`,
    objectives: [
      "Present two audiences at the same level, without pushing one to the bottom of the page",
      "Let every visitor recognise themselves in a profile and see at once what concerns them",
      "Display the offer and the prices excluding VAT, filterable by type of service",
      "Prove with references that carry figures and with quality indicators",
      "Prepare the first contact: a form pre-filled according to the chosen profile",
    ],
    results: [
      "Single-page website in eight numbered sections, integrated into La Petite Vitrine as the \"Brutal - Services\" template",
      "Two audiences, six profiles: choosing a profile displays its offer panel and pre-fills the form",
      "Eight areas of expertise and six services with format, audience and price excluding VAT, filterable by type",
      "Four references with figures and five quality indicators, flagged as fictional",
      "Profile tabs usable with the keyboard, mobile menu that closes with the Escape key, demo form that sends nothing",
    ],
    galleryAlt:
      "Verdier RH website: six-entry menu, name in large navy blue capitals, \"Certifiée Qualiopi\" badge and photo of a training workshop",
    tags: ["Demo", "Training and consulting", "Single-page website", "La Petite Vitrine"],
    cardTitle: "Verdier RH · Training and consulting",
    cardDescription:
      "Demo: the website of a fictional HR trainer and consultant, with two audiences on an equal footing, six profiles and filterable prices.",
    cardAlt: "Demo website for Verdier RH, a fictional HR trainer and consultant",
  },
  resems: {
    title: "R.E.S.E.M.S. · A page to join a stay-exchange network",
    seoTitle: "R.E.S.E.M.S.: landing page for a stay-exchange network",
    description:
      "Built the landing page for R.E.S.E.M.S., a stay-exchange network between French health and social care facilities: six photos in an animated strip, the journey of an exchange told in four steps as you scroll, and a call to join the pilot group.",
    detailedDescription: `R.E.S.E.M.S. is the Réseau d'Échanges de Séjours entre Établissements Médico-Sociaux, a stay-exchange network between health and social care facilities. The principle: a facility makes its premises available during the periods it chooses, and can in return be hosted by a partner. The people it supports travel with their living group and their carers, to a place that is already adapted, with no charge for accommodation. The project is led by a special needs educator and an engineer; it is in its pilot phase in 2026. So the page has a single role: make the principle clear to a facility manager and lead them to join the pilot group.\n\nI designed and built a landing page, one long page designed for a single action, built as an editorial grid: black rules, a checkerboard of four colours, headings in Fraunces and body text in Lato. At the top, a floating bar carries the network's name and a seven-entry menu. Right below, a strip of six photos: only one opens in colour, the others stay in black and white, and the strip moves on by itself every 4.2 seconds. Each photo carries one of the network's verbs: discover, share, explore, welcome, cooperate, support. Then comes the headline: "Des séjours adaptés, par l'échange." (adapted stays, through exchange).\n\nThe rest answers questions in the order they come up. Three principles first: free of charge and reciprocal, places that are truly adapted, a framework set by agreement. Then "The story of an exchange, in four steps": registration, partner search, organising the stay, the stay. This section is read as you scroll, with one example as its thread: an IME in Provence is looking for a place, a MAS in Cantal has premises available. The facility's record appears, a line links the two places, the points to settle appear one by one, then comes the stay. The conditions for taking part follow, with the facilities concerned (DIME, DITEP, MAS, FAM, FO, foyers de vie, MECS), then the call to join the pilot group and the two people leading the project.\n\nThe content comes from the network: I tightened it and ordered it into a single path. On the technical side, the page is served from Vercel; its first version was deployed on 22 October 2026. The scroll animations rely on the browser's native features (CSS), with no animation library. Where the browser does not know them, each step is shown with its illustration, without effects. Motion is switched off for visitors who have asked to reduce it in their settings, and the photo strip tightens on mobile.`,
    objectives: [
      "Make the principle of exchanging premises clear to a facility manager, in a single page",
      "Show the stays before explaining them: photos and verbs at the top of the page",
      "Tell the story of an exchange from end to end, from registration to the stay",
      "Answer the framework questions: free of charge, reciprocity, agreement, facilities concerned",
      "Lead the visitor to join the pilot group",
    ],
    results: [
      "Landing page designed and built for the network, first version deployed on 22 October 2026",
      "Accordion strip of six photos: one photo in colour at a time, moving on automatically every 4.2 seconds",
      "Journey of an exchange in four steps, animated on scroll, with one example followed from end to end",
      "Three principles, three conditions for taking part and seven types of facilities concerned, readable without leaving the page",
      "Animations switched off for visitors who have reduced motion, and a fallback display without animation where the browser does not support them",
    ],
    galleryAlt:
      "R.E.S.E.M.S. landing page: floating bar, strip of six photos with one in colour, and the headline \"Des séjours adaptés, par l'échange.\"",
    tags: ["Health and social care", "Network of facilities", "Landing page", "Adapted stays"],
    cardTitle: "R.E.S.E.M.S. · Stay exchange",
    cardDescription:
      "Landing page for a stay-exchange network between health and social care facilities: six photos in a strip, an exchange told in four steps.",
    cardAlt:
      "Landing page for R.E.S.E.M.S., a stay-exchange network between health and social care facilities",
  },
  "newsletter-veille-ia": {
    title: "Quelle techno pour mon site web à l'heure de l'IA ? · A free monitoring newsletter",
    seoTitle: "Free monitoring newsletter: which technology for my website in the age of AI?",
    description:
      "A free newsletter that helps settle the technical choices of a website in the age of AI: one focus a week, one summary a month. An AI agent prepares each draft from my monitoring database; I review and publish.",
    detailedDescription: `An SME that has been running a WordPress site for years receives a new promise every week: AI builds websites, one tool replaces another, a new obligation is coming. The question it actually asks is more concrete: what should it do with its website now, with what budget and what risk? The answers exist, but they are scattered across vendor announcements, technical articles and regulatory texts. I have been practising technology monitoring since 2012 and I studied it (master's degree in Technology Monitoring and Innovation, Aix-Marseille): I wanted to turn it into a regular, free read, useful to someone who makes decisions without being technical.\n\nI launched "Quelle techno pour mon site web à l'heure de l'IA ?" ("Which technology for my website in the age of AI?") on Substack on 18 May 2026. It is also published as a LinkedIn newsletter, under the title "Quelle techno pour mon site ?". The rhythm: one focus a week, one summary a month. Each edition starts from a reframing, the real question is not X, it is Y: "Should you rebuild now that AI builds websites?", "How much does a WordPress site really cost?", "WordPress security is becoming a continuous flow". Some editions are adapted to a given type of organisation.\n\nProduction runs on a dedicated Claude agent, a skill I wrote for this role. It picks the topic from my Notion competitive monitoring database, among the dated briefs of the last 7 to 10 days, according to four criteria in order: it affects budget, risk or lifespan for an SME with an existing WordPress site; it allows a reframing; it serves the offer without selling head-on; it is fresh and sourced, with no invented figures. It writes the article, 900 to 1,300 words, following a seven-step structure, generates the 1920 × 1080 banner in the brand colours through an HTML rendering script, then drops a draft into Notion with its sources and the runner-up topic it set aside. Last check before delivery: does it sound like Next Impact?\n\nPublishing remains a human step: I review every draft, adjust it and publish it. From 18 May to 13 October 2026, the archive holds 22 editions and one podcast episode. This newsletter is not a paid offer: it is proof of method, readable by anyone, and a free way in. It shows plainly how I read a signal before turning it into a trade-off.`,
    objectives: [
      "Help a non-technical decision-maker settle the technical choices of their website in the age of AI",
      "Keep a regular rhythm: one focus a week, one summary a month",
      "Start from fresh, sourced signals, with no invented figures",
      "Hand topic selection, the first draft and the banner to an AI agent, while keeping publishing in human hands",
      "Offer a free way in that shows the method before any engagement",
    ],
    results: [
      "22 editions and 1 podcast episode published from 18 May to 13 October 2026 (public Substack archive checked on 14 October 2026)",
      "Two channels: Substack and the LinkedIn newsletter \"Quelle techno pour mon site ?\"",
      "Editions of 900 to 1,300 words, a 4 to 5 minute read, built in seven steps",
      "A topic chosen from the briefs of the last 7 to 10 days, delivered as a Notion draft with its sources and the runner-up topic set aside",
      "General editions and editions adapted to a given type of organisation",
    ],
    arbitrage: {
      consideredOptions: [
        "Newsletter written entirely by hand",
        "AI-generated content published without review",
        "Link roundup without analysis",
        "AI agent that selects and drafts, reviewed and published by a human",
      ],
      decision:
        "An AI agent that picks the topic from my monitoring database, writes the first draft and prepares the banner; a draft that I review and publish myself.",
      rationale:
        "Writing each edition from scratch takes time that a regular rhythm cannot sustain. Publishing without review would risk a wrong figure or a tone that is not mine, on a medium whose only value is trust. A link roundup informs without helping anyone decide. The agent does the sorting, the formatting and the first draft; it keeps only sourced facts and flags the topic it set aside. I keep what commits: the final choice, the review and the publishing.",
    },
    solution:
      "The agent reads the Notion monitoring database: dated briefs, sorted by theme (WordPress, AI and SEO, regulation, technology, consulting and support, among others). It picks a topic from the last 7 to 10 days according to four criteria in order, writes the article in seven steps, generates the 1920 × 1080 banner through an HTML rendering script in the brand colours, then drops everything into Notion as a draft, with the sources and the runner-up topic set aside. I review, adjust and publish on Substack and on LinkedIn. Subscribers receive the edition by email.",
    galleryAlt: "Placeholder visual: code file tree on a dark screen",
    tags: ["AI", "Automation", "Monitoring", "Newsletter"],
    cardTitle: "AI monitoring newsletter · Which technology for my website?",
    cardDescription:
      "A free newsletter, one focus a week and one summary a month, prepared by an AI agent from my monitoring database, reviewed and published by me.",
  },
  "signaux-faibles": {
    title: "Signaux Faibles · Weekly strategic intelligence by AI agents",
    seoTitle: "Signaux Faibles: strategic intelligence by AI agents",
    description:
      "Weekly strategic intelligence, scoped for each organisation, produced by AI agents and reviewed by a human, with a password-free online space. The tool I rely on for my technical trade-offs and recommendations.",
    detailedDescription: `A one-off market map answers a question on a given date. A technical or strategic trade-off, on the other hand, has to hold over time: you need to know when the context that justified it changes. Funding coming to an end, a competitor opening, a new obligation, a technology losing support. Those signals exist, but they are scattered, and nobody has time to hunt for them every week. I needed a continuous chain: from signal to trade-off, from trade-off to decision, from decision to roadmap.\n\nI designed Signaux Faibles as that chain. Each organisation is scoped from three questions: what fills its order book, who signs and what triggers the decision, and what would kill the business within twelve months. That scoping sets up two streams of intelligence: the ecosystem, which tracks what is imposed on the organisation, and competitive intelligence, which compares its position with others. A local authority has no commercial competitors; it has neighbouring areas competing for the same resources, so the stream takes the name that fits. Every axis of the brief is scored on three levels only: high, medium or nothing to report.\n\nProduction runs on scheduled Claude Cowork tasks that scope, write and review, then write into Notion. Notion is the single back office. The reader opens an online space built with Next.js and hosted on Vercel: pages generated in advance, which read Notion without ever writing to it and with no database to maintain. Seven screens: the overview, the briefs, the axes, the players followed from one edition to the next, the recommendations, the archive and the scope of the intelligence. Access is through a personal link, valid for twelve months, with no password. The space installs like an app and can be read offline.\n\nI put the effort into reliability rather than volume. Everything that can be computed has been taken out of the model's instructions: dates, edition numbers, format checks. The model keeps what it does well: reading, scoring, writing. Before sending, every edition goes through the same code that displays it, and anything checked without result stays distinct from a fact. An organisation's first brief reaches nobody until it has been reviewed. My recommendations rest on this intelligence: proof of method, not a separate product.`,
    objectives: [
      "Connect every signal to a trade-off, a decision and a roadmap, rather than to a news feed",
      "Scope each organisation's intelligence around what fills its order book, who decides and what threatens it within twelve months",
      "Keep a human at the steps that commit: scoping, first brief, summary sent to clients",
      "Give every reader direct access to their editions, with no password and without ever exposing another client's data",
      "Limit the language model's role to what it does well: reading, scoring, writing",
    ],
    results: [
      "System designed and delivered in 3 weeks, from 9 to 26 September 2026, in 82 commits",
      "Two intelligence streams per organisation, ecosystem and competitive position, each axis scored on three levels",
      "An online space of 7 screens, password-free, partitioned by organisation, installable and readable offline",
      "An organisation onboarded through seven statuses and three runs, with its space opening automatically since 11 September 2026",
      "Every edition checked before sending; \"Key points\" fits in 8 lines of 140 characters at most, carried over as is into the weekly summary for supported clients",
    ],
    arbitrage: {
      consideredOptions: [
        "Custom AI intelligence agents, scoped per organisation",
        "Keyword-based SaaS monitoring tool",
        "Manual monitoring",
        "Industry newsletters or a consultancy study",
      ],
      decision:
        "AI agents scoped for each organisation, producing a scored weekly brief, reviewed by a human and read in a dedicated online space.",
      rationale:
        "A keyword tool returns articles, not a trade-off: it does not know what matters to a given organisation, and an absence triggers no alert. An industry newsletter speaks to the whole sector, never to one specific organisation. A consultancy study is frozen on the day it is delivered. Manual monitoring takes time that neither my clients nor I can guarantee every week. The agents read from the organisation's scoping, score each axis and flag what they could not verify. The value is not this week's brief, it is continuity: knowing when the context of a decision has changed.",
    },
    solution:
      "Three Cowork runs onboard an organisation: the first reads its website and produces its reference documents, the second applies the client's answers to each validation point, the third produces the first brief, which stays in draft until it has been reviewed. From then on, the intelligence runs every week: two briefs per organisation, each organised into scored axes, with open files followed from one edition to the next and an action for the week. Before sending, the online space re-reads the edition with its own code and blocks anything it would not display correctly. Every evening, it checks the last brief sent to each active client. The \"Key points\" of each edition, 8 lines at most, feed into the weekly summary for supported clients, reviewed before sending.",
    galleryAlt:
      "Overview of a Signaux Faibles space: tracked axes, high signal, tracked players and action of the week",
    tags: ["AI", "Automation", "Monitoring", "Decision support"],
    cardTitle: "Signaux Faibles · Strategic intelligence by AI agents",
    cardDescription:
      "Weekly intelligence scoped for each organisation, produced by AI agents, reviewed by a human and read in a password-free space.",
  },
  "hermitage-sejours": {
    title: "L'Hermitage · Group and corporate stays",
    description:
      "Built the landing page for L'Hermitage's stays: an aerial video of the estate, six building blocks to put together a seminar or a group stay, and a \"Book\" button that leads straight to the venue's contact person.",
    detailedDescription: `L'Hermitage is a rural third place in Autrêches, in the Oise department: a 30-hectare forest estate 1h40 from Paris. It hosts seminars, team-building events and group or family stays, in a large guesthouse, forest houses, chalets and, in summer, a tipi camp. The offer is rich but made of many parts: accommodation, catering, workspaces, activities, logistics. It needed a page of its own, on a dedicated subdomain, speaking to the person in charge of organising the stay.\n\nI designed and developed this landing page with Next.js and Tailwind CSS. The hero sets the scene before any argument: an aerial video of the estate, framed by photos of the venue, and a headline that unfolds phrase by phrase, from "Your stay at L'Hermitage, as a group, as a family" to "see you very soon!!", in 19 phrases that tell the story of the estate. Next comes "Let's build your experience": six building blocks to put the stay together, each backed by a figure from the venue. Over 100 beds, over 16 à la carte catering options, 6 modular workspaces, over 50 group activities, events for over 250 people, transport and logistics on request.\n\nThe rest of the page provides the proof: a gallery of seminars and team-building events held on site, the estate in figures (30 hectares, 100+ beds, 1h40 from Paris) and a strip of 38 organisations that have already stayed there. The booking path is deliberately direct: the "Book" button in the header, like each of the six blocks, opens the same contact panel with the venue's contact person, by email or phone, with her opening hours.\n\nOn the technical side, the page is prerendered and served statically from Vercel; images go through the Next.js optimisation component and every visual carries a descriptive alt text. The landing page joins the L'Hermitage web ecosystem I have been growing project after project: main website, treasure hunt, site for the ECOLISE European demonstrator.`,
    objectives: [
      "Give the group and corporate stays offer a dedicated page, separate from the third place's main website",
      "Let visitors feel the estate as soon as they land: forest, accommodation, workspaces",
      "Present a many-sided offer as clear building blocks, each backed by a figure from the venue",
      "Reassure organisers with pictures of past stays and references",
      "Bring every path back to direct contact with the venue's contact person",
    ],
    results: [
      "Landing page live on a dedicated subdomain of the L'Hermitage ecosystem",
      "Hero with an aerial video of the estate and a headline animated in 19 phrases that tell the story of the place",
      "Six building blocks to put a stay together: 100+ beds, 16+ catering options, 6 modular workspaces, 50+ activities, events for 250+ people, transport on request",
      "Gallery of seminars held on site and a strip of 38 client references",
      "\"Book\" button and blocks linked to the same contact panel, by email or phone",
    ],
    galleryAlt:
      "L'Hermitage stays landing page: header with Book button, photos of the accommodation and animated headline",
    tags: ["Social economy", "Third place", "Landing page", "Next.js", "Group stays"],
    cardTitle: "L'Hermitage · Stays",
    cardDescription:
      "Next.js landing page for L'Hermitage's group and corporate stays: estate video, six building blocks and direct booking.",
    cardAlt: "Landing page for L'Hermitage's group and corporate stays",
  },
  "aloyse-leledy-becue": {
    title: "Aloyse Leledy-Bécue",
    description:
      "Built the WordPress portfolio of filmmaker Aloyse Leledy-Bécue: 33 films presented in a scrolling strip, filterable by 12 themes, on a custom theme she manages herself.",
    detailedDescription: `Aloyse Leledy-Bécue is a filmmaker: documentary, artist film, short film, web. On her projects she takes on one or more roles: director, cinematographer, editor, voice-over. For a filmmaker, the portfolio is a working tool. Programmers, commissioners and collaborators need to browse the filmography, understand who did what and start a film without detours.\n\nI built a custom WordPress theme, designed like an editing table. On a dark background that leaves room for the images, the films scroll in a horizontal strip; each thumbnail shows its running time, from 2 to 109 minutes. One click opens the film in an overlay viewer, without leaving the page. A column of filters on the right sorts the filmography by theme: architecture, contemporary art, dance and performance, feminism, landscape, live performance, and six others.\n\nUnder the interface, each film is a content item in its own right in WordPress, classified along three axes: the theme, the role Aloyse held and the type of project (personal works, commissions, collaborations). These three project families also form the main navigation, alongside the biography and contact pages. Aloyse adds a film from the WordPress admin she already knows: it joins the strip and the filters with no technical intervention. The theme is a block theme (Full Site Editing: templates are edited in the WordPress editor, without code), and the interactions (scrolling, filters, viewer) rely on WordPress's native Interactivity API.\n\nThe result is a live portfolio that presents 33 films in a single view, filterable by 12 themes and 4 roles. On the visitor side, the site loads neither jQuery nor any third-party plugin: fewer updates, fewer vulnerabilities, fewer breakdowns.`,
    objectives: [
      "Present the whole filmography in an interface that leaves room for the images",
      "Let visitors browse films by theme, by role held and by type of project",
      "Start a film without leaving the page",
      "Give the filmmaker the autonomy to add and classify her films in WordPress",
    ],
    results: [
      "Live portfolio presenting 33 films, with their running time, in a horizontal scrolling strip",
      "Filters by 12 themes, plus navigation by 4 roles and 3 project families",
      "Overlay viewer: the film starts without a page change",
      "Custom WordPress theme, with neither jQuery nor third-party plugins loaded for visitors",
      "New films added from the WordPress admin, with no technical intervention",
    ],
    galleryAlt:
      "Films page of Aloyse Leledy-Bécue's portfolio: film thumbnails on a dark background in a horizontal scroll, with theme filters",
    tags: ["Freelancer", "Film", "Portfolio", "WordPress", "Custom theme"],
    cardDescription:
      "Custom WordPress portfolio for a filmmaker: 33 films in a scrolling strip, filterable by theme.",
    cardAlt: "Portfolio of filmmaker Aloyse Leledy-Bécue, Films page",
  },
  "hermitage-ecolise": {
    title: "L'Hermitage — ECOLISE European Demonstrator",
    description:
      "Built the one-page site announcing L'Hermitage's selection as one of the 15 European Demonstrators of ECOLISE's Regenerative Communities Fund: a clear narrative, concrete figures and a journey leading from the field to first contact.",
    detailedDescription: `In late 2025, ECOLISE — the European network of community-led initiatives on climate — selected fifteen places across five countries, out of nearly 70 applications, to become the demonstrators of its Regenerative Communities Fund, co-funded by the European Union (DEAR programme). L'Hermitage, a 30-hectare rural third place in Autrêches in the Oise, is one of them. That European mandate deserved more than a press release: it needed a dedicated site able to explain the commitment to very different audiences — local residents, public authorities, companies, researchers and the fourteen other places in the network.\n\nI designed and built a one-page site with Next.js and Tailwind CSS, structured as a narrative: the European commitment (who ECOLISE is, what a demonstrator is, the journey "from Brussels to Autrêches"), the 3Zero compass — zero exclusion, zero carbon, zero poverty —, the mission in three moves (experiment, share, inspire), the living laboratory, and then the six open worksites: hospitality, cooperation, agroecology, forest, social innovation and training. Each worksite is backed by a concrete figure from the place — 100+ beds, 100 cooperative members, 22 hectares of sustainably managed forest — staying true to the spirit of the place: proof through the field, not through rhetoric.\n\nOn the technical side, the page is fully prerendered and served statically from Vercel: anchor-based navigation, optimized and preloaded images, careful SEO and Open Graph metadata. The mandatory European co-funding notices (Funding Fairer Futures project, DEAR programme) are included in line with the fund's requirements.\n\nThe site slots into L'Hermitage's web ecosystem, which I've been growing project after project — main site, treasure hunt, retreats landing page — and closes the journey with three graded calls to action: visit the place, organise an offsite, build a partnership.`,
    objectives: [
      "Announce L'Hermitage's selection as one of ECOLISE's 15 European Demonstrators with a dedicated site",
      "Make a complex European scheme (fund, network, 3Zero compass) legible for varied audiences",
      "Showcase the six experimentation worksites, each backed by a concrete figure",
      "Steer visitors toward action: a visit, an offsite, a partnership, contact",
      "Deliver a light, fast page consistent with the existing ecosystem of sites",
    ],
    results: [
      "One-page site live on a dedicated subdomain of the L'Hermitage ecosystem",
      "A complete narrative: European commitment, 3Zero compass, mission, living laboratory and six worksites",
      "Page fully prerendered and served statically from the Vercel CDN",
      "European co-funding notices (DEAR programme) included in line with the fund's obligations",
      "Three graded calls to action: visit, organise an offsite, build a partnership",
    ],
    galleryAlt: "One-page site of L'Hermitage's ECOLISE European Demonstrator",
    tags: ["Social economy", "Third place", "One-page", "Next.js", "Europe"],
    cardTitle: "L'Hermitage — ECOLISE Demonstrator",
    cardDescription: "Next.js one-page announcing L'Hermitage's selection as one of the ECOLISE network's 15 European Demonstrators.",
  },
  reseauteurs: {
    title: "Réseauteurs",
    description:
      "Built Réseauteurs, France's national networking platform: a directory, an agenda and an interactive map bringing French professionals, events and business networks together in one place.",
    detailedDescription: `Professional networking in France is scattered across dozens of business networks — BNI, CJD, Dynabuy, Rotary, CPME… — each with its own members, agendas and formats. For a professional who wants to network, there's no way to get the full picture: who's active near me, which events are happening this week, which networks are worth the trip? Réseauteurs was born from that observation, with a clear stance: "Réseauteurs doesn't replace any network — it brings them together."\n\nI built the custom platform end to end with Next.js and Payload CMS: a directory of networkers filterable by city, sector and network; an events agenda (afterworks, breakfasts, conferences); and an interactive map that geolocates professionals and meetups across France, on OpenStreetMap tiles with geocoding via the data.gouv.fr Address API.\n\nBeyond browsing, Réseauteurs is a real product with its own business model: free member accounts, an attendance badge system (Bronze, Silver, Gold, Platinum) to gamify event participation, and a paid Réseauteur+ subscription — purchased and paid online via Stripe — that unlocks creating events and local networks.\n\nIt all rests on a foundation built to last: Next.js rendering optimized for SEO and performance, a Payload back-office for autonomous content management, strict security headers (CSP, HSTS) and Vercel hosting. The platform is live and ready to bring the French networking community together.`,
    objectives: [
      "Bring French professionals, events and business networks together on a single platform",
      "Give networking geographic visibility: a filterable directory and an interactive map",
      "Encourage event attendance through a badge system",
      "Monetise the platform with an online subscription unlocking event and network creation",
      "Lay a scalable, high-performance and secure technical foundation",
    ],
    results: [
      "Complete platform live: directory, agenda, map, member accounts and payment",
      "Networker directory filterable by city, sector and network",
      "Interactive map of professionals and events across France",
      "Gamification in production: Bronze, Silver, Gold and Platinum attendance badges",
      "Working freemium model: Réseauteur+ subscription paid online via Stripe",
    ],
    galleryAlt: "Réseauteurs platform: directory, agenda and map of professional networking",
    tags: ["Platform", "B2B networking", "Next.js", "Payload CMS", "Stripe"],
    cardDescription: "France's national networking platform: directory, agenda and map of business networks.",
    cardAlt: "Réseauteurs platform — directory and map of professional networking",
  },
  "arguin-marine": {
    title: "Arguin Marine",
    description:
      "Built the WordPress brochure site for Arguin Marine, a high-end boat-rental service on the Arcachon Basin: a simple, polished online presence that's easy to manage.",
    detailedDescription: `Arguin Marine offers high-end boat rentals on the Arcachon Basin. The business needed a simple, polished online presence — one that matched its positioning — to showcase its activity and make it easy to get in touch.\n\nI built a clean, uncluttered WordPress brochure site that puts the rental offer, the boats and the practical information front and centre, with a direct way to make contact. The site was designed to stay easy for the client to administer and to rank well on local searches (Arcachon Basin, Arcachon, boat rental).\n\nThe result is a professional, responsive and fast brochure site that gives Arguin Marine an image worthy of its high-end positioning and a simple contact channel for its customers.`,
    objectives: [
      "Give Arguin Marine a simple, polished and professional online presence",
      "Showcase the boat-rental offer and the practical information",
      "Make it easy for customers to get in touch",
      "Deliver a site that's easy to administer and optimized for local searches",
    ],
    results: [
      "Clean, uncluttered and responsive WordPress brochure site",
      "Rental offer and practical information put front and centre",
      "Direct contact channel for customers",
      "Site that's simple for the client to administer",
    ],
    galleryAlt: "Arguin Marine brochure site, boat rental on the Arcachon Basin",
    tags: ["SMB", "Boating", "Brochure site", "WordPress"],
    cardDescription: "WordPress brochure site for a high-end boat-rental service on the Arcachon Basin.",
  },
  "la-petite-vitrine": {
    title: "La Petite Vitrine",
    description:
      "Built La Petite Vitrine, a packaged go-live service for freelancers, very small businesses and artisans: profession-specific templates, filled with your content and published after validation, with hosting and maintenance handled.",
    detailedDescription: `Freelancers, small outfits and artisans need a clean, professional online presence — but they get stuck between two extremes: the custom-built site, too slow and too expensive, and the DIY builder, time-consuming and quickly botched. La Petite Vitrine was born from that gap — to offer a third path, simple and guided.\n\nI designed and built La Petite Vitrine, a platform that industrializes the creation of small profession-based sites. We start from a template suited to the profession (health, retail, services, wellness, leisure), I integrate the client's content, and the site goes live after validation. Every site follows a clear, proven structure: introduction, offering, practical info, contact, legal notices.\n\nUnder the hood it's a Next.js application (React, TypeScript, Tailwind): a catalogue of themed templates, an export-and-publish pipeline for the sites, and content stored on Vercel Blob. Hosting and maintenance are handled end to end — the client has nothing to install or administer. GDPR by default: no advertising, no trackers.\n\nThe result is a clear, no-surprise offer: €650 excl. VAT to go live (integration included), then from €14 excl. VAT/month for hosting and maintenance, with payment after scoping. A pilot programme of 10 projects (5 mental-health practices, 5 artisan workshops) documents the service with real, usable examples rather than promotional mock-ups.`,
    objectives: [
      "Give freelancers and very small businesses a professional online presence, without the complexity of a custom build or the hassle of a DIY builder",
      "Industrialize the creation of small profession-based sites from ready-to-publish templates",
      "Own the whole cycle: content integration, go-live, hosting and maintenance",
      "Guarantee a clear framework: fixed price, GDPR, no advertising or trackers",
    ],
    results: [
      "Clear, packaged offer: €650 excl. VAT to go live, from €14 excl. VAT/month for hosting and maintenance",
      "Next.js platform with a profession-based template catalogue and a publishing pipeline",
      "Turnkey sites delivered, with no installation or admin on the client's side",
      "Pilot programme of 10 projects (mental health and artisans) to document the service",
    ],
    galleryAlt: "La Petite Vitrine — go-live service for small profession-based sites",
    tags: ["Freelancers", "Small business", "Product", "Web App", "Next.js"],
    cardDescription: "A packaged go-live service for small profession-based sites, for freelancers and very small businesses.",
  },
  "peer-to-peer": {
    title: "Peer to Peer",
    description:
      "Built Peer to Peer, a free self-observation and mental-health recovery support platform: 14 tools that run right in the browser, with no account and no data ever sent.",
    detailedDescription: `Peer to Peer is an impact initiative by Next Impact: to give everyone free access to a toolbox for self-observation and mental-health recovery support, drawing on peer support and on existing methods and guides. The core challenge: offering sensitive tools — questionnaires, scales, pathways, journals — within a framework that absolutely protects people's privacy.\n\nI built a "local-first" web application: no account to create, nothing to install, and above all no data sent to any server. Everything a person enters stays in their own browser, for the duration of the session. This privacy requirement shaped the entire architecture — all processing happens client-side, which is both an ethical stance and a mark of trust for a vulnerable audience.\n\nThe platform brings together 14 tools in two families: 9 self-observation questionnaires and scales (Burns Inventory, RAS scale, negative thoughts, panic attacks, crisis plan…) and 5 guided pathways and journals (advance directives, living with psychosis, La Fleur de Patricia…). Three entry points are offered — pick a tool directly, follow a guided pathway, or explore freely — to respect each person's pace.\n\nThe non-judgmental tone and careful framing matter: the tools make no diagnosis, don't replace a healthcare professional and point users toward support resources. The result is a calm, fast and reassuring platform that makes recovery tools accessible to everyone, with no barriers and no data collection.`,
    objectives: [
      "Make mental-health self-observation tools freely accessible, with no barriers",
      "Guarantee absolute privacy: no account, no data sent to any server",
      "Offer several entry points (direct tool, guided pathway, free exploration) to respect each person's pace",
      "Frame the tools responsibly — no diagnosis, with signposting to support",
    ],
    results: [
      "14 freely accessible self-observation tools (9 questionnaires/scales, 5 pathways/journals)",
      "100% local processing: entries stay in the browser, no data transmitted",
      "No account or installation required — an immediate entry point",
      "A calm, reassuring experience suited to a sensitive audience",
    ],
    galleryAlt: "Peer to Peer mental-health self-observation platform",
    tags: ["Impact", "Mental health", "Web App", "Local-first", "Next.js"],
    cardDescription: "A free, fully local mental-health self-observation platform — no account required.",
  },
  "cafe-citoyen": {
    title: "Café Citoyen",
    description:
      "Brochure site for the Café Citoyen of Auger-Saint-Vincent: a Headless WordPress site with Next.js, to promote events and make booking easier for this community-driven non-profit.",
    detailedDescription: `The Café Citoyen of Auger-Saint-Vincent, a meeting place for citizens, wanted a brochure site to promote its activities and make contact easier. The goal was to create a modern, functional site that reflects the friendly spirit of the café.\n\nI built a Headless WordPress site with Next.js, delivering a smooth, fast user experience. The design is clean, putting events and news front and centre.\n\nThe site includes a regularly updated news section, a dedicated page for upcoming events, and a contact form to streamline reservations and enquiries.`,
    objectives: [
      "Build a brochure site for the Café Citoyen of Auger-Saint-Vincent",
      "Showcase the café's events and news",
      "Make it easy to get in touch and book",
    ],
    results: [
      "Modern, clean brochure site",
      "Up-to-date news and events section",
      "Working contact form",
    ],
    galleryAlt: "Café Citoyen homepage",
    tags: ["Non-profit", "WordPress", "Headless", "Next.js"],
    cardDescription: "Café Citoyen brochure site",
    cardAlt: "Café Citoyen brochure site",
  },
  "hermitage-jeu-de-piste": {
    title: "L'Hermitage – Treasure Hunt",
    description:
      "A mobile application (PWA) for the woodland estate of Tiers Lieu L'Hermitage. A playful, geolocated experience, installable on smartphones without app stores and working without a permanent connection.",
    detailedDescription: `Tiers Lieu L'Hermitage — a tailor-made retreat venue for companies and gatherings, set in a woodland estate — wanted to give teams on corporate retreats a playful, interactive way to explore the grounds. The goal: a mobile treasure hunt that runs smoothly deep in the forest, with no app-store download and no dependency on a stable connection.\n\nI built a Progressive Web App (PWA) with Next.js: no dedicated server, no account required. The app runs entirely on the visitor's smartphone and can be installed with a single tap from the browser onto the iOS or Android home screen, in full-screen mode like a native app.\n\nThe browser's native geolocation API triggers contextual riddles depending on where the players are in the estate. Progress and scores are persisted locally on the device (LocalStorage / IndexedDB) — the game stays playable offline and resumes exactly where it was left.\n\nThe game has been a hit, with stronger visitor engagement and a smooth, immediate user experience suited to outdoor use.`,
    objectives: [
      "Build a mobile application to explore the L'Hermitage woodland estate",
      "Deliver a playful, geolocated and interactive experience for visitors",
      "Enable store-free installation and offline operation",
    ],
    results: [
      "Mobile app (PWA) installable without going through iOS / Android stores",
      "Riddles triggered by the players' geolocation across the estate",
      "Progress and scores persisted locally, offline operation",
      "Retreat visitors actively engaged in exploring the estate",
    ],
    arbitrage: {
      consideredOptions: [
        "Native iOS/Android app published on the stores",
        "Classic mobile website used in the browser",
        "Progressive Web App (PWA), installable without stores",
      ],
      decision: "Next.js PWA, installable in one tap from the browser, no dedicated server.",
      rationale:
        "Native meant the cost and delays of publishing on two stores for an event-driven use case; a classic website couldn't deliver full-screen mode or offline play deep in the forest. The PWA provides instant installation, native geolocation and local persistence (LocalStorage / IndexedDB) — the game keeps running without network.",
    },
    testimonial: {
      content:
        "Thank you Agathe for the serious, creative work on the treasure hunt for the Tiers-Lieu L'Hermitage site. Co-creating this game with her was a pleasure — responsive, attentive and very efficient throughout. First test run with 120 people.",
      author: "Charlotte Bourez",
      position: "Community café manager, L'Hermitage",
    },
    galleryAlt: "Mobile treasure hunt application for the Tiers Lieu L'Hermitage woodland estate",
    tags: ["Social economy", "Mobile app", "PWA", "Geolocation", "Gamification", "Offline"],
    cardDescription: "Treasure hunt across the Tiers Lieu L'Hermitage woodland estate",
    cardAlt: "Treasure hunt across the Tiers Lieu L'Hermitage woodland estate",
  },
  "comme-des-fous-jeux": {
    title: "Comme des Fous – Online Games",
    description: "Online games for the participatory media outlet Comme des Fous",
    detailedDescription: `Comme des Fous, a participatory media outlet, wanted an online games section to drive deeper reader engagement. The goal was a playful, interactive experience on a Headless architecture for top-tier performance.\n\nWe built an online games section integrated into the Headless WordPress site with Next.js. The games are engaging and interactive, encouraging readers to spend more time on the site.\n\nThe games section has been a success, with stronger reader engagement and a smooth, responsive user experience.`,
    objectives: [
      "Build an online games section to engage readers",
      "Use a Headless architecture for better performance",
      "Deliver a playful, interactive user experience",
    ],
    results: [
      "Games section successfully integrated",
      "Stronger reader engagement with the games",
      "Smooth, responsive user experience",
    ],
    galleryAlt: "Online games on the Comme des Fous media outlet",
    tags: ["Media", "WordPress", "Headless", "Next.js"],
  },
  "comme-des-fous": {
    title: "Comme des Fous",
    description: "The website of the participatory media outlet Comme des Fous",
    detailedDescription: `Comme des Fous is a participatory media outlet that wanted to modernize its website by adopting a Headless architecture. The main goal was to improve the user experience while delivering top-tier performance.\n\nI migrated the existing site to a Headless architecture using WordPress as the content CMS and Next.js for the front end. This decoupling separated content management from rendering, unlocking far more flexibility and a major performance boost.\n\nThe new site delivers a smooth, responsive experience with drastically reduced load times. Editors kept exactly the same WordPress admin interface they were already used to, making the transition seamless.\n\nI also preserved all of the existing content and the WordPress site structure — only the front end changed — ensuring continuity for the outlet's loyal readers.`,
    objectives: [
      "Migrate the existing site to a Headless architecture",
      "Improve site performance and speed",
      "Deliver a better user experience",
    ],
    results: [
      "Load-time score from 56 to 98 on PageSpeed Insights",
      "Smooth, responsive user experience",
      "Editors' admin interface unchanged",
      "All existing WordPress content preserved",
    ],
    arbitrage: {
      consideredOptions: [
        "Rebuilding the classic WordPress (PHP) theme",
        "Full rewrite off WordPress (another CMS or custom build)",
        "Migrating to headless WordPress: WordPress kept as back-end, Next.js front",
      ],
      decision: "Headless WordPress — WordPress kept for the editorial team, Next.js for the public site.",
      rationale:
        "The editorial team knew the WordPress admin inside out and the site carried years of content: leaving WordPress meant a full editorial migration and retraining. A classic theme rebuild couldn't reach the performance targets. Headless delivered both: admin unchanged, all content preserved, and a PageSpeed score up from 56 to 98.",
    },
    testimonial: {
      content:
        "Agathe confirmed her Headless WordPress skills with a complete rebuild of commedesfous.com, with a user interface that works as well on desktop as on smartphone. Impeccable design, unmatched ergonomics, fast page loads. Agathe is attentive, responsive and meticulous. I highly recommend her.",
      author: "Joan Sidawy",
      position: "Architect & Community Manager, Comme des Fous",
    },
    galleryAlt: "Comme des Fous",
    tags: ["Media", "WordPress", "Headless", "Next.js"],
    cardTitle: "Comme des Fous – Headless WordPress Media",
    cardAlt: "The website of the Comme des Fous media outlet",
  },
  "next-event": {
    title: "Next Event – Headless WordPress Demo",
    description: "Demo site for an event ticketing platform.",
    detailedDescription:
      "Next Event is a demo site built to showcase an event ticketing solution running on Headless WordPress. The site highlights upcoming events, handles ticket management and delivers an optimal user experience.\n\nI built a Headless WordPress site with Next.js, delivering a smooth, fast user experience. The design is clean — events are front and centre and navigation is effortless.\n\nThe site features an event calendar, an integrated ticketing system and dedicated pages for each event.\n\nIt's fully responsive and SEO-optimized to attract as many visitors as possible and promote events effectively.",
    objectives: [
      "Showcase events professionally",
      "Streamline ticket and registration management",
      "Deliver a smooth, fast user experience",
    ],
    results: [
      "Working event calendar and management system",
      "Integrated, functional ticketing",
      "Smooth, responsive navigation",
    ],
    galleryAlt: "Next Event homepage",
    tags: ["Events", "WordPress", "Headless", "Next.js"],
    cardAlt: "Next Event demo site",
  },
  "les-etats-generaux-communaux": {
    title: "Les Etats Généraux Communaux",
    description: "Brochure site for Les Etats Généraux Communaux",
    detailedDescription:
      "Les Etats Généraux Communaux is a brochure site built to promote a citizen event aimed at boosting local participation. The site highlights resources, news and makes it easy to set up local groups.\n\nI built a Headless WordPress site with Next.js, delivering a smooth, fast user experience. The design is clean, with the event and its goals front and centre.\n\nThe site features a downloadable resources section, an event calendar and an interactive map of registered local groups.\n\nIt's fully responsive and SEO-optimized to draw as many visitors as possible and raise awareness of the initiative.",
    objectives: [
      "Showcase the event professionally",
      "Make it easy to set up local groups",
      "Highlight resources and news",
    ],
    results: [
      "Site shipped before the event date",
      "Growth in the number of local groups created",
      "Smooth, responsive navigation",
    ],
    galleryAlt: "Les Etats Généraux Communaux homepage",
    tags: ["Non-profit", "WordPress", "Headless", "Next.js"],
    cardAlt: "Brochure site for Les Etats Généraux Communaux",
  },
  "panorama-pub": {
    title: "Panorama Pub",
    description:
      "Launching Panorama Pub, the first online directory dedicated to promotional-products suppliers — a brand-new digital marketplace connecting buyers and suppliers in a still-fragmented sector.",
    detailedDescription: `The promotional-products market is one of the last B2B sectors without a reference platform: buyers (communication agencies, marketing departments, events teams) still rely on scattered searches, incomplete databases, and hours wasted finding the right supplier. Panorama Pub was born from that gap: build the directory that doesn't yet exist and become the digital reference for the sector.\n\nI took the project from concept to launch: structuring the supplier database, designing a sourcing-first user journey, creating rich and clear supplier profiles, building high-performance search, and shipping a back-office that lets the team enrich the catalogue autonomously. The goal wasn't just to deliver a website — it was to lay the foundations of a product built to grow: solid SEO to capture untapped demand, top-tier performance for durable rankings, and an architecture able to absorb thousands of new entries and future features (supplier accounts, lead routing, editorial content).\n\nShipped in 2 months, Panorama Pub is now live and ready to claim its market: a first-mover position, a platform that already stands on solid ground, and a clear roadmap to become the go-to source for sourcing promotional products in France.`,
    objectives: [
      "Claim an open market by creating the digital reference for promotional-products sourcing",
      "Centralise a fragmented and hard-to-compare supplier landscape",
      "Save buyers (agencies, marcomms, marketing teams) meaningful time in their sourcing",
      "Give suppliers qualified visibility in front of an engaged B2B audience",
      "Lay a technical foundation able to absorb catalogue and traffic growth",
    ],
    results: [
      "A platform unique in its segment — no equivalent in the French market",
      "Streamlined supplier sourcing: search, filter and compare in a few clicks",
      "Scalable catalogue: add, update and enrich supplier profiles autonomously",
      "Architecture built for SEO and growth, ready to scale",
      "Live in 2 months, from concept to production",
    ],
    arbitrage: {
      consideredOptions: [
        "Directory on WordPress + a directory plugin",
        "No-code stack (Webflow-style + external database)",
        "Custom Next.js + PostgreSQL application",
      ],
      decision: "Custom Next.js + PostgreSQL application with a dedicated back-office.",
      rationale:
        "A directory built to absorb thousands of entries and product features (supplier accounts, lead routing) outgrows what a WordPress plugin or a no-code stack can hold without debt: structured queries, high-performance search and programmatic SEO required a relational database and full rendering control. The custom build laid a scalable foundation from day one — shipped in 2 months.",
    },
    testimonial: {
      content:
        "Agathe is highly professional, responsive, and makes technical topics accessible to the client — I recommend her!",
      author: "Benoit Huberd",
      position: "Founder, Panorama Pub",
    },
    galleryAlt: "Panorama Pub online directory",
    tags: ["SMB", "B2B directory", "Marketplace", "Product launch"],
    cardDescription: "The first online directory of promotional-products suppliers",
    cardAlt: "Panorama Pub directory — promotional-products suppliers",
  },
  proditec: {
    title: "Proditec",
    description:
      "Brochure-site rebuild for an international industrial-robotics company.",
    detailedDescription: `Proditec, a company specializing in industrial robotics, needed a complete website rebuild to reflect its work and international standing. Their previous site was outdated, hard to navigate and to administer, and lacked multilingual support.\n\nI built a WordPress site with a responsive design and a technical, efficient interface for both end-users and admins, usable by everyone. The site is fully multilingual thanks to Polylang, letting visitors choose their preferred language.\n\nThe new site showcases Proditec's flagship products with precise machine specifications. Technical optimizations were applied to improve load times, reaching a PageSpeed score of 98 on both mobile and desktop.`,
    objectives: [
      "Improve the mobile experience",
      "Manage multilingual content",
      "Optimize site load speed",
    ],
    results: [
      "Accessibility score improved by 30%",
      "Support for 5 languages",
      "PageSpeed score improved from 45 to 98",
    ],
    testimonial: {
      content:
        "It was a pleasure working with Agathe on the rebuild of our multilingual site, and I can only recommend her services. Agathe stands out for how quickly she grasps business challenges and translates them into effective technical solutions. For our project, she built a custom landing page that perfectly reflects our brand identity, alongside a smooth, intuitive multilingual system.",
      author: "Christophe Riboulet",
      position: "CEO, Proditec",
    },
    galleryAlt: "Proditec homepage",
    tags: ["Corporate", "WordPress", "Polylang"],
    cardDescription: "Multilingual corporate site",
    cardAlt: "Proditec corporate site",
  },
  doleances: {
    title: "Les Doléances",
    description:
      "A Wikipedia-inspired brochure site to promote the work of Les Doléances.",
    detailedDescription:
      "Les Doléances, a newly formed non-profit, exists to make the citizens' grievances of 2018-2019 publicly available. To convey the community-driven, participatory spirit and the freedom of access to information, a template heavily inspired by Wikipedia was chosen.\n\nThe site is built on Headless WordPress with Next.js, delivering a smooth, fast user experience. The design is clean — the action and the cause take centre stage.\n\nThe site includes a map of local groups and a categorized articles section.\n\nIt's fully responsive and SEO-optimized to draw as many visitors as possible and raise public awareness of the non-profit's work.",
    objectives: [
      "Showcase the non-profit's work and projects",
      "Take cues from Wikipedia to convey the idea of open participation",
      "Drive citizen engagement",
    ],
    results: [
      "Interactive map of local groups",
      "Events agenda section",
      "Simplified administration via Headless WordPress",
    ],
    galleryAlt: "Les Doléances homepage",
    tags: ["WordPress", "Next.js", "Non-profit"],
    cardDescription: "Showcase for the citizens' grievances of 2018-2019",
    cardAlt: "Showcase for the Doléances",
  },
  sowee: {
    title: "Sowee",
    description:
      "Built a blog section for the portal of Sowee, a company specializing in energy solutions.",
    detailedDescription:
      "Sowee, a company specializing in energy solutions, wanted to add a blog section to its Drupal portal — but built on WordPress. The goal was to give the marketing team a space to publish articles on industry trends, innovations and consumer tips.\n\nI built a custom WordPress theme that strictly followed the mockups provided by the marketing team. The design is modern and clean, with intuitive navigation for readers.\n\nThe blog section lets the team easily publish articles, add images and manage categories.",
    objectives: [
      "Build a custom WordPress theme for the blog",
      "Strictly follow the mockups provided by the marketing team",
      "Deliver the project within 10 days",
    ],
    results: [
      "Custom theme successfully integrated",
      "Mockups and brand identity respected",
      "10-day deadline met",
      "Streamlined admin for the marketing team",
    ],
    galleryAlt: "Sowee blog section interface",
    tags: ["WordPress", "Blog", "Custom theme"],
    cardDescription: "Sowee blog section",
    cardAlt: "Sowee blog section",
  },
  "salon-de-la-carrosserie": {
    title: "Salon de la Carrosserie 2024",
    description:
      "Built a brochure site for the Salon de la Carrosserie 2024, with a modern design and an exhibitor sign-up area.",
    detailedDescription:
      "The Salon de la Carrosserie, a major event for industry professionals, needed a brochure site to promote the event and streamline exhibitor sign-ups. The goal was a modern, functional site that reflects the importance of the event.\n\nI built a WordPress site with a clean design and intuitive navigation. The homepage surfaces the key info on the event, exhibitors and partners.\n\nA dedicated sign-up area was set up so companies could register easily and manage their availability. The site is fully responsive and SEO-optimized.",
    objectives: [
      "Communicate about the event and its exhibitors",
      "Build a sign-up area for exhibitors",
      "Spotlight partners and sponsors",
      "Optimize SEO to attract visitors",
      "Make navigation and information access frictionless",
    ],
    results: [
      "Clear information about the event and exhibitors",
      "Exhibitor sign-up area with availability management",
      "Partners and sponsors spotlighted on the homepage",
    ],
    testimonial: {
      content:
        "Professionalism, real initiative, sharp judgement and complete responsiveness! Add to that the right mindset — someone who doesn't hesitate to go beyond the workload and the brief to raise the quality of the deliverable.",
      author: "Luc Poigniez",
      position: "Founder, Agence Créaclic",
    },
    galleryAlt: "Salon de la Carrosserie homepage",
    tags: ["WordPress", "Events", "Members area"],
    cardDescription: "Salon de la Carrosserie 2024 brochure site",
    cardAlt: "Salon de la Carrosserie 2024 brochure site",
  },
  hermitage: {
    title: "Tiers Lieu L'Hermitage",
    description:
      "Progressive incremental rebuild of the Tiers Lieu L'Hermitage brochure site.",
    detailedDescription:
      "Tiers Lieu L'Hermitage, a collaborative rural-innovation hub, wanted to modernize its brochure site while keeping its identity. The existing site was built on Divi, which was causing performance and stability issues.\n\nI led a progressive rebuild, switching to Elementor — a faster, more flexible page builder. The design was modernized to reflect L'Hermitage's identity while staying true to its values.\n\nFeatures were added to streamline recurring donations and donations earmarked for specific projects. The site is now stable, fast and easy to administer.",
    objectives: [
      "Move from the Divi builder to Elementor for better performance",
      "Move to a modern, clean design in continuity with the existing one",
      "Streamline recurring donations and project-earmarked donations",
      "Stabilize the site to eliminate recurring bugs",
    ],
    results: [
      "Successful migration from Divi to Elementor with better performance",
      "More modern, cleaner design that reflects L'Hermitage's identity",
      "Streamlined recurring and project-earmarked donations",
      "Site stabilized with significantly fewer bugs",
      "Performance gains: +30 points on PageSpeed score",
    ],
    // See CLIENT_TESTIMONIALS_EN: Jean Karinthi's quote now covers every
    // L'Hermitage case study, not just this one.
    galleryAlt: "Tiers Lieu L'Hermitage homepage",
    tags: ["Rebuild", "Impact", "WordPress"],
    cardDescription: "Tiers Lieu L'Hermitage brochure site",
    cardAlt: "Tiers Lieu L'Hermitage brochure site",
  },
  "erp-services": {
    title: "ERP Services",
    description:
      "Like-for-like rebuild of the brochure site of ERP Services, an engineering consultancy.",
    detailedDescription:
      "ERP Services, an engineering consultancy, needed a brochure-site rebuild to improve performance and security while keeping the existing visual identity. The site also needed to be easier for the in-house team to administer.\n\nI delivered a like-for-like rebuild of the existing site, with better performance and security. The design was lightly refreshed for improved readability and intuitive navigation.\n\nThe site spotlights ERP Services' flagship projects with detailed descriptions and high-quality photos. Contact channels were expanded to make it easier for prospective clients to get in touch.",
    objectives: [
      "Refresh the existing brochure site",
      "Improve performance and security",
      "Marginally refresh the design",
      "Organize content for better readability",
    ],
    results: [
      "Performance improved from 45 to 99 on mobile",
      "Flagship projects highlighted",
      "Expanded contact channels",
      "Improved site security",
    ],
    galleryAlt: "ERP Services service page",
    tags: ["WordPress", "Brochure site", "Rebuild"],
    cardDescription: "ERP Services brochure site",
    cardAlt: "ERP Services brochure site",
  },
  "senza-nature": {
    title: "Senza Nature",
    description:
      "Built an e-commerce site for selling natural and organic products.",
    detailedDescription:
      "Senza Nature, a company specializing in natural and organic products, needed end-to-end support and ongoing maintenance for its e-commerce site. The goal was to keep the online shop stable and high-performing while shipping continuous improvements.\n\nI set up end-to-end support — handling maintenance, updates and the necessary improvements. The site runs on WooCommerce, making product and order management easy.\n\nTechnical optimizations were applied to improve load times, achieving a high PageSpeed score on both mobile and desktop.",
    objectives: [
      "Maintain an online shop for selling natural products",
      "Ship site improvements on an ongoing basis",
      "Optimize site performance",
    ],
    results: [
      "Site stabilized with significantly fewer bugs",
      "Improved page load speed",
    ],
    testimonial: {
      content:
        "We have been working exclusively with Agathe for several months. Highly professional, fast and a great teacher — and excellent advice too! Our site is in good hands, and we highly recommend her.",
      author: "Laura Schorestene",
      position: "Founder, Senza Nature",
    },
    galleryAlt: "Senza Nature homepage",
    tags: ["E-commerce", "Woocommerce", "WordPress"],
    cardDescription: "Senza Nature e-commerce site",
    cardAlt: "Senza Nature e-commerce site",
  },
  "wagner-hamisky": {
    title: "Wagner Hamisky",
    description: "Built a brochure site for the Wagner Hamisky art gallery.",
    detailedDescription:
      "Wagner Hamisky, an art gallery specializing in art restoration, wanted a brochure site to showcase its artists and their works for its opening. The goal was to provide an exhibition space while making it easy for prospective buyers to get in touch.\n\nI built a WordPress site with a modern, clean design that puts the two artists' works front and centre. The site features an image gallery and detailed descriptions of the artworks.\n\nThe site is fully optimized for simple catalogue management, so the gallery can run it independently going forward.",
    objectives: [
      "Showcase the artists' and the gallery's works",
      "Build a simple, effective catalogue-management area",
      "Make it easy for prospective buyers to get in touch",
    ],
    results: [
      "Modern, clean brochure site",
      "Exhibition area for the artworks",
      "Detailed descriptions of the artworks",
      "Streamlined contact for prospective buyers",
    ],
    galleryAlt: "Wagner Hamisky homepage",
    tags: ["WordPress", "Art gallery", "Brochure site"],
    cardDescription: "Brochure site for the Wagner Hamisky gallery",
    cardAlt: "Wagner Hamisky brochure site",
  },
  mediatico: {
    title: "Mediatico",
    description:
      "Built an online media outlet for Mediatico, covering everything happening in France's social-economy sector.",
    detailedDescription:
      "Mediatico, an online media outlet covering France's social-economy sector, wanted to rebuild its media platform to showcase its articles and partners. The goal was an accessible, attractive information hub for readers.\n\nI built a WordPress site with a modern design and intuitive navigation. The site highlights recent articles, partners and sponsors, plus a dedicated area for visitor submissions.\n\nThe site is fully responsive and SEO-optimized, helping Mediatico reach a wide audience interested in the social-economy sector.",
    objectives: [
      "Modernize the existing WordPress theme",
      "Improve the user experience",
      "Allow visitors to submit articles for publication",
    ],
    results: [
      "Modern, professional site",
      "Dedicated area for partners and sponsors",
      "Site stabilized with significantly fewer bugs",
    ],
    galleryAlt: "Mediatico homepage",
    tags: ["WordPress", "Online media", "Full Site Editing"],
    cardDescription: "Mediatico brochure site",
    cardAlt: "Mediatico brochure site",
  },
  infralliance: {
    title: "Infralliance · Headless redesign",
    seoTitle: "Infralliance: site redesign with headless WordPress and Next.js",
    description:
      "Redesign of the website of Infralliance, the think & do tank of digital-infrastructure operators: the team still publishes in WordPress and builds its pages from 20 blocks, while the visible site is rebuilt with Next.js.",
    detailedDescription: `Infralliance is the think & do tank of digital-infrastructure operators: operators, hosting providers and institutions work there on a digital sovereignty built from the infrastructure up. I had built its first site in 2023, a WordPress site that shipped ahead of the launch event. Three years later, the collective has grown: members to present one by one, publications to share, an agenda, news. The site had to keep up, without the team changing tools.\n\nSo I rebuilt the site as headless WordPress. WordPress remains the publishing tool: the team builds its pages there from 20 blocks designed for the site (animated hero, manifesto, missions, governance, history timeline, member directory and member banner, agenda, journal, resources, contact) and manages 4 content types: members, publications, events and news. The site visitors see is a Next.js application: pages are generated ahead of time and updated as soon as content is published, with no technical intervention.\n\nThe hero sets the tone: a network of nodes lighting up, on a midnight-blue grid background that runs across the whole site. Each member has its own page. Publications are downloaded after identification: name, organisation and email address land in WordPress, where the team can see who downloaded what. From WordPress, a preview link shows a draft as it will appear once live, before publishing it.\n\nOn the search side, every page gets its metadata, its structured data and an automatically generated sharing image; whatever the team enters in WordPress takes priority. The site also publishes a news feed and an llms.txt file, the presentation intended for AI assistants. The visible site has its own server; WordPress lives on a subdomain separate from the public site.`,
    objectives: [
      "Redesign the 2023 site without changing the team's publishing tool",
      "Give the team blocks to build its pages itself, without a developer",
      "Present members, publications, the agenda and news as content in their own right",
      "Know who downloads the publications, to keep the network active",
      "Make the site readable by search engines and by AI assistants",
    ],
    results: [
      "Site live in November 2026, at the same address as the 2023 site",
      "20 page blocks and 4 content types (members, publications, events, news) managed in WordPress",
      "Pages generated ahead of time by Next.js and updated on every publication",
      "Publications downloadable after identification: name, organisation and email recorded in WordPress",
      "Draft preview from WordPress, structured data, generated sharing images and an llms.txt file",
    ],
    galleryAlt:
      "Homepage of the Infralliance website: menu, “Infralliance” title and a network of glowing nodes on a midnight-blue background",
    tags: ["Alliance", "Headless WordPress", "Next.js", "Redesign"],
    cardTitle: "Infralliance",
    cardDescription:
      "Headless WordPress and Next.js redesign of the website of the think & do tank of digital-infrastructure operators.",
    cardAlt: "Homepage of the Infralliance website, rebuilt as headless WordPress",
  },
  "connexion-plus": {
    title: "GEM Connexion",
    description:
      "Built a brochure site for GEM Connexion Plus, a Paris-based socio-cultural non-profit.",
    detailedDescription:
      "GEM Connexion Plus, a Paris-based mutual-support group (GEM), wanted a brochure site to give visibility to its activities and projects. The goal was a professional, modern space to attract new members and partners.\n\nI built a WordPress site with a clean design and intuitive navigation. The site highlights the GEM's activities and ongoing projects.\n\nA dedicated members' area was added so each member can publish their news and share their experiences. The site is fully responsive and SEO-optimized.",
    objectives: [
      "Give GEM Connexion visibility with partners and the public",
      "Let members publish their own news",
      "Make information about activities and projects accessible",
    ],
    results: [
      "Modern, professional brochure site",
      "Dedicated members' area for publishing news",
      "Streamlined contact for partners and the public",
    ],
    galleryAlt: "GEM Connexion homepage",
    tags: ["WordPress", "Brochure site", "Non-profit"],
    cardTitle: "Connexion Plus",
    cardDescription: "Connexion Plus brochure site",
    cardAlt: "Connexion Plus — freelance WordPress developer",
  },
  sdevo: {
    title: "SDEVO",
    description:
      "Built a grant-application management plugin for the Syndicat départemental des énergies du Val d'Oise.",
    detailedDescription:
      "The Syndicat départemental des énergies du Val d'Oise (SDEVO) wanted a WordPress plugin to manage grant applications from member municipalities. The goal was to let municipalities submit applications online and to make tracking easier for SDEVO.\n\nI built a custom plugin that lets municipalities submit grant applications through an intuitive UI. The plugin also handles application tracking, letting SDEVO centralize and follow up efficiently.\n\nThe plugin is fully integrated with WordPress, providing easy management and a streamlined admin experience for SDEVO users.",
    objectives: [
      "Let municipalities submit grant applications online",
      "Manage grant applications centrally",
      "Make application tracking easier for both municipalities and SDEVO",
    ],
    results: [
      "Custom WordPress plugin for grant management",
      "Intuitive UI for municipalities",
      "Streamlined application tracking for SDEVO",
    ],
    galleryAlt: "SDEVO grant-management page",
    tags: ["WordPress", "Custom plugin", "Grant management"],
    cardTitle: "Syndicat départemental d'énergie du Val d'Oise",
    cardDescription: "SDEVO grant-management plugin",
    cardAlt: "SDEVO grant-management plugin",
  },
  // ─── Automation drafts (chantier D2) — nothing invented: everything not
  // provided by the client stays [TO COMPLETE].
  "hermitage-veille": {
    title: "L'Hermitage — Sector and competitive intelligence on corporate stays",
    description:
      "Ongoing intelligence on the third-places sector, paired with a map of fifty competitors in the bespoke corporate stay market in heritage venues, sorted by offer type, with niches identified against market and competition.",
    detailedDescription: `L'Hermitage is a 30-hectare rural third place in Autrêches, in the Oise, run as a cooperative and selected as one of the fifteen European Demonstrators of the ECOLISE network. Part of its economic balance rests on hosting groups: corporate offsites, team stays, residencies. That revenue depends on two markets moving fast and in different directions — the third-places sector, with its public funding and fragile business models, and the corporate events market, with its squeezed budgets and rising sustainability requirements.\n\nBefore, information arrived in fragments: a conversation, a shared article, a call for tenders discovered too late. Nobody on the team had time to run structured intelligence, and more importantly nobody could precisely answer the question that matters when you lose a deal: who were we actually competing against, and on which criterion did we lose?\n\nI set up a two-tier AI-agent system. The first runs continuous sector intelligence on third places — funding, public schemes, business models, signs of fragility and closure. The second produced a deep competitive map of the corporate stay market in heritage venues: fifty players identified and sorted by offer type, from the integrated operator that has industrialised the residential offsite to the bare heritage monument rented without services, by way of the eco-venues telling the same impact story as L'Hermitage.\n\nThe working rule was the same as on all my intelligence assignments: every venue is verified at source, every capacity and every rate is recorded where it is published, and anything inferred is flagged as such. Unverifiable players are dropped rather than padding the count, and grey areas are listed as such at the end of the document.`,
    objectives: [
      "Establish who L'Hermitage is genuinely benchmarked against when a company looks for an offsite venue",
      "Sort those competitors by offer type rather than by geographic proximity alone",
      "Identify defensible niches by crossing market maturity with competitive density",
      "Keep track of a third-places sector whose funding and business models are shifting fast",
      "Replace information received by chance with curated information that arrives",
    ],
    results: [
      "50 competitors identified and sorted by offer type, from integrated operators to bare heritage venues",
      "Niches identified by crossing market maturity with competitive density",
      "Continuous sector intelligence on third places: public funding, business models, signs of fragility",
      "Visibility gap surfaced: nearly all competitors publish capacity and rates, L'Hermitage publishes neither",
      "Segment anchor price documented from competitors' own published rate cards",
      "Sustainability positioning made concrete: competitors have either the story or the certification procurement can act on, rarely both",
      "Number-one competitor identified outside the venue panel: companies themselves, which held 80 % of their events on their own premises in 2025, against 57 % a year earlier",
      "Underlying trend confirmed in favour of the positioning: châteaux and character properties went from roughly 20 % to 58 % of venues chosen over ten years",
      "Sector signal caught in time: the French state withdrawing from third-place funding in 2026, in a sector that draws on average 43 % of its revenue from public subsidies",
    ],
    arbitrage: {
      consideredOptions: [
        "Custom AI intelligence agent",
        "Business-tourism consultancy",
        "Trade-press subscription",
        "Manual monitoring by the team",
      ],
      decision:
        "An AI-agent system combining recurring sector intelligence on third places with a deep competitive map of the corporate stay market in heritage venues.",
      rationale:
        "Trade press informs you about a sector but never tells you who you lost a deal to. A consultancy delivers a study dated the day it is handed over, for a budget unrelated to that of a non-profit third place. And manual monitoring assumes time the team does not have. The agent produces the map in a few hours, cites every source, and can be re-run when the market moves: the value is not the report, it is the ability to redo it.",
    },
    solution:
      "Specialised research agents launched in parallel on each competitor family — integrated residential-offsite operators, heritage monuments and estates available for private hire, eco-venues and impact-led places, château hotels, booking platforms — then a dedicated agent on the sector context of third places and business tourism. Every venue kept is verified on its own pages: bed and room capacity, bundled services, published rates, operator, and any environmental or social claim. Results are consolidated into a single document: the competitor map by offer type, the reading of the niches, and an explicit list of what could not be verified.",
    galleryAlt: "Tiers Lieu L'Hermitage logo, a rural third place in the Oise",
    tags: ["AI", "Automation", "Monitoring", "Third place"],
    cardTitle: "L'Hermitage — Competitive intelligence by AI agents",
    cardDescription:
      "Sector intelligence on third places and a map of 50 competitors in the corporate stay market in heritage venues, by offer type.",
  },
  "urban-pousses-veille": {
    title: "Urban Pousses — Competitive intelligence and niche arbitration by AI agents",
    description:
      "Thirty competitors mapped across five offer types, eight niches compared on four criteria and a strategic recommendation, for a microgreens grower in the Oise — every player verified against the French company register.",
    detailedDescription: `Urban Pousses grows microgreens indoors in the Oise and sells them to chefs, local authorities and regional distributors. It is a niche business, and that niche has an awkward feature: it exists in no public statistics. Neither Agreste, nor FranceAgriMer, nor the market bulletins track microgreens. The only market figures available come from private research firms that copy one another and publish the same growth rate from one edition to the next on different baselines.\n\nThe result is a grower operating blind — with no view of who produces what, how far away, at what price, and above all no way to tell which of their growth ideas are realistic. Should they sell seeds? Train other growers? Sell turnkey containers? Go after school canteens? Each of those questions represents an investment, and none of them had a documented answer.\n\nI built a system of five research agents launched in parallel, each on one market segment: regional microgreens growers, industrial-scale indoor farming players, equipment and know-how suppliers, consumer market and distribution, and finally market context and trends. Every company cited is verified against the public company register — legal form, incorporation date, headcount, trading status — and every statement is flagged as either read at source or inferred.\n\nThat protocol produced two findings no keyword monitor would ever have surfaced. First, the market is not competitive but made up of regional near-monopolies, because the product does not travel: almost every verified grower delivers to its own catchment area only. Second, the Oise, the Somme and the Aisne are a blank spot — no active microgreens grower was identified there, cross-checked against the county's own directory of market gardeners. The strategic question was therefore not "how do we differentiate" but "how do we occupy an already empty territory before it closes".`,
    objectives: [
      "Establish who the real competitors are, how far away and on what positioning",
      "Separate the immediate threat from the structural one, and the competitor from the sales channel",
      "Assess honestly which diversification paths are accessible and which are traps",
      "Produce a recommendation on offer, positioning and commercial sequence — not a monitoring report",
      "Replace information hunted down case by case with curated information that arrives",
    ],
    results: [
      "30 competitors mapped across 5 offer types, each placed by real competitive proximity rather than distance alone",
      "8 niches compared on 4 criteria: maturity, accessibility for the business, three-year trend and incumbent competitors",
      "A recommendation in 3 parts: offer strategy, competitive strategy and commercial sequence",
      "Structural finding: no active microgreens grower identified across the Oise, the Somme and the Aisne",
      "Six liquidations verified on the register in four years in this market, two of them within 100 km of the production site",
      "One diversification path ruled out on evidence: five turnkey-equipment players disappeared between 2022 and 2026",
    ],
    arbitrage: {
      consideredOptions: [
        "Custom AI intelligence and analysis agent",
        "Consultancy or business-school assignment",
        "Keyword-based SaaS monitoring tool",
        "Manual monitoring by the owner",
      ],
      decision:
        "A system of AI agents specialised by market segment, launched in parallel, with systematic verification of every player against the public company register.",
      rationale:
        "A SaaS tool monitors keywords: it would have returned articles, not a market map, and it would never have spotted that three counties are empty — an absence triggers no alert. A consultancy charges several thousand euros for a study frozen on the day it is delivered. Manual monitoring costs the owner the time already spent in production. The agent builds the map in a few hours, cites every source, discards what it cannot verify, and can be re-run when the market moves. The value is not the document, it is the ability to redo it.",
    },
    solution:
      "Five research agents launched in parallel, one per market segment, under a shared and non-negotiable brief: cite only real, verifiable companies, systematically separate what was read at source from what was inferred, and report missing data as missing rather than filling it with estimates. Every player is cross-checked against the public company register to confirm existence and trading status — which allowed several apparent competitors to be dropped because they had ceased trading, and others to be reclassified because they did not produce what they seemed to. The deliverable consolidates the map by offer type, the niche comparison table, the recommendation, and an explicit list of the points left unverified.",
    galleryAlt: "Urban Pousses logo, microgreens grower in the Oise",
    tags: ["AI", "Automation", "Monitoring", "Market research"],
    cardTitle: "Urban Pousses — Competitive intelligence by AI agents",
    cardDescription:
      "30 competitors mapped across 5 offer types, 8 niches compared and a strategic recommendation for a microgreens grower.",
  },
};

// ─── Témoignages au niveau du client ───────────────────────────────────────

/**
 * Une recommandation qui porte sur le travail en général, et non sur un projet
 * précis, vaut pour toutes les fiches du même client. Elle sert de repli quand
 * une fiche n'a pas de citation propre ; une citation spécifique au projet,
 * quand elle existe, reste prioritaire (elle en dit toujours plus).
 */
type Testimonial = NonNullable<CaseStudyContent["testimonial"]>;

const CLIENT_TESTIMONIALS_FR: Record<string, Testimonial> = {
  hermitage: {
    content:
      "Agathe est une remarquable professionnelle, très compétente sur les questions techniques, la veille quant à l'évolution des technologies, et systèmes. Egalement capable de donner des conseils stratégiques, sur le fond et la forme des contenus, Agathe est très attentive aux besoins exprimés, en amont comme dans la réalisation des missions convenues, elle est très réactive pendant l'exécution des missions. Je recommande sans réserves.",
    author: "Jean Karinthi",
    position: "Fondateur, Tiers Lieu L'Hermitage",
  },
};

const CLIENT_TESTIMONIALS_EN: Record<string, Testimonial> = {
  hermitage: {
    content:
      "Agathe is an outstanding professional, highly skilled on technical matters and on tracking the evolution of technologies and systems. Equally able to give strategic advice on both the substance and the form of content, Agathe is very attentive to the needs expressed — both up front and during delivery — and is very responsive throughout. I recommend her without reservation.",
    author: "Jean Karinthi",
    position: "Founder, Tiers Lieu L'Hermitage",
  },
};

function getClientTestimonial(
  locale: Locale,
  clientId: string | null,
): Testimonial | undefined {
  if (!clientId) return undefined;
  const map = locale === "en" ? CLIENT_TESTIMONIALS_EN : CLIENT_TESTIMONIALS_FR;
  return map[clientId] ?? CLIENT_TESTIMONIALS_FR[clientId];
}

// ─── Result highlights (per slug, per locale) ──────────────────────────────

const RESULT_HIGHLIGHTS_FR: Record<string, ResultHighlight[]> = {
  // Relevé sur la landing déployée (21/11/2026). TODO(Agathe): délai, adhésions au groupe pilote si disponibles
  resems: [
    { value: "1 page", label: "Du principe du réseau à l'adhésion au groupe pilote" },
    { value: "4 étapes", label: "Un échange raconté de bout en bout, au défilement" },
    { value: "6 photos", label: "En bandeau animé, une par verbe du réseau" },
  ],
  // Démo. Relevé dans content/themes/glass-restaurant/fr.json (lapetitevitrine-front), 21/11/2026.
  "maison-verjus": [
    { value: "4 champs", label: "Pour réserver dès le premier écran" },
    { value: "4 menus", label: "De 98 € à 245 €, avec leurs plats" },
    { value: "1 fichier", label: "Pour tous les textes, les prix et les images" },
  ],
  // Démo. Relevé dans content/themes/brutal-formatrice-rh/fr.json (lapetitevitrine-front), 21/11/2026.
  "verdier-rh": [
    { value: "2 publics", label: "Présentés au même niveau, dès le haut de page" },
    { value: "6 profils", label: "Chacun avec son offre, son format et son financement" },
    { value: "6 prestations", label: "Avec tarifs hors taxes, filtrables par type" },
  ],
  // Archive Substack publique relevée le 14/10/2026 + skill `newsletter-hebdo`.
  // TODO(Agathe): remplacer un chiffre par le nombre d'abonnés si tu veux le publier.
  "newsletter-veille-ia": [
    { value: "22 éditions", label: "Publiées du 18 mai au 13 octobre 2026" },
    { value: "4 à 5 min", label: "De lecture par édition, 900 à 1 300 mots" },
    { value: "7 à 10 jours", label: "De veille passés au crible pour choisir chaque sujet" },
  ],
  // Relevé dans le dépôt signaux-faibles (git log, CLAUDE.md, docs/api-veille.md), 13/10/2026.
  "signaux-faibles": [
    { value: "3 semaines", label: "Du premier au dernier commit du dispositif" },
    { value: "7 écrans", label: "Dans l'espace de chaque organisation" },
    { value: "8 lignes", label: "Pour l'essentiel de chaque édition, contrôlé avant envoi" },
  ],
  // Relevé sur le site en ligne (26/09/2026). TODO(Agathe): PageSpeed / délai / demandes de séjour si disponibles
  "hermitage-sejours": [
    { value: "6 briques", label: "Pour composer un séjour sur mesure" },
    { value: "38 références", label: "Clients affichés en bandeau" },
    { value: "Pré-rendue", label: "Page servie en statique depuis Vercel" },
  ],
  // Compté sur le site en ligne (API WordPress, 26/09/2026). TODO(Agathe): PageSpeed / délai si disponibles
  "aloyse-leledy-becue": [
    { value: "33 films", label: "Présentés dans une seule vue" },
    { value: "12 thématiques", label: "Pour filtrer la filmographie" },
    { value: "Sur mesure", label: "Thème WordPress dédié" },
  ],
  // TODO(Agathe): remplacer par des chiffres projet réels si disponibles (PageSpeed, délai…)
  "hermitage-ecolise": [
    { value: "1 des 15", label: "Démonstrateurs européens ECOLISE" },
    { value: "6 chantiers", label: "Expérimentations mises en récit" },
    { value: "100%", label: "Page pré-rendue, servie en statique" },
  ],
  // TODO(Agathe): remplacer par des chiffres réels si disponibles (PageSpeed, membres, délai…)
  reseauteurs: [
    { value: "3 mois", label: "Du concept à la mise en ligne" },
    { value: "1 plateforme", label: "Tous les réseaux d'affaires réunis" },
    { value: "Freemium", label: "Abonnement en ligne via Stripe" },
  ],
  "arguin-marine": [
    { value: "Vitrine", label: "Présence en ligne clé en main" },
    { value: "WordPress", label: "Site simple à administrer" },
    { value: "Arcachon", label: "Location de bateaux haut de gamme" },
  ],
  "la-petite-vitrine": [
    { value: "+10", label: "Templates déployables" },
    { value: "-1 mois", label: "de développement" },
    { value: "GEO", label: "Optimisé" },
  ],
  "peer-to-peer": [
    { value: "14", label: "Outils en accès libre" },
    { value: "100%", label: "Local — aucune donnée envoyée" },
    { value: "0 compte", label: "Sans inscription ni installation" },
  ],
  "panorama-pub": [
    { value: "1er", label: "Annuaire du secteur en France" },
    { value: "2 mois", label: "Du concept à la mise en ligne" },
    { value: "B2B", label: "Sourcing fournisseurs simplifié" },
  ],
  "cafe-citoyen": [
    { value: "+20%", label: "Visites du lieu" },
    { value: "x3", label: "Abonnements à la newsletter" },
    { value: "Headless", label: "Architecture Next.js" },
  ],
  "comme-des-fous-jeux": [
    { value: "15 jours", label: "Délai de livraison" },
    { value: "100%", label: "Expérience interactive" },
    { value: "Headless", label: "Architecture Next.js" },
  ],
  "hermitage-jeu-de-piste": [
    { value: "4 semaines", label: "Délai de réalisation" },
    { value: "Gamification", label: "Découverte active du domaine" },
    { value: "Appli mobile", label: "PWA native" },
  ],
  "comme-des-fous": [
    { value: "98/100", label: "Score PageSpeed" },
    { value: "+42 pts", label: "Gain de performance" },
    { value: "0 interruption", label: "Pour les rédacteurs" },
  ],
  "next-event": [
    { value: "3 semaines", label: "Délai de réalisation" },
    { value: "Agenda", label: "Gestion des événements" },
    { value: "Billetterie", label: "Intégrée et fonctionnelle" },
  ],
  "les-etats-generaux-communaux": [
    { value: "4 semaines", label: "Délai de réalisation" },
    { value: "J-0", label: "Livré avant l'événement" },
    { value: "Carte", label: "Groupes locaux interactifs" },
  ],
  proditec: [
    { value: "98/100", label: "Score PageSpeed" },
    { value: "+30%", label: "Accessibilité améliorée" },
    { value: "5 langues", label: "Support multilingue" },
  ],
  doleances: [
    { value: "2 mois", label: "Délai de réalisation" },
    { value: "Carte", label: "Groupes locaux interactifs" },
    { value: "Headless", label: "Architecture Next.js" },
  ],
  sowee: [
    { value: "5 jours", label: "Délai de livraison" },
    { value: "100%", label: "Fidélité aux maquettes" },
    { value: "Autonomie", label: "Pour l'équipe marketing" },
  ],
  "salon-de-la-carrosserie": [
    { value: "15 jours", label: "Délai de livraison" },
    { value: "Inscriptions", label: "Espace exposants en ligne" },
    { value: "SEO", label: "Référencement optimisé" },
  ],
  hermitage: [
    { value: "+30 pts", label: "Score PageSpeed" },
    { value: "Elementor", label: "Migration depuis Divi" },
    { value: "Dons", label: "Récurrents et dédiés" },
  ],
  "erp-services": [
    { value: "99/100", label: "Score PageSpeed mobile" },
    { value: "+54 pts", label: "Gain de performance" },
    { value: "2 semaines", label: "Délai de livraison" },
  ],
  "senza-nature": [
    { value: "-90%", label: "Réduction des bugs" },
    { value: "+50%", label: "Vitesse de chargement" },
    { value: "Continu", label: "Accompagnement depuis 2024" },
  ],
  "wagner-hamisky": [
    { value: "3 semaines", label: "Délai de livraison" },
    { value: "2 artistes", label: "Exposés en ligne" },
    { value: "Autonomie", label: "Gestion du catalogue" },
  ],
  mediatico: [
    { value: "4 semaines", label: "Délai de réalisation" },
    { value: "FSE", label: "Full Site Editing WordPress" },
    { value: "0 bug", label: "Stabilisation réussie" },
  ],
  // Comptés dans le dépôt du projet (catalogue des blocs ACF, types de contenu
  // WPGraphQL) le 2026-11-21 ; délai donné par Agathe. TODO(Agathe): PageSpeed si disponible
  infralliance: [
    { value: "20 blocs", label: "Pour composer les pages dans WordPress" },
    { value: "4 types", label: "Membres, publications, événements, actualités" },
    { value: "2 mois", label: "Délai de réalisation" },
  ],
  "connexion-plus": [
    { value: "4 semaines", label: "Délai de réalisation" },
    { value: "Co-construction", label: "Ateliers participatifs" },
    { value: "Membres", label: "Publication autonome" },
  ],
  sdevo: [
    { value: "3 semaines", label: "Délai de livraison" },
    { value: "Plugin", label: "Solution sur-mesure" },
    { value: "100%", label: "Suivi simplifié" },
  ],
};

const RESULT_HIGHLIGHTS_EN: Record<string, ResultHighlight[]> = {
  // Demo. Taken from content/themes/glass-restaurant/fr.json (lapetitevitrine-front), 2026-11-21.
  "maison-verjus": [
    { value: "4 fields", label: "To book from the first screen" },
    { value: "4 menus", label: "From €98 to €245, with their dishes" },
    { value: "1 file", label: "For all texts, prices and images" },
  ],
  // Demo. Taken from content/themes/brutal-formatrice-rh/fr.json (lapetitevitrine-front), 2026-11-21.
  "verdier-rh": [
    { value: "2 audiences", label: "Presented at the same level, from the top of the page" },
    { value: "6 profiles", label: "Each with its offer, its format and its funding" },
    { value: "6 services", label: "With prices excluding VAT, filterable by type" },
  ],
  // Taken from the deployed landing page (2026-11-21). TODO(Agathe): delivery time, pilot group sign-ups if available
  resems: [
    { value: "1 page", label: "From the network's principle to joining the pilot group" },
    { value: "4 steps", label: "An exchange told from end to end, on scroll" },
    { value: "6 photos", label: "In an animated strip, one per verb of the network" },
  ],
  "newsletter-veille-ia": [
    { value: "22 editions", label: "Published from 18 May to 13 October 2026" },
    { value: "4 to 5 min", label: "Reading time per edition, 900 to 1,300 words" },
    { value: "7 to 10 days", label: "Of monitoring screened to pick each topic" },
  ],
  "signaux-faibles": [
    { value: "3 weeks", label: "From the first to the last commit of the system" },
    { value: "7 screens", label: "In each organisation's space" },
    { value: "8 lines", label: "For the key points of each edition, checked before sending" },
  ],
  // Taken from the live site (2026-09-26). TODO(Agathe): PageSpeed / delivery time / stay enquiries if available
  "hermitage-sejours": [
    { value: "6 blocks", label: "To build a tailor-made stay" },
    { value: "38 references", label: "Client logos shown in a strip" },
    { value: "Prerendered", label: "Page served statically from Vercel" },
  ],
  // Counted on the live site (WordPress API, 2026-09-26). TODO(Agathe): PageSpeed / delivery time if available
  "aloyse-leledy-becue": [
    { value: "33 films", label: "Presented in a single view" },
    { value: "12 themes", label: "To filter the filmography" },
    { value: "Custom", label: "Dedicated WordPress theme" },
  ],
  // TODO(Agathe): replace with real project figures if available (PageSpeed, delivery time…)
  "hermitage-ecolise": [
    { value: "1 of 15", label: "ECOLISE European Demonstrators" },
    { value: "6 worksites", label: "Experiments turned into a narrative" },
    { value: "100%", label: "Prerendered, statically served page" },
  ],
  // TODO(Agathe): replace with real figures if available (PageSpeed, members, delivery time…)
  reseauteurs: [
    { value: "3 months", label: "From concept to launch" },
    { value: "1 platform", label: "All business networks in one place" },
    { value: "Freemium", label: "Online subscription via Stripe" },
  ],
  "arguin-marine": [
    { value: "Brochure", label: "Turnkey online presence" },
    { value: "WordPress", label: "Easy for the client to manage" },
    { value: "Arcachon", label: "High-end boat rental" },
  ],
  "la-petite-vitrine": [
    { value: "€650", label: "Site live, integration included" },
    { value: "€14/mo", label: "Hosting & maintenance handled" },
    { value: "GDPR", label: "No ads, no trackers" },
  ],
  "peer-to-peer": [
    { value: "14", label: "Freely accessible tools" },
    { value: "100%", label: "Local — no data sent" },
    { value: "0 account", label: "No sign-up, no install" },
  ],
  "panorama-pub": [
    { value: "1st", label: "Industry directory in France" },
    { value: "2 months", label: "From concept to launch" },
    { value: "B2B", label: "Streamlined supplier sourcing" },
  ],
  "cafe-citoyen": [
    { value: "+20%", label: "On-site visits" },
    { value: "x3", label: "Newsletter signups" },
    { value: "Headless", label: "Next.js architecture" },
  ],
  "comme-des-fous-jeux": [
    { value: "15 days", label: "Delivery time" },
    { value: "100%", label: "Interactive experience" },
    { value: "Headless", label: "Next.js architecture" },
  ],
  "hermitage-jeu-de-piste": [
    { value: "4 weeks", label: "Build time" },
    { value: "Gamification", label: "Active estate discovery" },
    { value: "Mobile app", label: "Native PWA" },
  ],
  "comme-des-fous": [
    { value: "98/100", label: "PageSpeed score" },
    { value: "+42 pts", label: "Performance gain" },
    { value: "0 disruption", label: "For the editorial team" },
  ],
  "next-event": [
    { value: "3 weeks", label: "Build time" },
    { value: "Agenda", label: "Event management" },
    { value: "Ticketing", label: "Integrated and functional" },
  ],
  "les-etats-generaux-communaux": [
    { value: "4 weeks", label: "Build time" },
    { value: "D-0", label: "Shipped before the event" },
    { value: "Map", label: "Interactive local groups" },
  ],
  proditec: [
    { value: "98/100", label: "PageSpeed score" },
    { value: "+30%", label: "Accessibility improved" },
    { value: "5 languages", label: "Multilingual support" },
  ],
  doleances: [
    { value: "2 months", label: "Build time" },
    { value: "Map", label: "Interactive local groups" },
    { value: "Headless", label: "Next.js architecture" },
  ],
  sowee: [
    { value: "5 days", label: "Delivery time" },
    { value: "100%", label: "Mockup fidelity" },
    { value: "Autonomy", label: "For the marketing team" },
  ],
  "salon-de-la-carrosserie": [
    { value: "15 days", label: "Delivery time" },
    { value: "Sign-ups", label: "Online exhibitor area" },
    { value: "SEO", label: "Search-optimized" },
  ],
  hermitage: [
    { value: "+30 pts", label: "PageSpeed score" },
    { value: "Elementor", label: "Migration from Divi" },
    { value: "Donations", label: "Recurring and earmarked" },
  ],
  "erp-services": [
    { value: "99/100", label: "Mobile PageSpeed score" },
    { value: "+54 pts", label: "Performance gain" },
    { value: "2 weeks", label: "Delivery time" },
  ],
  "senza-nature": [
    { value: "-90%", label: "Bug reduction" },
    { value: "+50%", label: "Load speed" },
    { value: "Ongoing", label: "Support since 2024" },
  ],
  "wagner-hamisky": [
    { value: "3 weeks", label: "Delivery time" },
    { value: "2 artists", label: "Showcased online" },
    { value: "Autonomy", label: "Catalogue management" },
  ],
  mediatico: [
    { value: "4 weeks", label: "Build time" },
    { value: "FSE", label: "WordPress Full Site Editing" },
    { value: "0 bugs", label: "Stabilization shipped" },
  ],
  infralliance: [
    { value: "20 blocks", label: "To build pages in WordPress" },
    { value: "4 types", label: "Members, publications, events, news" },
    { value: "2 months", label: "Build time" },
  ],
  "connexion-plus": [
    { value: "4 weeks", label: "Build time" },
    { value: "Co-design", label: "Participatory workshops" },
    { value: "Members", label: "Self-service publishing" },
  ],
  sdevo: [
    { value: "3 weeks", label: "Delivery time" },
    { value: "Plugin", label: "Bespoke solution" },
    { value: "100%", label: "Tracking simplified" },
  ],
};

// ─── Helpers ───────────────────────────────────────────────────────────────

function pickContent(locale: Locale): Record<string, CaseStudyContent> {
  return locale === "en" ? CONTENT_EN : CONTENT_FR;
}

export interface CaseStudyQueryOptions {
  /** Inclure les brouillons (previews du chantier D). Défaut : false. */
  includeDrafts?: boolean;
}

function visibleMeta(options?: CaseStudyQueryOptions): CaseStudyMeta[] {
  return options?.includeDrafts ? META : META.filter((m) => m.statut === "publie");
}

export function getCaseStudies(
  locale: Locale,
  options?: CaseStudyQueryOptions,
): CaseStudy[] {
  const content = pickContent(locale);
  return visibleMeta(options).map((meta) => {
    const c = content[meta.slug] ?? CONTENT_FR[meta.slug];
    return {
      ...meta,
      ...c,
      // Citation propre au projet si elle existe, sinon celle du client.
      testimonial: c.testimonial ?? getClientTestimonial(locale, meta.clientId),
      gallery: { url: meta.galleryUrl, alt: c.galleryAlt },
    };
  });
}

export function getCaseStudy(
  locale: Locale,
  slug: string,
  options?: CaseStudyQueryOptions,
): CaseStudy | undefined {
  return getCaseStudies(locale, options).find((s) => s.slug === slug);
}

export function getResultHighlights(
  locale: Locale,
  slug: string,
): ResultHighlight[] | undefined {
  const map = locale === "en" ? RESULT_HIGHLIGHTS_EN : RESULT_HIGHLIGHTS_FR;
  return map[slug];
}

export function getAllSlugs(options?: CaseStudyQueryOptions): string[] {
  return visibleMeta(options).map((m) => m.slug);
}

export function formatDelai(delai: Delai, locale: Locale): string {
  if ("depuis" in delai) {
    return locale === "en" ? `since ${delai.depuis}` : `depuis ${delai.depuis}`;
  }
  const { value, unit } = delai;
  if (locale === "en") {
    const units = { jours: "day", semaines: "week", mois: "month" } as const;
    return `${value} ${units[unit]}${value > 1 ? "s" : ""}`;
  }
  const singulier = { jours: "jour", semaines: "semaine", mois: "mois" } as const;
  return value > 1 && unit !== "mois" ? `${value} ${unit}` : `${value} ${singulier[unit]}`;
}

/** Projection légère pour les cartes de la liste — cas publiés uniquement. */
export interface CaseStudyCard {
  slug: string;
  famille: FamilleKey;
  /** Onglet de la liste, déduit de la famille et de l'offre (ongletDe). */
  onglet: OngletKey;
  /** Rang dans la vue par défaut « Sélection » de la liste ; null = absent. */
  featured: number | null;
  link: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  isDemo: boolean;
  highlight?: ResultHighlight;
}

/**
 * Études de cas vidéo (page démo) : cas publiés disposant d'une vidéo YouTube,
 * triés des plus récents aux plus anciens. Mois inconnu = fin d'année, pour que
 * les projets fraîchement livrés restent en tête.
 */
export function getVideoCaseStudies(locale: Locale): CaseStudy[] {
  const score = (s: CaseStudy) => (s.date.year ?? 0) * 100 + (s.date.month ?? 12);
  return getCaseStudies(locale)
    .filter((s) => s.youtubeVideoId)
    .sort((a, b) => score(b) - score(a));
}

export function getCaseStudyCards(locale: Locale): CaseStudyCard[] {
  const content = pickContent(locale);
  return visibleMeta().map((meta) => {
    const c = content[meta.slug] ?? CONTENT_FR[meta.slug];
    return {
      slug: meta.slug,
      famille: meta.famille,
      onglet: ongletDe(meta),
      featured: meta.featured,
      link: `/etudes-de-cas/${meta.slug}`,
      image: meta.cardImageUrl ?? meta.galleryUrl,
      alt: c.cardAlt ?? c.galleryAlt,
      title: c.cardTitle ?? c.title,
      description: c.cardDescription ?? c.description,
      isDemo: meta.isDemo ?? false,
      highlight: getResultHighlights(locale, meta.slug)?.[0],
    };
  });
}
