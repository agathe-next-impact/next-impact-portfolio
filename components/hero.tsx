"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getHomeContent } from "@/lib/home-content";
import { BesoinTitle } from "@/components/aspect/besoin-title";
import { CTA_ECHANGE } from "@/lib/visio-conseil";

import type { Locale } from "@/i18n/routing";
import { BlueprintSection } from "@/components/aspect/section";
import { Reveal } from "@/components/ui/reveal";
import { AuroraGlow } from "@/components/visuals/aurora-glow";
import { Marquee } from "@/components/visuals/marquee";

// ─────────────────────────────────────────────────────────────────────────────
// Héros de la home, refait le 2026-11-21 (ADR-047) : la home ne reflète plus
// que l'offre du Studio digital.
//
// Une seule décision : se reconnaître dans l'un des deux points de départ. Le
// h1 est « Un site vitrine qui évolue avec vous », le surtitre « Next Impact », le
// sous-titre « Création & Refonte » (demande d'Agathe du 2026-11-22) ;
// les deux prix suivent, sans phrase d'accroche (retirée de tous les héros à la
// demande d'Agathe, 2026-11-22). Deux boutons : le renvoi vers les deux cartes,
// juste sous la bande de preuve, puis l'échange gratuit (chaud). La preuve chiffrée vient dessous (ProofStrip) ; ici, la vidéo
// de présentation 16/9 en tête, pleine hauteur sous l'en-tête (2026-12-16), et les logos clients.
//
// Titre, sous-titre et prix : `hero` de lib/home-content.ts, qui lit
// noms et prix dans lib/prestations-web.ts.
// ─────────────────────────────────────────────────────────────────────────────

const BTN_PRIMARY =
  "inline-flex min-h-11 items-center gap-2 border border-accent-secondary bg-accent-secondary px-5 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.08em] text-obsidian no-underline transition-colors hover:bg-accent-secondary/85";
const BTN_SECONDARY =
  "inline-flex min-h-11 items-center gap-2 border border-dark-gray px-5 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.08em] text-foreground no-underline transition-colors hover:bg-jet";

// Sous `md` (768 px) : la version 9/16 de la vidéo du héros.
const MOBILE_QUERY = "(max-width: 767px)";

const LOGOS = [
  { src: "/img/logo-sowee_1.webp", alt: "Sowee" },
  { src: "/img/logo-geofit.webp", alt: "Geofit" },
  { src: "/img/logo-aquitaine-robotics.webp", alt: "Aquitaine Robotics" },
  { src: "/img/logo-proditec.webp", alt: "Proditec" },
  { src: "/img/logo-transitions-pro.webp", alt: "Transitions Pro" },
  { src: "/img/logo-sdevo.webp", alt: "SDEVO" },
  { src: "/img/logo-infralliance.webp", alt: "Infralliance" },
  { src: "/img/logo-hermitage.webp", alt: "Tiers Lieu L'Hermitage" },
  { src: "/img/logo-wagner-hamisky_3.webp", alt: "Wagner Hamisky" },
  {
    src: "/img/logo-salondelacarrosserie.webp",
    alt: "Salon des professionnels de la carrosserie",
  },
  { src: "/img/logo-next-event.webp", alt: "Next Event" },
  { src: "/img/logo-mediatico.webp", alt: "Mediatico" },
  { src: "/img/logo-erp-services.webp", alt: "ERP Services" },
  { src: "/img/logo-itavera.webp", alt: "Itavera Asset Management" },
  { src: "/img/logo-egc.webp", alt: "Les États Généraux Communaux" },
  { src: "/img/logo-naturedea.webp", alt: "Naturedéa" },
];

