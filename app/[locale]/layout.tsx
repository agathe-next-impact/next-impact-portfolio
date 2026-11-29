import type { Metadata } from 'next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { figtree, interTight, geistMono } from '../fonts'
import Header from '@/components/header'
import '../globals.css'
import Footer from '@/components/footer'
import { MetadataDebugger } from '@/components/metadata-debugger'
import { OrganizationJsonLd, WebsiteJsonLd } from '@/components/json-ld'
import { ConsentManager } from '@/components/consent-manager'
import { DocumentationModeProvider } from '@/contexts/documentation-mode-context'
import { FloatingContact } from '@/components/floating-contact'
import { ThemeProvider } from '@/components/theme-provider'
import { MotionProvider } from '@/components/motion-provider'
import { routing, ENGLISH_PUBLISHED } from '@/i18n/routing'
import { homeMeta, siteConfig } from '@/lib/metadata'

const SITE_URL = 'https://www.next-impact.digital'

// Valeurs par défaut (fallback) du site, déclinées par locale.
// Chaque page surcharge ces métadonnées via generatePageMetadata ;
// ce bloc sert de repli cohérent pour toute page qui ne le ferait pas.
//
// Le repli dit ce que la home dit (ADR-047, 2026-11-21) : titre et description
// lus dans lib/metadata.ts (`homeMeta`), qui lit lui-même noms et prix dans
// lib/prestations-web.ts. Jusqu'au 2026-11-23, ce bloc recopiait l'ancienne
// présentation (« Refonte de site WordPress », « Trois prestations :
// Optimisation, Refonte ou Évolution », « au forfait, en 6 à 10 semaines »),
// que la home ne porte plus. La home est rédigée en français ; l'anglais,
// fermé (ENGLISH_PUBLISHED), reçoit les mêmes textes, comme dans `homeMeta`.
const layoutMeta = (locale: 'fr' | 'en') => {
  const home = homeMeta(locale)
  return {
    title: home.title,
    description: home.description,
    ogTitle: home.title,
    ogDescription: home.description,
    ogLocale: locale === 'en' ? 'en_US' : 'fr_FR',
    altOgLocale: locale === 'en' ? 'fr_FR' : 'en_US',
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  const m = layoutMeta(isEn ? 'en' : 'fr')
  const canonical = isEn ? '/en' : '/'
  const ogUrl = isEn ? `${SITE_URL}/en` : SITE_URL

  // Image OpenGraph générée à la volée (/og.png) à partir du titre/description.
  const ogImageUrl = `${SITE_URL}/og.png?${new URLSearchParams({
    title: m.ogTitle,
    desc: m.ogDescription,
  }).toString()}`

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: m.title,
      template: '%s | Next Impact',
    },
    description: m.description,
    // Mêmes mots-clés communs que generatePageMetadata (siteConfig.keywords),
    // alignés sur le catalogue. Les anciens (« conseil techno web », « IA
    // coding », « no-code », « SaaS »…) décrivaient un positionnement abandonné.
    keywords: [...new Set([...siteConfig.keywords, ...(homeMeta(isEn ? 'en' : 'fr').keywords ?? [])])],
    authors: [{ name: 'Agathe Karinthi-Martin', url: SITE_URL }],
    creator: 'Agathe Karinthi-Martin',
    publisher: 'Next Impact',
    // Icônes : conventions de fichiers d'app/ (favicon.ico, icon.png,
    // apple-icon.png), le carré bleu uni de /logo-carre-bleu.png (#12196e),
    // choix d'Agathe du 2026-09-28 qui remplace le monogramme « n.d ».
    openGraph: {
      type: 'website',
      locale: m.ogLocale,
      alternateLocale: ENGLISH_PUBLISHED ? [m.altOgLocale] : [],
      siteName: 'Next Impact',
      title: m.ogTitle,
      description: m.ogDescription,
      url: ogUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: m.ogTitle,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.ogTitle,
      description: m.ogDescription,
      images: [
        {
          url: ogImageUrl,
          alt: m.ogTitle,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical,
      // L'anglais n'est annoncé que s'il est publié (ENGLISH_PUBLISHED).
      languages: {
        'fr-FR': '/',
        ...(ENGLISH_PUBLISHED ? { 'en-US': '/en' } : {}),
        'x-default': '/',
      },
    },
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// N'autoriser que les locales connues (fr / en). Toute autre valeur de segment
// — typiquement le scan de bots vers /aa.php, /ads.txt, etc. que le middleware
// next-intl laisse passer car le chemin contient un point — renvoie un 404 net
// au niveau du routing, AVANT generateMetadata/rendu. Évite le 500
// « Cannot read properties of undefined » quand HOME_BY_LOCALE[locale] est undefined.
export const dynamicParams = false

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }
  setRequestLocale(locale)

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`scroll-smooth ${figtree.variable} ${interTight.variable} ${geistMono.variable}`}
    >
      <body>
        <OrganizationJsonLd />
        {/* Nœud WebSite sur toutes les pages : #website est référencé partout
            (CollectionPage.isPartOf, WebPage) et n'était défini que sur la home. */}
        <WebsiteJsonLd />
        <NextIntlClientProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="theme-v2" themes={['light', 'dark']} disableTransitionOnChange>
            <DocumentationModeProvider>
              <MotionProvider>
                <Header />
                {children}
                <Footer />
                <FloatingContact />
                <ConsentManager />
                <MetadataDebugger />
              </MotionProvider>
            </DocumentationModeProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
