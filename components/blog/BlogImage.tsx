import Image from "next/image"

/**
 * Image d'article MDX. Une image locale dont le MDX donne `width` et `height`
 * passe par next/image : srcset adapté à l'écran, AVIF/WebP, chargement
 * différé, place réservée (pas de décalage de mise en page). Sinon, repli
 * sur une balise <img> en chargement différé.
 */

// Colonne d'article : section de 1200 px max, marges px-6 (mobile) / px-8.
const ARTICLE_SIZES = "(min-width: 1200px) 1136px, (min-width: 1024px) calc(100vw - 64px), calc(100vw - 48px)"

export function BlogImage({
  src,
  alt = "",
  width,
  height,
  loading,
  className,
  title,
}: React.ComponentProps<"img">) {
  const w = Number(width)
  const h = Number(height)

  if (typeof src === "string" && src.startsWith("/") && w > 0 && h > 0) {
    return (
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        sizes={ARTICLE_SIZES}
        // Première image d'un article : passer loading="eager" dans le MDX.
        priority={loading === "eager"}
        className={className}
        title={title}
      />
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={loading ?? "lazy"}
      decoding="async"
      className={className}
      title={title}
    />
  )
}
