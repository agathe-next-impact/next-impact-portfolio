import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { NextResponse } from "next/server";
import { ONGLET_ORDER, getCaseStudies } from "@/lib/case-studies-data";
// Tab labels of /etudes-de-cas, as the page displays them (French).
import frMessages from "@/messages/fr.json";
import { stripEmDash } from "@/lib/metadata";
import {
  CTO_PRICE_VALUE,
  CTO_MIN_MONTHS,
  CTO_NOTICE_MONTHS,
  CTO_TIERS,
} from "@/lib/cto-externalise";
import { OFFER_AMOUNT_CENTS, OFFER_ISSUES_PER_MONTH } from "@/lib/sentinelle-offer";
import { NEWSLETTER_SUBSCRIBE_URL } from "@/lib/newsletter";
import {
  MAINTENANCE_COMMITMENT,
  MAINTENANCE_GRID_COLUMNS,
  MAINTENANCE_PATH,
  MAINTENANCE_PRICE_VALUE,
  MAINTENANCE_PRIX_VALIDES,
  MAINTENANCE_TIERS,
  SUIVI_INCLUS_MOIS,
  maintenancePriceLabel,
} from "@/lib/maintenance-offer";
import { OFFERS as CONSEIL_OFFERS } from "@/lib/visio-conseil";
import {
  TRAJECTOIRES,
  TRAJECTOIRE_ORDER,
  formatEuros,
  type TrajectoireSlug,
} from "@/lib/trajectoires";
import { FORMULES, LANDING, PRESTATIONS_PATH, REFONTE_WP } from "@/lib/prestations-web";
import {
  BESOINS,
  PACKS_PATH,
  SITUATIONS,
  VEILLE,
  VEILLE_TITRE,
  packBudgetLabel,
  sansSommeDeParcours,
  packHref,
  packPrixEntree,
  trajectoireDuPack,
  pagePrixDeLaPrestation,
  packNom,
  situationsDuBesoin,
  type Situation,
} from "@/lib/situations";

const baseUrl = "https://www.next-impact.digital";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type MarkdownEntry = {
  url: string;
  title: string;
  description: string;
  content: string;
  order: number;
};

