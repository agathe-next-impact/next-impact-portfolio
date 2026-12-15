import type { ProfileId } from "@/lib/documentation-profiles";
import type { OngletKey } from "@/lib/case-studies-data";
import type { Locale } from "@/i18n/routing";
import {
  CASE_STUDIES_PAGE_VARIANTS_EN,
  ABOUT_PAGE_VARIANTS_EN,
  EXPANDABLE_CARDS_VARIANTS_EN,
} from "@/lib/homepage-profiles-en";

// ─── Variantes des cartes expandables ───────────────────────────────────────

export interface ExpandableCardVariant {
  title: string;
  description: string;
  src: string;
  ctaText: string;
  ctaLink: string;
}

// ─── Variantes page Études de cas ────────────────────────────────────────────

export interface CaseStudiesPageVariant {
  titre: string;
  sousTitre: string;
  /** Onglet ouvert à l'arrivée (voir Realisations) ; plus d'onglet « Tous ». */
  defaultTab: OngletKey;
  tabsLabel: string;
  ctaLabel: string;
  ctaHref: string;
  ctaDescription: string;
  projectHighlightLabel?: string;
}

export const CASE_STUDIES_PAGE_VARIANTS: Record<
  ProfileId | "default",
  CaseStudiesPageVariant
> = {
  default: {
    titre: "Études de cas",
    sousTitre:
      "Chaque projet raconte une décision : pourquoi cette techno, ce budget, ce délai — et ce que ça a donné.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filtrer par famille",
    ctaLabel: "Discuter de votre projet",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Vous avez un projet similaire ? Échangeons sur vos besoins et vos objectifs.",
  },
  decideur: {
    titre: "Nos études de cas clients",
    sousTitre:
      "Des projets concrets avec des résultats mesurables : performance, SEO et conversion au service de la croissance.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filtrer par secteur",
    ctaLabel: "Évaluer mon projet",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Vous souhaitez des résultats similaires pour votre organisation ? Discutons de votre ROI potentiel.",
    projectHighlightLabel: "Résultats clés",
  },
  utilisateur: {
    titre: "Des sites simples et performants",
    sousTitre:
      "Des sites que leurs propriétaires gèrent au quotidien avec WordPress — simplement, sans compétence technique.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Explorer les projets",
    ctaLabel: "Voir une démo",
    ctaHref: "/demo",
    ctaDescription:
      "Envie de voir à quoi ressemble la gestion de contenu au quotidien ? Découvrez une démonstration en direct.",
  },
  developpeur: {
    titre: "Études de cas techniques",
    sousTitre:
      "Sites WordPress classiques optimisés, Headless WordPress + Next.js, web apps sur-mesure et PWA mobiles. API REST, WPGraphQL, PostgreSQL. Détails techniques de chaque projet.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filtrer par architecture",
    ctaLabel: "Explorer la documentation",
    ctaHref: "/documentation",
    ctaDescription:
      "Plongez dans l'architecture technique : guides d'implémentation, patterns et choix de stack détaillés.",
  },
};

// ─── Variantes page À propos ─────────────────────────────────────────────────

export interface AboutPageVariant {
  titre: string;
  sousTitre: string;
  manifesteIntro: string;
  manifesteAccroche: string;
  piliers: {
    icon: string;
    title: string;
    description: string;
    items: string[];
  }[];
  citation: string;
  ctaLabel: string;
  ctaHref: string;
  ctaDescription: string;
}

export const ABOUT_PAGE_VARIANTS: Record<
  ProfileId | "default",
  AboutPageVariant
