import { Metadata } from "next"
import { notFound } from "next/navigation"
import { compileMDX } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import { getBlogPost, getBlogPosts, hasEnglishBlogPost } from "@/lib/blog"
import { BlogLayout } from "@/components/blog/BlogLayout"
import { BlogImage } from "@/components/blog/BlogImage"
import { ArticleCallout } from "@/components/articles/ArticleCallout"
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/json-ld"
import { ReadingProgress } from "@/components/ui/reading-progress"

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\wÀ-ÖØ-öø-ÿ-]/g, "")
}

function extractText(children: React.ReactNode): string {
  if (typeof children === "string") return children
  if (typeof children === "number") return String(children)
  if (Array.isArray(children)) return children.map(extractText).join("")
  if (children && typeof children === "object" && "props" in children) {
    return extractText((children.props as { children?: React.ReactNode }).children)
  }
  return ""
}

function BlogH2({ children }: { children?: React.ReactNode }) {
  const text = extractText(children)
  const id = slugify(text)
  return <h2 id={id}>{children}</h2>
}

function BlogH3({ children }: { children?: React.ReactNode }) {
  const text = extractText(children)
  const id = slugify(text)
  return <h3 id={id}>{children}</h3>
}

function BlogTable(props: React.ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto my-8 rounded-xl">
      <table {...props} />
    </div>
  )
}

const mdxComponents = {
  h2: BlogH2,
  h3: BlogH3,
  table: BlogTable,
  img: BlogImage,
  BlogImage,
  Callout: ArticleCallout,
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: import("@/i18n/routing").Locale }>
}): Promise<Metadata> {
  const { slug, locale } = await params
  try {
    const post = await getBlogPost(slug, locale)
    const { generatePageMetadata } = await import("@/lib/metadata")
    return generatePageMetadata({
      // Pas de suffixe de marque : le template `%s | Next Impact` du layout
      // l'ajoute déjà (sinon la marque apparaît deux fois dans le <title>).
      title: post.seoTitle ?? post.title,
      description: post.excerpt || post.title,
      path: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      keywords: post.tags,
      locale,
      // Sans version anglaise, la page EN sert le texte français : on ne
      // l'annonce pas en hreflang et on ne l'indexe pas (doublon de la page FR).
      ...(hasEnglishBlogPost(slug)
        ? {}
        : { alternateLocales: ["fr" as const], noindex: locale === "en" }),
    })
  } catch {
    return {
      title:
        locale === "en"
          ? "Article not found"
          : "Article introuvable",
    }
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: import("@/i18n/routing").Locale }>
}) {
  const { slug, locale } = await params

  let post
  try {
    post = await getBlogPost(slug, locale)
  } catch {
    notFound()
  }

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  })

  const breadcrumbItems = [
    { name: locale === "en" ? "Home" : "Accueil", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${slug}` },
  ]

  return (
    <>
      <ReadingProgress />
      <BreadcrumbJsonLd locale={locale} items={breadcrumbItems} />
      <ArticleJsonLd
        locale={locale}
        inLanguage={locale === "en" && !post.isFallback ? "en-US" : "fr-FR"}
        title={post.title}
        description={post.excerpt || post.title}
        image="/img/desktop-screen-next-impact.png"
        datePublished={post.date || new Date().toISOString()}
        author={post.author || "Agathe Karinthi-Martin"}
        url={`/blog/${slug}`}
      />
      <BlogLayout post={post}>{content}</BlogLayout>
    </>
  )
}