function cleanMarkdown(content: string): string {
  return content
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function excerpt(content: string, maxLength = 2500): string {
  const cleaned = cleanMarkdown(content);
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength).trim()}...`;
}

function readDirectoryEntries(root: string, urlPrefix: string): MarkdownEntry[] {
  if (!fs.existsSync(root)) return [];

  const files = fs
    .readdirSync(root, { withFileTypes: true })
    .flatMap((entry) => {
      if (entry.isDirectory()) {
        return fs
          .readdirSync(path.join(root, entry.name))
          .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
          .map((file) => ({ category: entry.name, file }));
      }

      if (entry.isFile() && entry.name.endsWith(".mdx")) {
        return [{ category: "", file: entry.name }];
      }

      return [];
    });

  const entries = new Map<string, MarkdownEntry>();

  for (const item of files) {
    const filePath = item.category
      ? path.join(root, item.category, item.file)
      : path.join(root, item.file);
    const slug = item.file.replace(/\.mdx?$/, "");
    const key = item.category ? `${item.category}/${slug}` : slug;
    const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
    const previous = entries.get(key);
    const current = {
      url: item.category
        ? `${baseUrl}/${urlPrefix}/${item.category}/${slug}`
        : `${baseUrl}/${urlPrefix}/${slug}`,
      title: data.title || slug.replace(/-/g, " "),
      description: data.description || data.excerpt || "",
      content: excerpt(content),
      order: typeof data.order === "number" ? data.order : 99,
    };

    if (!previous || item.file.endsWith(".mdx")) entries.set(key, current);
  }

  return [...entries.values()].sort((a, b) => a.url.localeCompare(b.url) || a.order - b.order);
}

// Three moments: Diagnose, Evolve, Manage (ADR-013), read by situation since
// ADR-014: three needs, seven situations, one pack per situation. A pack is NOT
// one more offer: it puts catalogue lines in order and gives their budget. The
// catalogue stays at seven lines. Sentinelle sits OUTSIDE the catalogue: it is
// described on its own, with its page and its price.
//
// No offer name, no price and no budget is copied here: each one is read from
// its source (lib/visio-conseil.ts, lib/trajectoires.ts,
// lib/cto-externalise.ts, lib/sentinelle-offer.ts, lib/maintenance-offer.ts,
// lib/situations.ts), so this file follows the displayed content when a name,
// a price or a situation changes.
//
// Care and maintenance: the lines that mention it depend on
// MAINTENANCE_PRIX_VALIDES. While the flag is false (page in noindex), the
// offer is left out of this file; it comes in when the flag turns true. Pack
// pages display a care budget: they follow the same flag.
const SENTINELLE_PRICE = OFFER_AMOUNT_CENTS / 100;

const price = (amount: number) => formatEuros(amount, "en");

/** A source string reused mid-sentence. */
const lowerFirst = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);

const conseilPrice = (id: string) =>
  price(CONSEIL_OFFERS.find((offer) => offer.id === id)!.tiers[0].value);
const AUDIT_PRICE = conseilPrice("architecture-projet-ia");

/** "Name (technical name, from price)", as displayed on the cards. */
const trajectoireLabel = (slug: TrajectoireSlug) => {
  const t = TRAJECTOIRES[slug];
  return `${t.name.en} (${t.technique.en}, from ${price(t.priceValue)})`;
};
// Since ADR-047 (2026-11-21), /solutions-web is an orientation page: it no
// longer details Optimization or Evolution. "Presented on" therefore cites the
// page that details the service and displays its price
// (pagePrixDeLaPrestation, lib/situations.ts), no longer an anchor of the
// former page.
const trajectoireUrl = (slug: TrajectoireSlug) => `${baseUrl}${pagePrixDeLaPrestation(slug)}`;

// ─── Web services: two starting points (ADR-047) ────────────────────────────
// /solutions-web routes to two offer pages. Names, prices and timelines are
// read from lib/prestations-web.ts (which reads lib/trajectoires.ts for the
// Redesign). Offer names stay in French: they are the names the site displays.
const landingSummary = `${LANDING.nom} (premium landing page, ${price(LANDING.priceValue)} excl. VAT, copy and visuals included, live in ${LANDING.delaiSemaines} weeks, page ${LANDING.path})`;
const refonteWpSummary = `${REFONTE_WP.nom} (the Redesign service, ${FORMULES.map((f) => `${f.slug === "sur-mesure" ? "custom theme" : "headless"} from ${price(f.variante.priceValue)} excl. VAT`).join(" or ")}, page ${REFONTE_WP.path})`;

/** Where the page of a moment leads: /solutions-web orients, it no longer details the offers. */
const besoinPage = (href?: string) =>
  !href
    ? `Two offer pages for this moment: ${baseUrl}${LANDING.path} and ${baseUrl}${REFONTE_WP.path}; each path below has its own page.`
    : `Offers detailed on ${baseUrl}${href}.`;
const trajectoireSummary = TRAJECTOIRE_ORDER.map((slug) => {
  const t = TRAJECTOIRES[slug];
  return `${t.name.en}: ${t.technique.en}${t.recommended ? ", recommended" : ""}, from ${price(t.priceValue)} excl. VAT`;
}).join("; ");

/**
 * The two Redesign variants (ADR-031), read from lib/trajectoires.ts:
 * "Custom WordPress, from €2,250 excl. VAT (when …); Headless WordPress, …".
 */
const refonteVariants = (TRAJECTOIRES["forfait-headless"].variantes ?? [])
  .map((v) => `${v.technique.en}, from ${price(v.priceValue)} excl. VAT (${lowerFirst(v.quand.en).replace(/\.$/, "")})`)
  .join("; ");

const CTO_REFERENT = CTO_TIERS.find((tier) => tier.id === "referent")!;
const CTO_DIRECTION = CTO_TIERS.find((tier) => tier.id === "direction")!;

const maintenanceTier = (id: "essentiel" | "actif") =>
  MAINTENANCE_TIERS.find((tier) => tier.id === id)!;

/**
 * Care and maintenance grid, by site type and by tier (ADR-014): "WordPress
 * site: Essential €89 excl. VAT per month, Active €249 excl. VAT per month;
 * Headless site or web app: …". Read from lib/maintenance-offer.ts.
 */
const maintenanceGrid = MAINTENANCE_GRID_COLUMNS.map((col) => {
  const tiers = MAINTENANCE_TIERS.map(
    (tier) => `${tier.name.en} ${maintenancePriceLabel(tier.id, col.kind, "en")}`,
  ).join(", ");
  // Label kept as written: "WordPress site" starts with a proper noun.
  return `${col.label.en}: ${tiers}`;
}).join("; ");

const maintenanceSummary = MAINTENANCE_PRIX_VALIDES
  ? `care and maintenance (two tiers, from ${price(MAINTENANCE_PRICE_VALUE)} excl. VAT per month depending on the type of site, continuous watch with Sentinelle included) and `
  : "";

const maintenanceOffer = MAINTENANCE_PRIX_VALIDES
  ? `- Care and maintenance (two tiers, from ${price(MAINTENANCE_PRICE_VALUE)}/month): someone keeps the site running. Uptime monitored, daily backup, checked updates, vulnerabilities fixed, a monthly report in the online workspace. Continuous watch on the installed components, with Sentinelle included. Two tiers, ${maintenanceTier("essentiel").name.en} and ${maintenanceTier("actif").name.en}, for every type of site. Monthly grid: ${maintenanceGrid}. A headless site or a web app means two environments to keep running, each with its own updates. ${MAINTENANCE_COMMITMENT.en} Care starts with a review of the site. Presented on ${baseUrl}${MAINTENANCE_PATH} (French only), the page of the Manage moment, alongside the outsourced technical expert.