> = {
  default: {
    titre: "A propos",
    sousTitre:
      "Deux savoir-faire complémentaires : moderniser les sites WordPress qui en valent la peine, et bâtir des applications web et mobiles sur-mesure quand WordPress n'est plus le bon outil.",
    manifesteIntro:
      "WordPress propulse plus de 40 % du web. Pour beaucoup de projets, il reste le bon socle — quand on le modernise. Mais quand l'enjeu n'est plus éditorial mais applicatif (marketplace, plateforme métier, outil mobile, simulateur), WordPress atteint ses limites. Dans ce cas, il faut construire autre chose, avec la même promesse d'autonomie : une admin sur-mesure pour que vous gardiez la main sur vos contenus, vos données et vos utilisateurs.",
    manifesteAccroche: "Moderniser WordPress avec des technos récentes.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Autonomie de gestion garantie",
        description:
          "Sur un site WordPress, vous conservez l'admin que vous connaissez. Sur une application sur-mesure, une admin dédiée est conçue pour votre logique métier — vous gardez la main sur vos contenus, vos données et vos utilisateurs sans dépendance technique récurrente.",
        items: [
          "Site WordPress : admin WordPress identique",
          "Web app : admin sur-mesure pour votre métier",
          "Workflow éditorial inchangé côté contenu",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Révolution du front",
        description:
          "Plusieurs voies techniques pour moderniser : thème WordPress classique optimisé, Headless WordPress + Next.js pour les plateformes évolutives, ou application sur-mesure quand WordPress n'est plus le bon outil.",
        items: [
          "Core Web Vitals au vert",
          "SEO technique de niveau industriel",
          "Stack moderne, maintenable et documentée",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Numérique responsable by design",
        description:
          "La performance technique sert aussi la performance écologique. Chaque ligne de code et chaque choix d'hébergement est pensé pour réduire l'empreinte carbone numérique.",
        items: ["Code optimisé et léger", "Hébergement éco-responsable"],
      },
    ],
    citation:
      "Le choix d'une techno, c'est la traduction fidèle du monde réel en solution digitale.",
    ctaLabel: "Discuter de votre projet",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Envie d'en savoir plus sur notre approche ? Échangeons sur vos besoins.",
  },
  decideur: {
    titre: "Pourquoi Next Impact",
    sousTitre:
      "La modernisation WordPress comme levier de croissance : ROI mesurable, sécurité renforcée, avantage concurrentiel.",
    manifesteIntro:
      "Un site lent coûte cher. Chaque seconde de chargement supplémentaire fait perdre 7% de conversions. Un site vulnérable peut détruire des années de confiance en un incident. Moderniser son WordPress — du thème optimisé au headless complet — est l'un des investissements web au meilleur ratio coût/impact aujourd'hui.",
    manifesteAccroche:
      "Next Impact transforme votre WordPress en avantage concurrentiel durable, sans casser ce qui fonctionne déjà côté édition.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Performance et conversion",
        description:
          "Un site rapide convertit mieux. Le score PageSpeed impacte directement le SEO, le taux de rebond et le taux de conversion — des métriques business mesurables.",
        items: [
          "Score PageSpeed 95+ visé",
          "Impact SEO direct sur votre trafic organique",
          "Taux de conversion optimisé par la vitesse",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Sécurité et pérennité",
        description:
          "L'architecture Headless découple votre back-office du site public. Votre WordPress n'est plus exposé aux attaques, vos données sont protégées.",
        items: [
          "Surface d'attaque réduite par le découplage",
          "Infrastructure moderne et maintenable sur le long terme",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Plusieurs solutions, un investissement maîtrisé",
        description:
          "Tous les projets n'ont pas besoin de la même solution. La bonne voie technique, c'est celle qui rentabilise votre investissement — pas la plus sophistiquée.",
        items: [
          "Site WordPress classique pour les vitrines",
          "Headless + Next.js pour les sites à fort enjeu SEO ou plateformes évolutives",
          "Web app ou app mobile sur-mesure quand WordPress n'est plus le bon outil",
        ],
      },
    ],
    citation:
      "Chaque projet est un investissement stratégique. Mon rôle est de garantir qu'il génère des résultats mesurables — au bon palier technique.",
    ctaLabel: "Évaluer mon projet",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Discutons de vos objectifs business et du ROI que vous pouvez attendre.",
  },
  utilisateur: {
    titre: "Qui je suis",
    sousTitre:
      "Des sites simples à gérer, rapides pour vos visiteurs — avec le WordPress que vous connaissez déjà.",
    manifesteIntro:
      "Vous gérez un site web au quotidien et vous méritez un outil qui fonctionne. Pas de bugs, pas de lenteurs, pas de prise de tête. Avec Next Impact, vous gardez WordPress pour gérer vos contenus, et je m'occupe de la technique pour que votre site soit rapide, sécurisé et agréable — pour vous comme pour vos visiteurs.",
    manifesteAccroche:
      "Next Impact vous libère de la technique pour vous concentrer sur vos contenus.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Votre WordPress, en mieux",
        description:
          "Vous gardez exactement la même interface WordPress pour créer vos pages, publier vos articles et gérer vos médias. Rien de nouveau à apprendre.",
        items: [
          "Interface d'administration WordPress identique",
          "Publication en quelques clics, comme avant",
          "Prévisualisation du rendu avant publication",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Un site rapide pour vos visiteurs",
        description:
          "Vos visiteurs accèdent à vos contenus instantanément. Fini les pages qui mettent des secondes à charger — votre site répond au quart de tour.",
        items: [
          "Pages qui se chargent en moins d'une seconde",
          "Navigation fluide sur mobile comme sur ordinateur",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Formation et accompagnement inclus",
        description:
          "Vous n'êtes jamais seul. Une formation personnalisée et une documentation d'utilisation vous accompagnent pour être autonome dès le premier jour.",
        items: [
          "Formation adaptée à votre niveau",
          "Documentation d'utilisation sur mesure",
        ],
      },
    ],
    citation:
      "Mon objectif : que vous puissiez gérer votre site en toute sérénité, sans jamais avoir besoin de compétences techniques.",
    ctaLabel: "Voir une démo",
    ctaHref: "/demo",
    ctaDescription:
      "Découvrez à quoi ressemble la gestion de contenu au quotidien avec un site Next Impact.",
  },
  developpeur: {
    titre: "La stack Next Impact",
    sousTitre:
      "WordPress classique optimisé, Headless WordPress + Next.js, web apps sur-mesure (Next.js + PostgreSQL), PWA mobile. Architecture découplée, SSG/SSR/ISR, TypeScript, déploiement Vercel.",
    manifesteIntro:
      "Next Impact est né de la conviction que les sites WordPress méritent une architecture moderne — et que tout ne mérite pas d'être un site WordPress. Pour les vitrines et plateformes éditoriales, WordPress reste un socle solide quand on le modernise. Pour les marketplaces, outils métier ou applications mobiles, on construit autre chose : web app sur-mesure ou PWA, avec une admin autonome dédiée à la logique du projet.",
    manifesteAccroche:
      "Deux savoir-faire complémentaires, une même conviction : le bon outil pour le bon projet.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "WordPress comme socle éditorial",
        description:
          "WordPress en backend, API REST ou WPGraphQL pour le data fetching. Custom Post Types et ACF Pro pour la modélisation. Preview mode et draft handling natifs.",
        items: [
          "API REST WordPress + WPGraphQL",
          "Custom Post Types et ACF Pro pour la modélisation",
          "Preview mode et draft handling",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Quatre solutions techniques",
        description:
          "Thème WordPress classique optimisé, Headless + Next.js App Router (SSG/ISR/SSR) pour les plateformes éditoriales évolutives, web app sur-mesure (Next.js + PostgreSQL serverless, admin autonome), ou PWA installable côté mobile.",
        items: [
          "Classique : WordPress avec thème custom moderne",
          "Headless / Web app : WordPress Headless + Next.js (SSG/ISR/SSR)",
          "Web app : Next.js + PostgreSQL + admin autonome sur-mesure",
          "App mobile : PWA Next.js, géolocalisation et persistance locale au besoin",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "DevOps et déploiement",
        description:
          "CI/CD via Vercel avec preview deployments sur chaque PR. Rollback instantané, monitoring et logs centralisés. Pour la stack monolithique, build et déploiement automatisés sur l'hébergement WordPress.",
        items: [
          "Déploiement Vercel avec preview per-branch",
          "Pipeline CI/CD automatisé (lint, type-check, build)",
        ],
      },
    ],
    citation:
      "La meilleure architecture est celle qui est invisible pour l'utilisateur final et limpide pour le développeur qui la maintient.",
    ctaLabel: "Explorer la documentation",
    ctaHref: "/documentation",
    ctaDescription:
      "Guides d'architecture, patterns d'implémentation et choix techniques détaillés.",
  },
};

