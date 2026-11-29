import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { caseStudiesMeta, pageMetadata } from "@/lib/metadata";
import { dansLaListe, getCaseStudies, getCaseStudyCards } from "@/lib/case-studies-data";
import { BreadcrumbJsonLd, CollectionPageJsonLd } from "@/components/json-ld";
import CaseStudiesClient from "@/components/case-studies/CaseStudiesClient";
import { BlueprintSection } from "@/components/aspect/section";
import { AuditPromoBanner } from "@/components/audit/audit-promo-banner";
import type { Locale } from "@/i18n/routing";

// Revalidate toutes les 6 heures
export const revalidate = 21600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata.caseStudies(locale);
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "caseStudiesPage" });
  const breadcrumbItems = [
    { name: t("breadcrumbHome"), url: "/" },
    { name: t("breadcrumbCaseStudies"), url: "/etudes-de-cas" },
  ];

  // Le schéma CollectionPage dit ce que la page dit : même titre et même
  // description que les balises du <head> (lib/metadata.ts), et les seuls cas
  // qui ont une carte dans la grille (dansLaListe). Un cas retiré de la liste
  // ou dont l'onglet n'est plus affiché garde sa fiche et son entrée au
  // sitemap, sans figurer ici. Le tiret cadratin d'un titre de fiche est
  // normalisé dans le composant JSON-LD (charte § 3).
  const meta = caseStudiesMeta(locale);
  const caseStudyItems = getCaseStudies(locale)
    .filter(dansLaListe)
    .map((study) => ({
      name: study.title,
      url: `/etudes-de-cas/${study.slug}`,
      description: study.description,
    }));
  const cards = getCaseStudyCards(locale);

  return (
    <>
      <BreadcrumbJsonLd locale={locale} items={breadcrumbItems} />
      <CollectionPageJsonLd
        locale={locale}
        name={meta.title}
        description={meta.description}
        url="/etudes-de-cas"
        items={caseStudyItems}
      />
      <main>
        <CaseStudiesClient cards={cards} />
        {/* Maillage : inviter à situer son propre site par rapport aux projets. */}
        <BlueprintSection tone="obsidian" innerClassName="px-6 py-12 lg:px-8 lg:py-16">
          <AuditPromoBanner variant="caseStudy" />
        </BlueprintSection>
      </main>
    </>
  );
}