`
  : "";

const maintenanceKeyUrl = MAINTENANCE_PRIX_VALIDES
  ? `- WordPress maintenance, maintain and evolve over time (the Manage moment page, French only: care and maintenance, with monitoring, backups, checked updates, monthly report, continuous watch with Sentinelle included, two tiers ${maintenanceTier("essentiel").name.en} and ${maintenanceTier("actif").name.en}, grid by type of site, from ${price(MAINTENANCE_PRICE_VALUE)}/month, tiers detailed on /packs/site-a-tenir; and the outsourced technical expert, two tiers ${CTO_REFERENT.name.en} and ${CTO_DIRECTION.name.en}, from ${price(CTO_PRICE_VALUE)}/month, tiers detailed on /packs/decisions-techniques and /cto-externalise): ${baseUrl}${MAINTENANCE_PATH}
`
  : "";

// No offer name and no link while care and maintenance is left out of this file.
const sentinelleIncluded = MAINTENANCE_PRIX_VALIDES
  ? "included in care and maintenance"
  : "included in site care";
// The included months of care are displayed on the path pages and on /tarifs.
// The web service pages (/landing-evolutive, /refonte-wordpress) no longer
// announce them since ADR-047: the sentence says where they are displayed and
// does not extend them to the Vitrine évolutive.
const careIncluded =
  SUIVI_INCLUS_MOIS > 0
    ? `On the path pages and on /tarifs, each of these three services includes ${SUIVI_INCLUS_MOIS} months of care after launch.