// ─── Variantes des cartes expandables ───────────────────────────────────────

export const EXPANDABLE_CARDS_VARIANTS: Record<
  ProfileId | "default",
  ExpandableCardVariant[]
> = {
  default: [
    {
      title: "Fonctionnement du Headless",
      description:
        "Comprendre les principes fondamentaux du Headless et comment cette architecture révolutionne la manière dont les sites web sont conçus et gérés.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "En savoir plus",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "Pourquoi choisir le Headless ?",
      description:
        "Comprendre les gains concrets : temps de chargement divisé, coût de maintenance réduit et ROI mesurable sur votre investissement web.",
      src: "/icons/scan-icon.svg",
      ctaText: "En savoir plus",
      ctaLink:
        "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "Pour quels objectifs ?",
      description:
        "Découvrez si votre projet correspond : pic de trafic à absorber, éco-conception, multi-sites, portail client ou application métier.",
      src: "/icons/analytics-icon.svg",
      ctaText: "En savoir plus",
      ctaLink: "/documentation/wordpress-headless/dois-je-passer-au-headless",
    },
  ],
  decideur: [
    {
      title: "Le headless, un avantage stratégique",
      description:
        "Comprendre comment le découplage frontend/backend se traduit en avantage concurrentiel pour votre entreprise.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "En savoir plus",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "ROI et performance business",
      description:
        "Des indicateurs mesurables : temps de chargement, taux de conversion, positionnement SEO. L'impact direct sur votre chiffre d'affaires.",
      src: "/icons/scan-icon.svg",
      ctaText: "Voir les chiffres",
      ctaLink:
        "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "Cas d'usage : croissance et investissement",
      description:
        "Des exemples concrets de PME et d'organisations ayant transformé leur présence en ligne grâce à une modernisation WordPress ciblée.",
      src: "/icons/analytics-icon.svg",
      ctaText: "Voir les études de cas",
      ctaLink: "/etudes-de-cas",
    },
  ],
  utilisateur: [
    {
      title: "WordPress reste votre outil",
      description:
        "Pas de nouvel outil à apprendre. Vous continuez à gérer votre contenu dans WordPress, exactement comme avant — en mieux.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "En savoir plus",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "Un site plus rapide pour vos visiteurs",
      description:
        "Vos pages se chargent instantanément. Vos visiteurs restent plus longtemps, interagissent plus et reviennent.",
      src: "/icons/scan-icon.svg",
      ctaText: "Comprendre les gains",
      ctaLink:
        "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "Gérer votre contenu au quotidien",
      description:
        "Prévisualisation, gestion des médias, workflow éditorial : tout ce dont vous avez besoin pour publier sereinement.",
      src: "/icons/analytics-icon.svg",
      ctaText: "Voir le workflow",
      ctaLink: "/documentation/wordpress-headless/gerer-le-contenu",
    },
  ],
  developpeur: [
    {
      title: "Architecture découplée",
      description:
        "API REST / GraphQL en backend, React en frontend. Comprendre la séparation des responsabilités et le data fetching.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "Voir l'architecture",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "Stack technique et performance",
      description:
        "Next.js, SSG/SSR/ISR, Core Web Vitals, optimisation images. Les choix techniques pour un Lighthouse à 100.",
      src: "/icons/scan-icon.svg",
      ctaText: "Explorer la stack",
      ctaLink:
        "/documentation/wordpress-headless/nextjs-pour-wordpress-headless",
    },
    {
      title: "Implémentation de A à Z",
      description:
        "Du setup WordPress headless au déploiement Vercel : endpoints, authentification JWT, CI/CD et mise en production.",
      src: "/icons/analytics-icon.svg",
      ctaText: "Voir le guide",
      ctaLink: "/documentation/wordpress-headless/deploiement-vercel-nextjs",
    },
  ],
};

