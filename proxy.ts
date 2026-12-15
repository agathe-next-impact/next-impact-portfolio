import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

// Le seul domaine qui doit être indexé. Les logs de production du 2026-08-16
// montrent le même déploiement servi sur trois hôtes — www.next-impact.digital,
// www.agat.dev et l'URL brute *.vercel.app — et crawlé sur les trois
// (GeedoShopProductFinder sur agat.dev, HeadlessChrome sur .vercel.app). Les
// canonicals pointent bien ici, mais un canonical est un conseil : il ne coûte
// rien d'être explicite. Tout hôte non canonique répond en noindex.
//
// Ceci empêche l'indexation des hôtes non canoniques (dont les URL
// *.vercel.app). agat.dev est, lui, redirigé en 308 vers le domaine canonique
// (next.config.mjs, 2026-09-28).
const CANONICAL_HOST = "www.next-impact.digital";

export default function proxy(request: NextRequest) {
  const response = handleI18n(request);

  const host = request.headers.get("host")?.toLowerCase();
  if (host && host !== CANONICAL_HOST) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  // Match all paths except API, Next internals, static files,
  // and SEO route handlers (sitemap, robots, llms, manifest).
  //
  // Routes non localisées, servies hors de `app/[locale]/` : sans cette
  // exclusion, next-intl réécrirait /admin-cto en /fr/admin-cto (localePrefix
  // "as-needed") — route inexistante → 404.
  //   · `admin-cto`, `espace-direction` : l'espace client de l'offre expert
  //     technique externalisé (app/(cto)/).
  // Les entrées sont des préfixes : ne pas en raccourcir une (`espace` seul
  // attrapait aussi /espace-client, page vitrine localisée, constaté en 404 le
  // 2026-09-28).
  matcher: [
    "/((?!api|_next|_vercel|admin-cto|espace-direction|sitemap.xml|robots.txt|llms.txt|manifest.webmanifest|favicon.ico|.*\\..*).*)",
  ],
};
