import type { ProfileId } from "@/lib/documentation-profiles";
import type {
  CaseStudiesPageVariant,
  AboutPageVariant,
  ExpandableCardVariant,
} from "@/lib/homepage-profiles";

// ─── Case studies page variants ──────────────────────────────────────────────

export const CASE_STUDIES_PAGE_VARIANTS_EN: Record<ProfileId | "default", CaseStudiesPageVariant> = {
  default: {
    titre: "Case studies",
    sousTitre:
      "Each project tells a decision: why this tech, this budget, this timeline — and what it delivered.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filter by family",
    ctaLabel: "Discuss your project",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Got a similar project in mind? Let's talk about your needs and goals.",
  },
  decideur: {
    titre: "Our client case studies",
    sousTitre:
      "Real projects with measurable results: performance, SEO and conversion at the service of growth.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filter by industry",
    ctaLabel: "Evaluate my project",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Want similar results for your organization? Let's talk about your potential ROI.",
    projectHighlightLabel: "Key results",
  },
  utilisateur: {
    titre: "Simple, high-performance sites",
    sousTitre:
      "Sites their owners run day to day with WordPress — simply, without any technical skills.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Browse projects",
    ctaLabel: "See a demo",
    ctaHref: "/demo",
    ctaDescription:
      "Want to see what day-to-day content management looks like? Watch a live demo.",
  },
  developpeur: {
    titre: "Technical case studies",
    sousTitre:
      "Optimized classic WordPress sites, Headless WordPress + Next.js, custom web apps and mobile PWAs. REST API, WPGraphQL, PostgreSQL. Technical details for every project.",
    defaultTab: "vitrine-evolutive",
    tabsLabel: "Filter by architecture",
    ctaLabel: "Explore documentation",
    ctaHref: "/documentation",
    ctaDescription:
      "Dive into the technical architecture: implementation guides, patterns and detailed stack choices.",
  },
};

// ─── About page variants ─────────────────────────────────────────────────────

