"use client";

import * as React from "react";
import {
  ArrowRight,
  ChevronDown,
  X as CloseIcon,
  Menu as MenuIcon,
  KeyRound,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ThemeToggle } from "@/components/theme-toggle";
import { useDocumentationMode } from "@/contexts/documentation-mode-context";
import { PROFILES } from "@/lib/documentation-profiles";
import { packHref } from "@/lib/situations";
import { CTA_CHAUD } from "@/lib/visio-conseil";
import { MEGA_SECTIONS } from "@/lib/mega-menu";
import { MegaMenuPanel } from "@/components/mega-menu-panel";

type NavHref = Parameters<typeof Link>[0]["href"];

// Nav principale — trois moments, puis la preuve et la personne.
//
// Nav : Audit · Studio digital (mega menu des deux prestations web, ADR-047) · Études de cas (libellés
// choisis par Agathe le 2026-09-27, ADR-022 ; « La veille » retirée et
// « Pilotage » remplacé par Maintenance et Conseil le 2026-10-14, ADR-043 et
// ADR-044 ; auparavant Diagnostiquer · Évoluer · Gérer · La veille, charte
// v1.5, ADR-013). Audit et Prestations (clé `refaire`) sont des mega menus dérivés de
// lib/mega-menu.ts :
// le panneau n'est monté dans le DOM que lorsqu'il est ouvert, ce qui évite le
// préchargement fantôme des destinations (le menu « Ressources » avait été
// retiré le 2026-08-16 pour cette raison).
// Les abonnements (suivi et maintenance, expert technique externalisé) vivent
// dans « Gérer », toujours en dernier : offres de fin de parcours, jamais en
// porte d'entrée froide. Les clés `decider`, `refaire`, `tenir` sont des
// identifiants techniques : seuls les libellés affichés ont changé.
//
// Bouton du header = l'échange gratuit sur Calendly, « Discutons-en »
// (2026-09-28, remplace le lien vers /contact). Les outils gratuits (CTA froid) et la prise de
// rendez-vous (CTA chaud) restent dans le tiroir mobile et en fin de page.

// Nav depuis le 2026-11-21 (ADR-047, demande d'Agathe) : Audit · Studio
// digital · Études de cas. « Audit » (clé `decider`) est un lien direct vers
// sa page. Les panneaux « Agents de veille IA » et « Suivi et Pilotage »
// étaient retirés le 2026-10-14 (ADR-043, ADR-044).
const DIRECT_LINKS = [
  { key: "decider", href: packHref("etat-des-lieux") },
] as const;

// « Studio digital » (clé `refaire`, ex-« Prestations web ») ouvre un mega
// menu de deux cases, une par prestation web : Vitrine évolutive et Refonte
// WordPress (section `refaire` de lib/mega-menu.ts). Le clic sur l'entrée mène
// à la page d'orientation /solutions-web. Le panneau n'est monté dans le DOM
// que lorsqu'il est ouvert.
const MEGA_KEYS = ["refaire"] as const;

// Puis des liens simples, sans sous-menu (demandes d'Agathe du 2026-10-14) :
// « Maintenance » (offre suivi et maintenance), « Conseil » (offre expert
// technique externalisé, la direction technique), « Études de cas » (clé `realisation`, études de
// cas, remplace le mega menu « À propos »).
const SIMPLE_LINKS = [
  { key: "realisation", href: "/etudes-de-cas" },
] as const;

