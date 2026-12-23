// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/ui",
    "@nuxt/a11y",
    "@nuxtjs/seo",
    "@nuxtjs/i18n",
    "@nuxtjs/mcp-toolkit",
    "nitro-cloudflare-dev",
    "nuxt-ai-ready",
    "@nuxtjs/turnstile",
    "@nuxt/scripts",
  ],
  css: ["~/assets/css/main.css"],
  ssr: true,
  app: {
    baseURL: "/",
  },
  nitro: {
    preset: "cloudflare_module",

    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },
  turnstile: {
    siteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || "",
    addValidateEndpoint: true,
  },
  sitemap: {
    defaults: {
      lastmod: new Date().toISOString(),
      priority: 0.5,
      changefreq: "monthly",
    },
  },
   scripts: {
    registry: {
      googleAnalytics: {
        id: 'G-YXKQGWJN1T',
        trigger: 'onNuxtReady',
      }
    }
  },

  //   schemaOrg: {
  //     identity: {
  //       type: "HomeAndConstructionBusiness",
  //       "@id": "https://canajlift.al/#localbusiness",
  //       name: "Canaj Lift",
  //       alternateName: "Canaj Lift Shqipëri",
  //       url: "https://canajlift.al",
  //       logo: "https://canajlift.al/logo.png",
  //       description:
  //         "Canaj Lift ofron mbi 20 vjet përvojë në instalimin, mirëmbajtjen dhe modernizimin e ashensorëve pasagjerësh, mallrash, makinash dhe homelift në Shqipëri sipas standardeve europiane CE.",
  //       image: [
  //         "https://canajlift.al/images/hero-elevator-shaft.webp",
  //         "https://canajlift.al/images/project-commercial.webp",
  //         "https://canajlift.al/images/project-residential.webp",
  //       ],
  //       telephone: "+355696042852",
  //       email: "info@canajlift.al",
  //       priceRange: "$$",
  //       currenciesAccepted: "ALL",
  //       paymentAccepted: ["Cash", "Bank Transfer"],
  //       address: {
  //         streetAddress: "Rruga Muhamet Deliu",
  //         addressLocality: "Tiranë",
  //         addressRegion: "Qarku i Tiranës",
  //         postalCode: "1062",
  //         addressCountry: "AL",
  //       },
  //       geo: {
  //         "@type": "GeoCoordinates",
  //         latitude: 41.348868,
  //         longitude: 19.862798,
  //       },
  //       openingHoursSpecification: [
  //         {
  //           dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  //           opens: "08:30",
  //           closes: "17:00",
  //         },
  //       ],
  //       contactPoint: [
  //         {
  //           "@type": "ContactPoint",
  //           telephone: "+355696042852",
  //           contactType: "customer service",
  //           areaServed: "AL",
  //           availableLanguage: ["sq"],
  //         },
  //         {
  //           "@type": "ContactPoint",
  //           telephone: "+355696042852",
  //           contactType: "emergency",
  //           hoursAvailable: "24/7",
  //           areaServed: "AL",
  //           availableLanguage: ["sq"],
  //         },
  //       ],
  //       areaServed: [
  //         { "@type": "Country", name: "Shqipëri" },
  //         { "@type": "City", name: "Tiranë" },
  //         { "@type": "City", name: "Durrës" },
  //         { "@type": "City", name: "Vlorë" },
  //         { "@type": "City", name: "Fier" },
  //         { "@type": "City", name: "Elbasan" },
  //       ],
  //       knowsAbout: [
  //         "Ashensorë",
  //         "Projektim ashensorësh",
  //         "Instalim ashensorësh",
  //         "Mirëmbajtje ashensorësh",
  //         "Modernizim ashensorësh",
  //         "Ashensorë pasagjerësh",
  //         "Ashensorë makinash",
  //         "Homelift",
  //         "Ashensorë panoramikë",
  //         "Ashensorë hidraulikë",
  //         "Standarde CE",
  //       ],
  //       hasOfferCatalog: {
  //         "@type": "OfferCatalog",
  //         name: "Shërbimet e Canaj Lift",
  //         itemListElement: [
  //           {
  //             "@type": "Offer",
  //             itemOffered: { "@type": "Service", name: "Projektim Ashensorësh" },
  //           },
  //           {
  //             "@type": "Offer",
  //             itemOffered: {
  //               "@type": "Service",
  //               name: "Furnizim dhe Instalim Ashensorësh",
  //             },
  //           },
  //           {
  //             "@type": "Offer",
  //             itemOffered: {
  //               "@type": "Service",
  //               name: "Mirëmbajtje dhe Servis 24/7",
  //             },
  //           },
  //           {
  //             "@type": "Offer",
  //             itemOffered: { "@type": "Service", name: "Modernizim Ashensorësh" },
  //           },
  //         ],
  //       },
  //       isAccessibleForDisabled: true,
  //       sameAs: [
  //         "https://maps.app.goo.gl/GCrBLRUZZvJWBhUUA",
  //         "https://www.instagram.com/canajlift_shpk/",
  //         "https://www.companywall.al/kompania/canaj-lift/MM9gNRdq",
  //         "https://www.youtube.com/@CanajLift",
  //       ],
  //     },
  //   },
  runtimeConfig: {
    resendApiKey: "",
    contactFromEmail: "",
    contactToEmail: "",
    turnstile: {
      secretKey: process.env.NUXT_TURNSTILE_SECRET_KEY || "",
    },
  },
  spaLoadingTemplate: "loading.html",
  site: {
    url: "https://canajlift.al",
    name: "Canaj Lift",
    titleTemplate: '%s',
    description:
      "Canaj Lift ofron mbi 20 vjet përvojë në instalimin, mirëmbajtjen dhe modernizimin e ashensorëve pasagjerësh, mallrash, makinash dhe homelift në Shqipëri sipas standardeve europiane CE.",
    defaultLocale: "sq",
  },
  robots: {
    robotsTxt: true,
  },
  i18n: {
    strategy: "prefix_except_default",
    defaultLocale: "sq",
    langDir: "locales",
    locales: [
      { code: "sq", name: "Shqip", language: "sq-AL", file: "sq.json" },
      { code: "en", name: "English", language: "en-US", file: "en.json" },
    ],
    detectBrowserLanguage: false,
  },
  vite: {
    optimizeDeps: {
      include: [
        "@headlessui/vue",
        "@heroicons/vue/16/solid",
        "@heroicons/vue/20/solid",
        "@heroicons/vue/24/outline",
        "@vue/devtools-core",
      ],
    },
  },
});