export const ABOUT_PAGE_VARIANTS_EN: Record<ProfileId | "default", AboutPageVariant> = {
  default: {
    titre: "About",
    sousTitre:
      "Two complementary skill sets: modernizing the WordPress sites that are worth it, and building custom web and mobile applications when WordPress is no longer the right tool.",
    manifesteIntro:
      "WordPress powers more than 40% of the web. For many projects, it's still the right foundation — when properly modernized. But when the stake is no longer editorial but applicative (marketplace, business platform, mobile tool, simulator), WordPress hits its limits. In that case, you have to build something else, with the same autonomy promise: a custom admin so you stay in control of your content, your data and your users.",
    manifesteAccroche:
      "Next Impact is two complementary skill sets: modernizing WordPress sites and building custom applications. The right tool for the right project.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Guaranteed management autonomy",
        description:
          "On a WordPress site, you keep the admin you already know. On a custom application, a dedicated admin is built for your business logic — you stay in control of your content, your data and your users without ongoing technical dependency.",
        items: [
          "WordPress site: identical WordPress admin",
          "Web app: custom admin for your business",
          "Editorial workflow unchanged on the content side",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Rebuild the front end",
        description:
          "Several technical paths to modernize: optimized classic WordPress theme, Headless WordPress + Next.js for scalable platforms, or custom application when WordPress is no longer the right tool.",
        items: [
          "Core Web Vitals all green",
          "Industrial-grade technical SEO",
          "Modern, maintainable, documented stack",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Sustainable digital by design",
        description:
          "Technical performance also means environmental performance. Every line of code and every hosting choice is made to reduce digital carbon footprint.",
        items: ["Lean, optimized code", "Eco-conscious hosting"],
      },
    ],
    citation:
      "WordPress isn't the problem. What we do with it can be — and that's what I modernize. When it isn't the right answer, I build something else.",
    ctaLabel: "Discuss your project",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Want to know more about our approach? Let's talk about your needs.",
  },
  decideur: {
    titre: "Why Next Impact",
    sousTitre:
      "WordPress modernization as a growth lever: measurable ROI, stronger security, competitive edge.",
    manifesteIntro:
      "A slow site is expensive. Each extra second of load time costs 7% of conversions. A vulnerable site can destroy years of trust in a single incident. Modernizing your WordPress — from optimized theme to full headless — is one of today's web investments with the best cost/impact ratio.",
    manifesteAccroche:
      "Next Impact turns your WordPress into a lasting competitive edge, without breaking what already works on the editorial side.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Performance and conversion",
        description:
          "A fast site converts better. PageSpeed score directly impacts SEO, bounce rate and conversion rate — measurable business metrics.",
        items: [
          "PageSpeed score 95+ targeted",
          "Direct SEO impact on your organic traffic",
          "Conversion rate optimized by speed",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Security and longevity",
        description:
          "Headless architecture decouples your back office from the public site. Your WordPress is no longer exposed to attacks, your data is protected.",
        items: [
          "Reduced attack surface through decoupling",
          "Modern, long-term-maintainable infrastructure",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Several paths, controlled investment",
        description:
          "Not every project needs the same solution. The right technical path is the one that pays back your investment — not the most sophisticated one.",
        items: [
          "Classic WordPress site for showcases",
          "Headless + Next.js for SEO-heavy sites or scalable platforms",
          "Custom web app or mobile app when WordPress is no longer the right tool",
        ],
      },
    ],
    citation:
      "Every project is a strategic investment. My role is to make sure it generates measurable results — at the right technical tier.",
    ctaLabel: "Evaluate my project",
    ctaHref: "https://calendar.app.google/RwZqaabSR5aDMnk46",
    ctaDescription:
      "Let's discuss your business goals and the ROI you can expect.",
  },
  utilisateur: {
    titre: "Who I am",
    sousTitre:
      "Sites that are simple to manage, fast for your visitors — with the WordPress you already know.",
    manifesteIntro:
      "You manage a website day to day and you deserve a tool that just works. No bugs, no slow pages, no headaches. With Next Impact, you keep WordPress to manage your content, and I take care of the technical side so your site is fast, secure and pleasant — for you and for your visitors.",
    manifesteAccroche:
      "Next Impact frees you from technical concerns so you can focus on your content.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "Your WordPress, only better",
        description:
          "You keep exactly the same WordPress interface to create pages, publish posts and manage media. Nothing new to learn.",
        items: [
          "Identical WordPress admin interface",
          "Publish in a few clicks, just like before",
          "Preview rendering before publishing",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "A fast site for your visitors",
        description:
          "Your visitors get your content instantly. No more pages that take seconds to load — your site responds at a glance.",
        items: [
          "Pages that load in under a second",
          "Smooth navigation on mobile and desktop",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "Training and support included",
        description:
          "You're never alone. Personalized training and user documentation help you become autonomous from day one.",
        items: [
          "Training tailored to your level",
          "User documentation made for your site",
        ],
      },
    ],
    citation:
      "My goal: that you can run your site with peace of mind, never needing technical skills.",
    ctaLabel: "See a demo",
    ctaHref: "/demo",
    ctaDescription:
      "Discover what day-to-day content management looks like with a Next Impact site.",
  },
  developpeur: {
    titre: "The Next Impact stack",
    sousTitre:
      "Optimized classic WordPress, Headless WordPress + Next.js, custom web apps (Next.js + PostgreSQL), mobile PWA. Decoupled architecture, SSG/SSR/ISR, TypeScript, Vercel deployment.",
    manifesteIntro:
      "Next Impact was born from the conviction that WordPress sites deserve a modern architecture — and that not everything deserves to be a WordPress site. For showcase and editorial platforms, WordPress stays a solid foundation when properly modernized. For marketplaces, business tools or mobile applications, we build something else: custom web app or PWA, with an autonomous admin tailored to the project's logic.",
    manifesteAccroche:
      "Two complementary skill sets, one core conviction: the right tool for the right project.",
    piliers: [
      {
        icon: "/icons/brand-reach-icon.svg",
        title: "WordPress as editorial backbone",
        description:
          "WordPress as backend, REST API or WPGraphQL for data fetching. Custom Post Types and ACF Pro for modeling. Native preview mode and draft handling.",
        items: [
          "WordPress REST API + WPGraphQL",
          "Custom Post Types and ACF Pro for modeling",
          "Preview mode and draft handling",
        ],
      },
      {
        icon: "/icons/globe-network-icon.svg",
        title: "Four technical paths",
        description:
          "Optimized classic WordPress theme, Headless + Next.js App Router (SSG/ISR/SSR) for scalable editorial platforms, custom web app (Next.js + serverless PostgreSQL, autonomous admin), or installable mobile PWA.",
        items: [
          "Classic: WordPress with modern custom theme",
          "Headless / Web app: Headless WordPress + Next.js (SSG/ISR/SSR)",
          "Web app: Next.js + PostgreSQL + custom autonomous admin",
          "Mobile app: Next.js PWA, geolocation and local persistence as needed",
        ],
      },
      {
        icon: "/icons/eco-design-icon.svg",
        title: "DevOps and deployment",
        description:
          "CI/CD via Vercel with preview deployments on every PR. Instant rollback, monitoring and centralized logs. For the monolithic stack, automated build and deployment to WordPress hosting.",
        items: [
          "Vercel deployment with per-branch previews",
          "Automated CI/CD pipeline (lint, type-check, build)",
        ],
      },
    ],
    citation:
      "The best architecture is one that's invisible to the end user and crystal-clear to the developer who maintains it.",
    ctaLabel: "Explore documentation",
    ctaHref: "/documentation",
    ctaDescription:
      "Architecture guides, implementation patterns and detailed technical choices.",
  },
};