// CTA froid : les outils gratuits (l'analyse /scan est retirée le 2026-12-15).
// Balise <a> : la version anglaise est fermée, /outils suffit.
const OUTILS_HREF = "/outils";
// CTA chaud (navbar et tiroir mobile) : l'échange de 15 minutes, source unique CTA_CHAUD
// (lib/visio-conseil.ts, ADR-023), libellé fixe de la charte §7.
const CTA_HREF = CTA_CHAUD.href;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = React.useState<string | null>(null);
  const { profileId, clearProfile } = useDocumentationMode();

  const closeMenu = React.useCallback(() => setActiveMenu(null), []);

  // Tiroir mobile ouvert : la page derrière ne défile plus, Échap le ferme.
  React.useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Échap ferme le panneau de mega menu ouvert.
  React.useEffect(() => {
    if (!activeMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeMenu]);

  return (
    // `id="top"` = cible du lien « ↑ Haut de page » du footer.
    <header id="top" className="sticky top-0 z-50 bg-obsidian px-2.5 lg:px-0">
      {/* Wrapper relatif : porte la barre + le panneau de mega menu. Le survol
          qui quitte l'ensemble ferme le panneau ; le focus qui sort aussi. */}
      <div
        className="relative mx-auto w-full max-w-[1200px]"
        onMouseLeave={closeMenu}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) closeMenu();
        }}
      >
        <div className="flex h-16 items-center justify-between border border-x-dark-gray border-b border-b-dark-gray border-t-0 px-5 lg:px-6">
          {/* Logotype */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-foreground no-underline"
          >
            <span className="text-2xs text-vermilion">◼</span>
            NEXT IMPACT
          </Link>

          {/* Desktop nav : Audit (lien) · Studio digital (mega) · Études de cas */}
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {DIRECT_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href as NavHref}
                onMouseEnter={closeMenu}
                onFocus={closeMenu}
                className="inline-flex items-center px-3 py-2 text-sm text-mid-gray no-underline transition-colors hover:text-foreground"
              >
                {t(key)}
              </Link>
            ))}
            {MEGA_KEYS.map((key) => {
              const section = MEGA_SECTIONS[key];
              const open = activeMenu === key;
              const className = `inline-flex items-center gap-1 px-3 py-2 text-sm no-underline transition-colors hover:text-foreground ${
                open ? "text-foreground" : "text-mid-gray"
              }`;
              const contenu = (
                <>
                  {t(key)}
                  <ChevronDown
                    size={13}
                    aria-hidden
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </>
              );
              // Sans page mère (« Studio digital » depuis le 2026-11-21) :
              // l'entrée est un bouton qui ouvre ou referme le panneau.
              if (!section.href) {
                return (
                  <button
                    key={key}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={open}
                    aria-controls={`mega-${key}`}
                    onMouseEnter={() => setActiveMenu(key)}
                    onFocus={() => setActiveMenu(key)}
                    onClick={() => setActiveMenu(open ? null : key)}
                    className={className}
                  >
                    {contenu}
                  </button>
                );
              }
              return (
                // L'entrée mène à sa page mère au clic ; le survol et le focus
                // ouvrent le panneau.
                <Link
                  key={key}
                  href={section.href as NavHref}
                  aria-haspopup="true"
                  aria-expanded={open}
                  aria-controls={`mega-${key}`}
                  onMouseEnter={() => setActiveMenu(key)}
                  onFocus={() => setActiveMenu(key)}
                  onClick={closeMenu}
                  className={className}
                >
                  {contenu}
                </Link>
              );
            })}
            {SIMPLE_LINKS.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                onMouseEnter={closeMenu}
                onFocus={closeMenu}
                className="inline-flex items-center px-3 py-2 text-sm text-mid-gray no-underline transition-colors hover:text-foreground"
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Profile tag — visible only when a profile is active */}
            <div
              className="overflow-hidden whitespace-nowrap transition-all duration-200"
              style={{ maxWidth: profileId ? 160 : 0, opacity: profileId ? 1 : 0 }}
            >
              <span className="inline-flex items-center gap-2 border-l-2 border-vermilion pl-2 font-mono text-2xs uppercase tracking-[0.12em] text-mid-gray">
                {profileId && PROFILES[profileId].label}
                <button
                  type="button"
                  onClick={clearProfile}
                  aria-label="Réinitialiser le profil"
                  className="flex items-center text-mid-gray transition-colors hover:text-foreground"
                >
                  <CloseIcon size={10} strokeWidth={2} />
                </button>
              </span>
            </div>

            {/* Espace client : accès direct à l'espace des accompagnements.
                Balise <a> : /espace-direction vit hors de app/[locale]/, le
                Link i18n la préfixerait en /en/… */}
            <a
              href="/espace-direction"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm text-mid-gray no-underline transition-colors hover:text-foreground"
            >
              <KeyRound size={14} aria-hidden />
              {t("espaceClient")}
            </a>

            <ThemeToggle />

            {/* CTA de la navbar : l'échange gratuit sur Calendly, nouvel
                onglet (demande d'Agathe du 2026-09-28, remplace /contact). */}
            <a
              href={CTA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-sm bg-accent-secondary px-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-obsidian no-underline transition-colors hover:bg-accent-secondary/85"
            >
              {t("discutonsEn")}
            </a>
          </div>

          {/* Mobile right */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(true)}
              aria-label={t("openMenu")}
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-dark-gray text-foreground transition-colors hover:bg-ebony"
            >
              <MenuIcon className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        {/* Panneau de mega menu (desktop) : monté seulement à l'ouverture. */}
        {activeMenu && (
          <div className="absolute left-0 right-0 top-16 z-50 hidden lg:block">
            <MegaMenuPanel section={MEGA_SECTIONS[activeMenu]} onNavigate={closeMenu} />
          </div>
        )}
      </div>

      {/* Tiroir mobile, pensé pour un usage simple (demande d'Agathe du
          2026-09-27, ADR-022) :
          – chaque rubrique est une grande ligne lisible : son nom, et dessous
            le besoin qu'elle sert (« Je veux pouvoir décider »), pour savoir
            quoi ouvrir sans connaître le vocabulaire ;
          – une rubrique ouverte liste ses offres en cibles tactiles d'au moins
            48 px : nom, sous-titre, prix à droite ; l'offre mise en avant garde
            son accent ; la page mère ferme la liste (« Voir la page … ») ;
          – les deux actions (outils gratuits, échange) restent épinglées en
            bas, visibles sans défiler ;
          – Échap ferme le tiroir, la page derrière ne défile plus. */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-[48] bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-y-0 left-0 z-[49] flex w-full max-w-[420px] flex-col border-r border-dark-gray bg-obsidian lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-dark-gray px-5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-foreground no-underline"
              >
                <span className="text-2xs text-vermilion">◼</span>
                NEXT IMPACT
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t("closeMenu")}
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-dark-gray text-foreground"
              >
                <CloseIcon className="h-[18px] w-[18px]" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto overscroll-contain">
              {DIRECT_LINKS.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href as NavHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-16 w-full items-center border-b border-dark-gray px-5 py-3 text-xl font-light tracking-tight text-foreground no-underline"
                >
                  {t(key)}
                </Link>
              ))}
              {MEGA_KEYS.map((key) => {
                const section = MEGA_SECTIONS[key];
                const expanded = mobileExpanded === key;
                const pageLabel = section.pageLabel?.[locale] ?? t(key);
                return (
                  <div key={key} className="border-b border-dark-gray">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`mobile-${key}`}
                      onClick={() => setMobileExpanded((cur) => (cur === key ? null : key))}
                      className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-3 text-left"
                    >
                      <span className="flex flex-col gap-0.5">
                        <span
                          className={`text-xl font-light tracking-tight ${
                            expanded ? "text-accent-secondary" : "text-foreground"
                          }`}
                        >
                          {t(key)}
                        </span>
                        <span className="font-inter-tight text-sm text-mid-gray">
                          {section.heading[locale]}
                        </span>
                      </span>
                      <ChevronDown
                        size={20}
                        aria-hidden
                        className={`shrink-0 text-mid-gray transition-transform ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>

                    {expanded && (
                      <ul id={`mobile-${key}`} className="flex flex-col gap-2 bg-jet px-3 pb-4 pt-3">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href as NavHref}
                              onClick={() => setMobileOpen(false)}
                              className="flex min-h-12 flex-col gap-1.5 rounded-sm border border-dark-gray bg-obsidian/40 px-3 py-3 no-underline transition-colors active:bg-obsidian"
                            >
                              <span className="flex items-baseline justify-between gap-3">
                                <span className="text-base text-foreground">{item.label[locale]}</span>
                                {item.price && (
                                  <span className="shrink-0 text-right font-inter-tight text-sm text-accent-secondary">
                                    {item.price[locale]}
                                  </span>
                                )}
                              </span>
                              <span className="font-inter-tight text-sm leading-snug text-mid-gray">
                                {item.desc[locale]}
                              </span>
                            </Link>
                          </li>
                        ))}
                        {/* La page mère, en fin de liste. */}
                        {section.href && (
                          <li>
                            <Link
                              href={section.href as NavHref}
                              onClick={() => setMobileOpen(false)}
                              className="flex min-h-12 items-center justify-center gap-2 rounded-sm px-3 font-mono text-xs uppercase tracking-[0.1em] text-accent-secondary no-underline"
                            >
                              {locale === "en" ? `See the ${pageLabel} page` : `Voir la page ${pageLabel}`}
                              <ArrowRight size={14} aria-hidden />
                            </Link>
                          </li>
                        )}
                      </ul>
                    )}
                  </div>
                );
              })}
              {SIMPLE_LINKS.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-16 w-full items-center border-b border-dark-gray px-5 py-3 text-xl font-light tracking-tight text-foreground no-underline"
                >
                  {t(key)}
                </Link>
              ))}

              {profileId && (
                <button
                  type="button"
                  onClick={() => {
                    clearProfile();
                    setMobileOpen(false);
                  }}
                  className="flex min-h-12 w-full items-center justify-between border-b border-l-2 border-dark-gray border-l-vermilion px-5 text-left font-mono text-2xs uppercase tracking-[0.12em] text-mid-gray"
                >
                  <span>{PROFILES[profileId].label}</span>
                  <CloseIcon size={12} strokeWidth={2} />
                </button>
              )}

              <a
                href="/espace-direction"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-12 items-center gap-2 px-5 font-inter-tight text-sm text-mid-gray no-underline"
              >
                <KeyRound size={14} aria-hidden />
                {t("espaceClient")}
              </a>
            </nav>

            {/* Deux températures, toujours visibles : les outils (froid), l'échange (chaud). */}
            <div className="grid shrink-0 grid-cols-1 gap-2 border-t border-dark-gray bg-obsidian p-4 pb-[max(1rem,env(safe-area-inset-bottom))] min-[380px]:grid-cols-2">
              <a
                href={OUTILS_HREF}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-sm bg-accent-secondary px-3 text-center font-mono text-xs font-semibold uppercase tracking-[0.1em] text-obsidian no-underline"
              >
                {t("outilsGratuits")}
              </a>
              <a
                href={CTA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-sm border border-dark-gray px-3 text-center font-mono text-2xs uppercase tracking-[0.1em] text-foreground no-underline"
              >
                {t("echangeGratuit")}
              </a>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