// ─── Locale-aware accessors ──────────────────────────────────────────────────

const PROFILE_IDS: ProfileId[] = ["decideur", "utilisateur", "developpeur"];

function defaultOnlyVariants<T>(
  variants: Partial<Record<ProfileId | "default", T>>,
): Record<ProfileId | "default", T> {
  const fallback = variants.default ?? variants.decideur;

  if (!fallback) {
    throw new Error("Missing default and decideur homepage content variant.");
  }

  return PROFILE_IDS.reduce(
    (acc, profileId) => ({
      ...acc,
      [profileId]: fallback,
    }),
    { default: fallback } as Record<ProfileId | "default", T>,
  );
}

export function getCaseStudiesPageVariants(
  locale: Locale,
): Record<ProfileId | "default", CaseStudiesPageVariant> {
  return defaultOnlyVariants(
    locale === "en"
      ? CASE_STUDIES_PAGE_VARIANTS_EN
      : CASE_STUDIES_PAGE_VARIANTS,
  );
}

export function getAboutPageVariants(
  locale: Locale,
): Record<ProfileId | "default", AboutPageVariant> {
  return defaultOnlyVariants(
    locale === "en" ? ABOUT_PAGE_VARIANTS_EN : ABOUT_PAGE_VARIANTS,
  );
}

export function getExpandableCardsVariants(
  locale: Locale,
): Record<ProfileId | "default", ExpandableCardVariant[]> {
  return defaultOnlyVariants(
    locale === "en" ? EXPANDABLE_CARDS_VARIANTS_EN : EXPANDABLE_CARDS_VARIANTS,
  );
}