// ─── Expandable cards variants ───────────────────────────────────────────────

export const EXPANDABLE_CARDS_VARIANTS_EN: Record<
  ProfileId | "default",
  ExpandableCardVariant[]
> = {
  default: [
    {
      title: "How headless works",
      description:
        "Understand the core principles of Headless and how this architecture is reshaping the way websites are built and run.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "Learn more",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "Why pick headless?",
      description:
        "Understand the concrete gains: load times cut in half, lower maintenance cost, and measurable ROI on your web investment.",
      src: "/icons/scan-icon.svg",
      ctaText: "Learn more",
      ctaLink: "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "What goals does it fit?",
      description:
        "See if your project matches: traffic spikes to absorb, eco-design, multisite, customer portal or business application.",
      src: "/icons/analytics-icon.svg",
      ctaText: "Learn more",
      ctaLink: "/documentation/wordpress-headless/dois-je-passer-au-headless",
    },
  ],
  decideur: [
    {
      title: "Headless as a strategic edge",
      description:
        "Understand how decoupling frontend and backend translates into a competitive advantage for your business.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "Learn more",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "ROI and business performance",
      description:
        "Measurable indicators: load time, conversion rate, SEO ranking. Direct impact on your revenue.",
      src: "/icons/scan-icon.svg",
      ctaText: "See the numbers",
      ctaLink: "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "Use cases: growth and investment",
      description:
        "Concrete examples of SMBs and organizations that transformed their online presence through targeted WordPress modernization.",
      src: "/icons/analytics-icon.svg",
      ctaText: "View case studies",
      ctaLink: "/etudes-de-cas",
    },
  ],
  utilisateur: [
    {
      title: "WordPress stays your tool",
      description:
        "No new tool to learn. You keep managing your content in WordPress, exactly as before — only better.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "Learn more",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "A faster site for your visitors",
      description:
        "Your pages load instantly. Your visitors stay longer, interact more and come back.",
      src: "/icons/scan-icon.svg",
      ctaText: "Understand the gains",
      ctaLink: "/documentation/wordpress-headless/performance-et-core-web-vitals",
    },
    {
      title: "Run your content day to day",
      description:
        "Preview, media library, editorial workflow: everything you need to publish with confidence.",
      src: "/icons/analytics-icon.svg",
      ctaText: "See the workflow",
      ctaLink: "/documentation/wordpress-headless/gerer-le-contenu",
    },
  ],
  developpeur: [
    {
      title: "Decoupled architecture",
      description:
        "REST / GraphQL API on the backend, React on the frontend. Understand the separation of concerns and data fetching.",
      src: "/icons/desktop-headless-icon.svg",
      ctaText: "View architecture",
      ctaLink: "/documentation/wordpress-headless/comprendre-le-headless",
    },
    {
      title: "Stack and performance",
      description:
        "Next.js, SSG/SSR/ISR, Core Web Vitals, image optimization. The technical choices for a 100 Lighthouse.",
      src: "/icons/scan-icon.svg",
      ctaText: "Explore the stack",
      ctaLink: "/documentation/wordpress-headless/nextjs-pour-wordpress-headless",
    },
    {
      title: "End-to-end implementation",
      description:
        "From the headless WordPress setup to Vercel deployment: endpoints, JWT authentication, CI/CD and going live.",
      src: "/icons/analytics-icon.svg",
      ctaText: "View the guide",
      ctaLink: "/documentation/wordpress-headless/deploiement-vercel-nextjs",
    },
  ],
};