export default function Hero() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const { hero } = getHomeContent(locale);
  const isEn = locale === "en";
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pas de lecture automatique pour qui réduit les animations : la vidéo
  // reste sur sa première image.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (media.matches) video.pause();
      else void video.play().catch(() => {});
    };
    apply();
    media.addEventListener("change", apply);
    // `<source media>` n'est évalué qu'au chargement : si l'écran passe
    // d'un côté à l'autre de 768 px (rotation, redimensionnement), on
    // recharge pour prendre l'autre version.
    const mobile = window.matchMedia(MOBILE_QUERY);
    const swap = () => {
      video.load();
      apply();
    };
    mobile.addEventListener("change", swap);
    return () => {
      media.removeEventListener("change", apply);
      mobile.removeEventListener("change", swap);
    };
  }, []);

  return (
    <>
      {/* Vidéo de présentation en tête du héros (demande d'Agathe du
          2026-12-16), contenue entre le bas de l'en-tête collant (h-16, filet
          compris = 64 px) et la ligne de flottaison : hauteur = 100svh − 64px,
          largeur = hauteur × ratio, plafonnée à la largeur de l'écran (la
          hauteur suit alors le ratio). Jamais rognée : le cadre a le ratio de
          la vidéo. Sous 768 px, version mobile 9/16 ; au-delà, version 16/9.
          Le navigateur ne télécharge que la source retenue (`<source media>`).
          Muette, en boucle, sans poster ; mise en pause si l'utilisateur
          réduit les animations. */}
      <section
        aria-label={isEn ? "Presentation video" : "Vidéo de présentation"}
        className="flex justify-center bg-obsidian"
      >
        <div className="aspect-[9/16] w-[min(100%,calc((100svh-64px)*9/16))] md:aspect-video md:w-[min(100%,calc((100svh-64px)*16/9))]">
          <video
            ref={videoRef}
            aria-label={
              isEn
                ? "Next Impact Digital presentation video"
                : "Vidéo de présentation de Next Impact Digital"
            }
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="block h-full w-full object-contain"
          >
            <source
              src="/video/next-impact-promo-mobile-9x16-legere.mp4"
              media={MOBILE_QUERY}
              type="video/mp4"
            />
            <source
              src="/video/next-impact-promo-plein-ecran-16x9-light-1920x1080.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </section>
      <BlueprintSection
        tone="obsidian"
        ticks
        backdrop={<AuroraGlow intensity="subtle" />}
        innerClassName="px-6 py-16 lg:px-10 lg:py-24"
      >
        <div className="max-w-4xl">
          {/* Les deux points de départ, les deux prix, deux boutons */}
          <Reveal className="flex flex-col gap-6">
            <div className="flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-accent-secondary">
              <span>№ 01</span>
              <span className="h-px w-6 bg-accent-secondary/50" />
              <span className="text-mid-gray">{hero.kicker}</span>
              <span className="ml-3 flex items-center gap-1.5 border border-dark-gray bg-jet px-3 py-1">
                <span className="status-dot" />
                <span className="text-foreground">{t("available")}</span>
              </span>
            </div>
            {/* Le h1 dit ce qui se fait ici : « Un site vitrine qui évolue avec vous ». */}
            <h1 className="text-5xl font-extralight leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              <BesoinTitle phrase={hero.titre} accent={hero.titreAccent} />
            </h1>
            {/* Sous-titre remis à la demande d'Agathe (2026-11-22) : les deux
              points de départ, « Création & Refonte ». */}
            <p className="text-xl font-light leading-snug tracking-tight text-foreground md:text-2xl">
              {hero.sousTitre}
            </p>
            {/* Les deux prix, écrits dès le héros. */}
            <ul className="flex flex-col gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
              {hero.prix.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-accent-secondary"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              {/* Ordre inversé à la demande d'Agathe (2026-11-21). Premier bouton,
                plein : les deux cartes, juste sous la bande de preuve. */}
              <a href="#prestations" className={BTN_PRIMARY}>
                Voir les deux prestations
                <ArrowRight size={14} />
              </a>
              {/* Second bouton, en filet : l'échange gratuit de 15 minutes, sur
                Calendly (ADR-023), lien externe, nouvel onglet. */}
              <a
                href={CTA_ECHANGE.href}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_SECONDARY}
              >
                {CTA_ECHANGE.label.fr}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Logos clients : preuve sociale discrète */}
        {/* `gap-10` : marge agrandie entre le surtitre et les logos (demande
          d'Agathe du 2026-11-21, 16 → 40 px). */}
        <div className="mt-14 flex flex-col gap-10 border-t border-dark-gray pt-6">
          <span className="font-mono text-2xs uppercase tracking-[0.12em] text-mid-gray">
            {isEn ? "Trusted by" : "Ils m'ont fait confiance"}
          </span>
          {/* Uniquement des assets détourés (fond transparent vérifié). */}
          <Marquee gap={80} duration={90}>
            {LOGOS.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={40}
                // Monochromes au repos (demande d'Agathe du 2026-11-21) : noirs
                // sur fond clair (`brightness-0`), blancs sur fond sombre
                // (`dark:invert`). La couleur d'origine revient au survol, en
                // ease-in.
                className="h-10 w-auto max-w-none shrink-0 opacity-90 brightness-0 transition-[filter,opacity] duration-300 ease-in hover:opacity-100 hover:brightness-100 dark:invert dark:hover:invert-0"
              />
            ))}
          </Marquee>
        </div>
      </BlueprintSection>
    </>
  );
}