`
    : "";

// ─── Technical and strategic watch (ADR-014) ────────────────────────────────
// Defined once, in VEILLE (lib/situations.ts): this file quotes it, it does not
// rewrite it. Where each form applies follows the care flag, like the rest.
const watchContinuousWhere = MAINTENANCE_PRIX_VALIDES
  ? `${lowerFirst(VEILLE.continu.ou.en)} (the outsourced technical expert)`
  : "in the outsourced technical expert";

const watchSection = `- ${VEILLE["premiere-analyse"].label.en}, ${lowerFirst(VEILLE["premiere-analyse"].ou.en)}. As the site defines it: "${VEILLE["premiere-analyse"].detail.en}"
- ${VEILLE.continu.label.en}, ${watchContinuousWhere}. As the site defines it: "${VEILLE.continu.detail.en}"`;

// ─── The offer by situation (ADR-014) ───────────────────────────────────────
// Three needs, seven situations, one pack per situation. Everything is read from
// lib/situations.ts: phrases, steps, step prices, computed budget. A pack is
// not a catalogue line, it assembles some.
const WHEN = { avant: "before", pendant: "during", apres: "after" } as const;

const packLine = (situation: Situation) => {
  const steps = situation.steps
    .map((step) => `${WHEN[step.quand]}, ${step.offre.en} (${lowerFirst(step.prix.en)})`)
    .join("; ");
  // Service page (page.solution): it shows the fixed price of the service, no
  // longer the first-year budget (which stays on /tarifs).
  const service = situation.page.solution && trajectoireDuPack(situation);
  const variant = !service && !sansSommeDeParcours(situation) && situation.budget.variante
    ? ` ${situation.budget.variante.label.en}: ${price(situation.budget.variante.total)} excl. VAT.`
    : "";
  const cost = service
    ? `Fixed price: ${lowerFirst(packPrixEntree(situation, "en"))}`
    : sansSommeDeParcours(situation)
      ? `Price: ${lowerFirst(packPrixEntree(situation, "en"))}`
      : `Floor budget: ${packBudgetLabel(situation, "en")}`;
  const recommended = situation.recommended ? " Recommended path." : "";
  return `- ${packNom(situation, "en")}: for the situation "${situation.phrase.en}". Offer at the centre of the path, ${situation.offre.en}. ${situation.resultat.en} Steps: ${steps}. ${cost}.${variant}${recommended} ${situation.lienExterne ? `Booking: ${situation.lienExterne}` : `Page (French only): ${baseUrl}${packHref(situation.slug)}`}`;
};

const packsSection = MAINTENANCE_PRIX_VALIDES
  ? `## Offer by Situation

The offer reads by situation, no longer by type of offer: the visitor starts from a need, recognises a situation, and reaches the path that answers it. ${BESOINS.length} needs, ${SITUATIONS.length} situations, one path per situation. A path is not one more offer: it puts catalogue offers in order (before, during, after) and gives their budget. Each path is named by a single term (${SITUATIONS.map((situation) => packNom(situation, "en")).join(", ")}). It creates no price and no discount: its budget is a floor, excluding VAT, the sum of public prices. The catalogue remains the one in the next section. Pack index (French only): ${baseUrl}${PACKS_PATH}.

${BESOINS.map(
  (besoin) => `### ${besoin.moment.en}: "${besoin.phrase.en}"

${besoinPage(besoin.href)}

${situationsDuBesoin(besoin.key).map(packLine).join("\n")}`,
).join("\n\n")}

`
  : "";

const packsKeyUrl = MAINTENANCE_PRIX_VALIDES
  ? `- Offers by situation (${BESOINS.length} needs, ${SITUATIONS.length} situations, one path per situation with what comes before, during and after, and its budget; French only): ${baseUrl}${PACKS_PATH}
`
  : "";

const packsSummary = MAINTENANCE_PRIX_VALIDES
  ? `The offer reads by situation: ${BESOINS.length} needs (${BESOINS.map((besoin) => `"${besoin.phrase.en}"`).join(", ")}), ${SITUATIONS.length} situations, one path per situation with its budget (/packs page); a path assembles catalogue offers, it adds none. `
  : "";

export async function GET() {
  const docs = readDirectoryEntries(
    path.join(process.cwd(), "content", "documentation"),
    "documentation",
  );
  const blogPosts = readDirectoryEntries(path.join(process.cwd(), "content", "blog"), "blog");
  const caseStudies = getCaseStudies("fr");
  // A demo is a fictional business: it counts among the documented case
  // studies (the number the proof strip displays), but this file says how many
  // there are, so that none passes for a client.
  const demoCount = caseStudies.filter((study) => study.isDemo).length;
  const demoNote =
    demoCount > 0
      ? ` (${demoCount} of them ${demoCount > 1 ? "are demos" : "is a demo"} built on a fictional business, labelled as such)`
      : "";

  // Case study titles and descriptions: the em dash is normalised on output
  // (editorial charter § 3), as in the page's <head> tags.
  const caseStudiesSection = caseStudies
    .map(
      (study) => `## ${stripEmDash(study.title, "title")}

