# CLAUDE.md — Projet vitrine Next Impact Digital

> PRIORITAIRE : pour tout travail éditorial sur la vitrine (contenus, titres,
> offres, CTA, métadonnées, navigation), lire et suivre
> ./DIRECTIVES-CHARTE-EDITORIALE.md (charte v1.8, 2026-09-28) — elle prime sur
> le présent fichier et fixe le catalogue d'offres de référence (7 lignes en
> trois moments : Diagnostiquer · Évoluer · Gérer), l'offre par situation
> (besoin, situation, pack), le lexique, les règles typographiques et les
> garde-fous. Journal des arbitrages : ./docs/decisions.md (ADR-007/ADR-010
> pour l'Expert technique externalisé, ADR-012 pour les trois moments et le
> suivi et maintenance, ADR-013 pour la simplification : sept lignes, moments
> renommés ; ADR-014 pour l'offre par situation :
> sept packs sous `/packs` (Audit ajouté en Diagnostiquer), prestations renommées Optimisation · Refonte ·
> Évolution, veille technique et stratégique dans chaque offre, prix du suivi
> validés ; ADR-031 pour la Refonte en WordPress sur mesure ou headless,
> à égalité, et l'Optimisation de l'existant à 1 500 € ; ADR-047, 2026-11-21,
> pour les prestations web en deux points de départ : `/solutions-web` page
> d'orientation, `/landing-evolutive` et `/refonte-wordpress` pages d'offre,
> directives `docs/Solutions web analyse, noms d'offres et structure de page.md`,
> propagation au reste du site encore à faire ; ADR-048, 2026-12-15, pour le
> retrait de Sentinelle : le suivi et maintenance ne porte plus de veille ;
> ADR-049, 2026-12-15, pour le retrait de l'analyse de site `/scan` : le CTA
> froid devient les outils gratuits `/outils`).
> Sources uniques : `lib/situations.ts`, `lib/trajectoires.ts`,
> `lib/prestations-web.ts`.

> PRIORITAIRE : pour tout travail sur les études de cas, lire et suivre
> ./DIRECTIVES-ETUDES-DE-CAS.md — il prime sur le présent fichier.

> L'analyse de site `/scan` a été retirée le 2026-12-15 (ADR-049) : le CTA
> froid est désormais `/outils` (« Essayez les outils gratuits »), ne pas la
> réintroduire. Sentinelle (veille par
> abonnement) a été retirée du dépôt le 2026-12-15 (ADR-048) : ne pas la
> réintroduire.

Constitution du dépôt. Lue à chaque session Claude Code. Source de vérité sur le
contexte et les règles de travail pour ce site.

> **Chantier en cours** : l'évolution du site (pivot « bras droit IA », lots
> 0/A/B/C/D) est gouvernée par
> `.claude/docs/directives-claude-code-next-impact.md` (cadrage v3.1). En cas de
> conflit avec la doctrine ci-dessous (notamment sur l'AGEFIPH), les directives
> v3.1 priment. Journal des décisions : `docs/decisions.md`.

## Ce qu'est ce projet

La vitrine **next-impact.digital** — studio web solo (EI Agathe Karinthi-Martin),
100 % remote. Stack du site : Next.js. Le site est sa propre démo de performance
(Core Web Vitals au vert), donc toute modif doit préserver perf, SEO et
accessibilité.

## Objectif business actuel (priorité absolue)

Sortir de la dépendance aux plateformes (Malt/Codeur) et au bouche-à-oreille en
attirant des **prospects froids**. Le site est le point d'atterrissage de tous
les canaux de prospection (cold mail, LinkedIn, pré-audit). Il doit donc
**convertir un inconnu sceptique** : prouver avant de demander.

## Règle d'or

> Le site PROUVE avant de DEMANDER. Chaque choix se tranche par : « est-ce que ça
> rassure et fait avancer un prospect froid qui vérifie ? »

## Doctrine (résumé — détail dans la skill audit-vitrine)

- Classer l'offre par **bénéfice**, jamais par techno en accroche.
- **Refonte au centre** (recommandée), en deux variantes à égalité selon la
  situation : WordPress sur mesure ou WordPress headless (ADR-031, 2026-09-28).
  Optimisation de l'existant en entrée, web app en haut de gamme secondaire.
  Casser la parité des 3 prestations ; Refonte = recommandée.
- Entrée par le **gain sans rupture** (« gardez WordPress + un front waouh de
  2026 »), waouh TOUJOURS adossé à du mesurable (perf garantie). Pas le fiscal.
- **AGEFIPH = 2e message**, jamais le 1er. Raison de préférer, pas d'acheter.
  Apparaît en fin de parcours, près du devis. Ne jamais le mettre en tête.
- Cible : structures 20–250 salariés au parc WordPress vieillissant.
- CTA hiérarchisés par **température** (froid : outils gratuits `/outils` ; chaud : RDV).
- **Simplicité = une décision par section**, pas moins de contenu. Démonstratif
  (preuve, perfs, prix) au premier plan ; explicatif (méthode, specs, FAQ, détail
  AGEFIPH) en couche cliquable. Test des 5 secondes par section. Ne jamais couper
  la preuve pour « alléger ».

## À NE PAS faire

- Remettre l'AGEFIPH en accroche principale.
- Nommer « Headless » / « Next.js » comme titre d'accroche (réserver à
  l'explication technique).
- Supprimer l'offre WordPress classique (porte d'entrée de gamme).
- Créer un « catalogue de sites à customiser » : commoditise la marque et érode
  l'avantage AGEFIPH. Si catalogue il y a, c'est un catalogue de **solutions
  verticales métier** (ex. annuaire de fédération), pas de sites.
- Présenter un seul CTA d'une seule température.

## Commandes / agents disponibles

- `/audit-vitrine [page]` — audit complet structure + contenu d'une page
  (défaut : home). Voir `.claude/skills/audit-vitrine/SKILL.md`.
- Agent `coherence-seo-geo` (`.claude/agents/coherence-seo-geo.md`) — met en
  conformité SEO + GEO (metas, JSON-LD, FAQ, llms.txt, sitemap, parité FR/EN)
  avec le contenu réel. Autonome, corrige lui-même, valide par un build.

## Workflow attendu

1. Pour toute demande de refonte/contenu : d'abord `/audit-vitrine` sur la page
   concernée pour établir le réel, puis proposer les modifs.
2. Préserver perf/SEO/a11y à chaque édition de code.
3. **À l'issue de toute modification éditoriale importante** (refonte de page,
   changement d'offre ou de prix, réécriture de contenus, ajout/suppression de
   page) : lancer l'agent `coherence-seo-geo` pour remettre en conformité les
   données SEO/GEO avec le nouveau contenu.
4. Documenter les recommandations en markdown sobre (pas de sur-formatage).
