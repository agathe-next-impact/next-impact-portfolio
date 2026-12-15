"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, Video, Mail, Newspaper, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NEWSLETTER_SUBSCRIBE_URL } from "@/lib/newsletter";
import { CTA_ECHANGE, ECHANGE_URL } from "@/lib/visio-conseil";

const PHONE = "0673981638";
const PHONE_DISPLAY = "06 73 98 16 38";
const EMAIL = "agathe@next-impact.digital";
// L'échange de 15 minutes, gratuit (ADR-023) : un seul agenda sur le site.
const VISIO_URL = ECHANGE_URL;

type OptionKey = "phone" | "visio" | "email" | "newsletter";

export function FloatingContact() {
  const [activeKey, setActiveKey] = useState<OptionKey | null>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<OptionKey | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const railRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("floatingContact");
  const pathname = usePathname();
  const locale = useLocale();

  type Option = {
    key: OptionKey;
    Icon: typeof Phone;
    label: string;
    sub: string;
    href: string;
    external?: boolean;
    /** Libellé du bouton, s'il diffère du nom du canal. */
    cta?: string;
  };

  const options: Option[] = [
    {
      key: "phone",
      Icon: Phone,
      label: t("phone"),
      sub: PHONE_DISPLAY,
      href: `tel:${PHONE}`,
    },
    {
      key: "visio",
      Icon: Video,
      label: t("video"),
      sub: t("videoDescription"),
      href: VISIO_URL,
      external: true,
      // Tout CTA vers l'échange gratuit porte ce libellé (2026-09-28).
      cta: CTA_ECHANGE.label[locale === "en" ? "en" : "fr"],
    },
    {
      key: "email",
      Icon: Mail,
      label: t("email"),
      sub: EMAIL,
      href: `mailto:${EMAIL}`,
    },
    {
      key: "newsletter",
      Icon: Newspaper,
      label: t("newsletter"),
      sub: t("newsletterDescription"),
      href: NEWSLETTER_SUBSCRIBE_URL,
      external: true,
    },
  ];

  const close = () => {
    setVisible(false);
    timerRef.current = setTimeout(() => setActiveKey(null), 180);
  };

  const toggle = (key: OptionKey) => {
    if (activeKey === key) {
      close();
      return;
    }
    clearTimeout(timerRef.current);
    setVisible(false);
    setActiveKey(key);
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (!activeKey) return;

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        panelRef.current?.contains(t) ||
        railRef.current?.contains(t)
      ) return;
      close();
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [activeKey]);

  const activeOption = options.find((o) => o.key === activeKey);

  // Pas de rail sur la page contact : elle présente déjà chaque mode en onglet.
  if (/^(\/en)?\/contact\/?$/.test(pathname ?? "")) return null;

  return (
    <>
      {/* Panel — slides in from the right, anchored to rail */}
      {activeKey && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label={t("ariaLabel")}
          className="fixed z-[49] w-64 border border-r-0 border-dark-gray/30 bg-jet motion-reduce:!transition-none"
          style={{
            right: "2.5rem",
            top: "50%",
            transform: `translateY(-50%) translateX(${visible ? "0" : "100%"})`,
            transition: "transform 0.18s ease",
          }}
        >
          <div className="px-5 pb-4 pt-5">
            <div className="mb-2.5 font-mono text-2xs uppercase tracking-[0.12em] text-mid-gray">
              {activeOption?.label}
            </div>

            <p className="mb-4 break-all font-mono text-2xs leading-relaxed text-foreground">
              {activeOption?.sub}
            </p>

            <a
              href={activeOption?.href}
              {...(activeOption?.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-1.5 border border-accent-secondary bg-accent-secondary px-3 py-1.5 font-mono text-2xs font-semibold uppercase tracking-[0.08em] text-obsidian transition-colors hover:bg-accent-secondary/85"
              onClick={close}
            >
              {activeOption?.cta ?? activeOption?.label}
              <ArrowRight size={10} />
            </a>
          </div>
        </div>
      )}

      {/* Rail — fixed right edge, vertically centered */}
      <div
        ref={railRef}
        aria-label={t("ariaLabel")}
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2 border border-r-0 border-obsidian/20 bg-accent-secondary shadow-lg"
      >
        {options.map((opt, i) => {
          const Icon = opt.Icon;
          const isActive = activeKey === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              aria-label={opt.label}
              aria-expanded={isActive}
              onClick={() => toggle(opt.key)}
              className={cn(
                "flex h-10 w-10 cursor-pointer items-center justify-center border-l-[3px] transition-colors duration-150",
                i > 0 && "border-t border-t-obsidian/20",
                isActive
                  ? "border-l-obsidian bg-obsidian/15 text-obsidian"
                  : hoveredKey === opt.key
                  ? "border-l-transparent bg-obsidian/10 text-obsidian"
                  : "border-l-transparent bg-transparent text-obsidian",
              )}
              onMouseEnter={() => setHoveredKey(opt.key)}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <Icon size={14} strokeWidth={1.5} />
            </button>
          );
        })}
      </div>
    </>
  );
}