URL: ${baseUrl}/etudes-de-cas/${study.slug}
${study.isDemo ? "Demo (fictional business, not a client)" : "Client"}: ${study.clientName}
Technologies: ${study.technologies.join(", ")}
Description: ${stripEmDash(study.description, "description")}
Results: ${study.results.map((result) => stripEmDash(result, "description")).join(" | ")}
`,
    )
    .join("\n");

  // Title and description come from the front matter: the em dash is
  // normalised on output (charter § 3). The article excerpt below is quoted
  // as written.
  const markdownEntries = [...blogPosts, ...docs]
    .map(
      (entry) => `## ${stripEmDash(entry.title, "title")}

URL: ${entry.url}
Description: ${stripEmDash(entry.description, "description")}

${entry.content}
`,
    )
    .join("\n");

  const content = `# Next Impact - extended LLM context

> Extended Markdown context for agents that need to understand Next Impact, its services, case studies and educational resources. The website itself is published in French only: every URL below serves French content (this file is an English summary).

## Entity Summary

Next Impact is a digital studio in France led by Agathe Karinthi-Martin: showcase website creation and WordPress redesign. The home page, the main menu ("Studio digital") and the web services page present two web services, one per starting point, each with its own offer page: ${landingSummary} to launch a project or test a market, ${refonteWpSummary} for a site that has aged. Price and timeline are written before starting, speed is measured, and there is a single point of contact from quote to launch. AI is a method argument (the human frames, AI executes), not the pitch. ${packsSummary}The /tarifs page and the paths present the catalogue in three moments, seven offers. Diagnose, before choosing: a free 15-minute call, audit + roadmap (${AUDIT_PRICE}). Evolve, three services at a fixed price for a redesign or a new site (${trajectoireSummary}); the Redesign is the service sold on the ${REFONTE_WP.path} page. Manage, once the site is live: ${maintenanceSummary}the outsourced technical expert (two tiers, from €${CTO_PRICE_VALUE} excl. VAT per month), for organisations that need ongoing technical direction without hiring. The ${LANDING.nom} is not listed on /tarifs: its price is on its own page. Every catalogue offer carries a technical and strategic watch: a first analysis in the audit + roadmap and in the three services, a continuous watch in the subscriptions of the Manage moment. Outside the catalogue: the free tech newsletter (Substack); and Sentinelle (the tech watch letter on the client's own site, personalized watch on the site's components, €${SENTINELLE_PRICE} per month), subscribed from the free site analysis report and ${sentinelleIncluded}. Signaux Faibles, the strategic watch run by AI agents, is presented as a case study, neither an offer nor priced. The /conseil page carries the two offers of the Diagnose moment in order of increasing commitment (free 15-minute call #choix-techno-ia, audit + roadmap #architecture-projet-ia); a closing banner points to the outsourced technical expert, which is detailed and subscribed on /cto-externalise. Legal entity: sole proprietorship Agathe Karinthi-Martin, French company register SIREN 532 675 386. Core expertise: showcase websites and landing pages, WordPress redesign, WordPress headless, Next.js, Astro, React, TypeScript, PostgreSQL, PWA, technical debt, SEO, technology watch (Master's degree in Technology Watch and Innovation, Aix-Marseille) and project scoping. Verifiable proof: 25+ projects delivered since 2020, ${caseStudies.length} documented case studies${demoNote}, PageSpeed score raised from 45 to 98 after redesign (Proditec case study), featured in Le Figaro (May 2026).

## Web Services (Studio digital)

The two web services presented on the home page, in the main menu and on the orientation page ${baseUrl}${PRESTATIONS_PATH} (French only). The visitor starts from a situation; each service is sold on its own page. Offer names stay in French: they are the names the site displays.

- ${LANDING.nom} (${baseUrl}${LANDING.path}): for a new project, a new offer or a new market, when it is not yet known which pages visitors will actually read. One accomplished long page, copy and visuals included; the next pages are added when the need is proven. Fixed price: ${price(LANDING.priceValue)} excl. VAT. Timeline: live in ${LANDING.delaiSemaines} weeks. Extension, a page added after launch: ${price(LANDING.extensionPriceValue)} excl. VAT per page, fixed price. The technical base (WordPress, Astro or Next.js) is chosen according to the project. Domain and hosting are in the client's name.
- ${REFONTE_WP.nom} (${baseUrl}${REFONTE_WP.path}): for an organisation whose offer and content are in place, and whose site has aged (slow, dated, painful to update). Content stays and the team still publishes in WordPress; design, speed and technical base are rebuilt. Two options on an equal footing, chosen according to the situation: ${FORMULES.map((f) => `${f.slug === "sur-mesure" ? "custom theme" : "headless"}, from ${price(f.variante.priceValue)} excl. VAT, ${f.semaines} weeks`).join("; ")}. Timeline: ${REFONTE_WP.delaiMin} to ${REFONTE_WP.delaiMax} weeks. Every redesign starts with a first technical and strategic watch analysis. Headless is explained on ${baseUrl}/wordpress-headless.
- Application or business tool: the web services page announces it in one line, as a quote on request after a call. The ${TRAJECTOIRES["forfait-webapp"].name.en} path gives its fixed price, from ${price(TRAJECTOIRES["forfait-webapp"].priceValue)} excl. VAT, on ${trajectoireUrl("forfait-webapp")}.

${packsSection}## Offer Architecture

The catalogue of the /tarifs page: seven offers, arranged in three moments, Diagnose, Evolve, Manage; paths assemble them. The ${LANDING.nom}, described above, has been added since 21 November 2026; it is not listed on /tarifs, its price is on its own page. The paths and every price and tier of the catalogue: ${baseUrl}/tarifs.

### ${VEILLE_TITRE.en} (what sets each offer apart)

Technical: what threatens what the client already runs. Strategic: what the context makes possible and the site does not do yet. It takes two forms.

${watchSection}

### Free entry point

- Free site analysis: one address, no access requested, the result by email. The site compared with its competitors, what it does for the business, what it is made of (CMS, plugins, server, libraries), what is at risk, and the service that fits the situation. At ${baseUrl}/scan (French only).

### Diagnose (before choosing: two one-off offers)

- 15-minute call: free, no commitment. Fifteen minutes on a video call to lay out the situation and know where to start (site analysis, audit + roadmap or a quote). Booked online from ${baseUrl}/conseil#choix-techno-ia; it is also where the "Free call" button leads across the site.
- Audit + roadmap (${AUDIT_PRICE}): audit report (performance, security, technical debt, plugins, hosting), a first technical and strategic watch analysis, costed recommendations, a step-by-step roadmap and a 1-hour debrief by video call. The document serves even if the work goes to someone else. Presented on ${baseUrl}/conseil#architecture-projet-ia.

### AI watch agents (outside the catalogue, no price)

Two watches, prepared by AI agents and reviewed by a human. Neither is a catalogue offer:

- Signaux Faibles: the strategic watch for the organisation. Scoped on three questions (what fills the order book, who decides, what would threaten the business within twelve months), then one scored note a week on the ecosystem and the competitive position, each axis rated strong, medium or nothing to report. An online space for the organisation, passwordless, readable offline. It is the tool behind the technical trade-offs and recommendations, not an offer: no price. Case study: ${baseUrl}/etudes-de-cas/signaux-faibles.
- Free newsletter: "Quelle techno pour mon site web a l'heure de l'IA ?" on Substack (monthly digest + weekly focus on the web & AI market). An AI agent prepares each draft from the watch database; Agathe reviews and publishes. Subscription directly at ${NEWSLETTER_SUBSCRIBE_URL} or from ${baseUrl}/contact (newsletter tab). The watch is kept by Agathe Karinthi-Martin, trained in the discipline (Master's degree in Technology Watch and Innovation, Aix-Marseille Universite).

### Evolve (three services at a fixed price, redesign or new site: price and timeline written before starting, 6 to 10 weeks)

The three catalogue services, as /tarifs and the path pages present them. Each carries a single name, the technical name as a subtitle, and starts with a first technical and strategic watch analysis. The home page and the web services page now present only one of them, the Redesign, under the name ${REFONTE_WP.nom} (see "Web Services" above); ${TRAJECTOIRES["forfait-classique"].name.en} and ${TRAJECTOIRES["forfait-webapp"].name.en} keep the page of their path.

${careIncluded}- ${trajectoireLabel("forfait-classique")}: the existing WordPress site is kept and brought up to standard (speed, plugin clean-up, security, hosting), with no rebuild and no new theme. Presented on ${trajectoireUrl("forfait-classique")}.
- ${trajectoireLabel("forfait-headless")}: the site is rebuilt and the team still publishes in WordPress. Two variants on an equal footing, chosen according to the situation (the site analysis decides): ${refonteVariants}. Recommended service. Presented on ${trajectoireUrl("forfait-headless")}.
- ${trajectoireLabel("forfait-webapp")}: web and/or mobile platform when the site has become a working tool. Presented on ${trajectoireUrl("forfait-webapp")}.

### Manage (subscriptions, once the site is live)

${maintenanceOffer}- Outsourced technical expert (two tiers, from €${CTO_PRICE_VALUE}/month, ${CTO_MIN_MONTHS}-month commitment then rolling monthly with ${CTO_NOTICE_MONTHS} months' notice): technical direction on shared time for the customer-facing digital estate of a company with no technical profile in-house. Someone who decides, writes it down, steers the vendors and answers for what is decided, and who proposes every month what should evolve. Adviser tier, ${price(CTO_REFERENT.price)}/month: a one-hour committee each month, decisions in writing within 48h, a quarterly roadmap, a dedicated watch of one page a month, three qualified evolutions a quarter, one opportunity review a year, quote review. Technical direction tier, ${price(CTO_DIRECTION.price)}/month: a two-hour committee, decisions within 24h, a continuously updated roadmap, a dedicated watch of one page a month plus a same-day alert, three costed evolutions a month, two opportunity reviews a year, vendor scoping and follow-up, four hours of implementation a month. The watch is continuous here: what puts at risk what already runs, and what the system could do and does not do yet. No retainer starts without the audit + roadmap first. Deliverables: system map, dated and budgeted roadmap, record of technical decisions, quote review with a costed alternative, three-year technology budget, continuity plan and handover pack, register of proposed evolutions, opportunity review. Scope: the website and web applications, online data and tools (CRM, emailing, forms, payments, appointment booking), AI components, hosting, security and compliance of those systems, vendors and the contracts that go with them. Detailed and subscribed on ${baseUrl}/cto-externalise, the reference page for this offer.

### Outside the catalogue: Sentinelle

- Sentinelle (€${SENTINELLE_PRICE}/month, cancel at any time, no notice): not a catalogue offer. It is subscribed from the free site analysis report (${baseUrl}/scan) and is ${sentinelleIncluded}. It is a tech watch letter on the client's project: ${OFFER_ISSUES_PER_MONTH} letters a month (on the 1st and the 15th), by email, prepared with AI and reviewed by a human before sending. Each letter has four parts: what changed (dated and sourced facts: vulnerability, end of support, new rule), the site in twelve points each concluded by act, watch or not concerned, three actions at most in order of urgency, and what comes next (three scenarios, consolidate, evolve or rebuild, with their order of cost, a six-month schedule and three questions to ask the provider). Between two letters, an alert if a severe vulnerability hits a version actually installed. Sentinelle warns and advises, it does not intervene on the site. Based on the site's public elements.

### Included

- Online workspace: every engagement is tracked in an online workspace (audit, site health, monthly reports, decisions, watch letters), organised by question (Missions, Your site, Act, Watch), passwordless login, everything downloadable. Presented on ${baseUrl}/espace-client (French only).
- Implementation: build only when the solution is clear and justified.

## Key URLs

Main menu: Audit, Studio digital (dropdown with the two web services, ${LANDING.nom} and ${REFONTE_WP.nom}; the entry itself leads to the web services page), Case studies.

- Home (the digital studio and its two web services, one per starting point: ${LANDING.nom} at ${formatEuros(LANDING.priceValue, "en")} excl. VAT, live in ${LANDING.delaiSemaines} weeks, to launch a project or test a market; ${REFONTE_WP.nom} from ${formatEuros(REFONTE_WP.priceValue, "en")} excl. VAT, ${REFONTE_WP.delaiMin} to ${REFONTE_WP.delaiMax} weeks, for a site that has aged; then proof figures, three case studies, testimonials, the page's speed measured live, the studio, a summary and an FAQ; the audit + roadmap${MAINTENANCE_PRIX_VALIDES ? ", care and maintenance" : ""} and the outsourced technical expert are not presented there, each has its own page; French only): ${baseUrl}/
${packsKeyUrl}- Redesign advice, two offers in order of increasing commitment (free 15-minute call #choix-techno-ia, audit + roadmap ${AUDIT_PRICE} #architecture-projet-ia), plus a closing banner that points to the outsourced technical expert: ${baseUrl}/conseil
${maintenanceKeyUrl}- Outsourced technical expert (monthly technical direction, two tiers, from €${CTO_PRICE_VALUE}/month): ${baseUrl}/cto-externalise
- Web services, the orientation page of the digital studio (two cards, one per situation, each with its price and timeline, leading to the two offer pages below; French only): ${baseUrl}${PRESTATIONS_PATH}
- ${LANDING.nom}, a premium landing page (${formatEuros(LANDING.priceValue, "en")} excl. VAT, copy and visuals included, live in ${LANDING.delaiSemaines} weeks; each extra page €${LANDING.extensionPriceValue} excl. VAT, fixed price; French only): ${baseUrl}${LANDING.path}
- Refonte WordPress, WordPress redesign (content kept, the team still publishes in WordPress; two options on an equal footing: ${FORMULES.map((f) => `${f.slug === "sur-mesure" ? "custom theme" : "headless"} from ${formatEuros(f.variante.priceValue, "en")} excl. VAT, ${f.semaines} weeks`).join("; ")}; French only): ${baseUrl}${REFONTE_WP.path}
- Headless WordPress pillar page (one of the two Redesign variants, alongside custom WordPress): ${baseUrl}/wordpress-headless
- Free site analysis (compared with competitors, components, what is at risk, the fitting service; result by email, no access requested; French only): ${baseUrl}/scan
- Prices (the paths by need with their budget, then every offer and tier of the catalogue, by moment; French only): ${baseUrl}/tarifs
- Client area (tour of the online workspace and client logins): ${baseUrl}/espace-client
- Case studies (projects delivered, the decision made, results; the list is arranged by offer in ${ONGLET_ORDER.length} tabs, ${ONGLET_ORDER.map((onglet) => frMessages.realisations.tabs[onglet]).join(", ")}; a demo carries a "Démo" label; the Signaux Faibles case study, ${baseUrl}/etudes-de-cas/signaux-faibles, stays online outside the list): ${baseUrl}/etudes-de-cas
- Documentation (decision hub "Which web tech?"): ${baseUrl}/documentation
- Tools (free decision tools, no sign-up): ${baseUrl}/outils
- Blog (data-backed field lessons and comparisons): ${baseUrl}/blog
- About (Agathe Karinthi-Martin, background and method): ${baseUrl}/a-propos
- Be found in the AI era (SEO & GEO section): ${baseUrl}/documentation/etre-trouve
- Contact: ${baseUrl}/contact
- Sitemap: ${baseUrl}/sitemap.xml

# Case Studies

${caseStudiesSection}

# Resources and Articles

${markdownEntries}
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
