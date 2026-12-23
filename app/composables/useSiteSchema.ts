// app/composables/useSiteSchema.ts
export function useSiteSchema() {
  const { locale } = useI18n()
  const siteUrl = 'https://canajlift.al'
  const orgId = `${siteUrl}/#localbusiness`

  const isEn = computed(() => locale.value === 'en')

  const sharedOrg = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': orgId,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: [
      `${siteUrl}/images/hero-elevator-shaft.webp`,
      `${siteUrl}/images/project-commercial.webp`,
      `${siteUrl}/images/project-residential.webp`,
    ],
    telephone: '+355696042852',
    email: 'info@canajlift.al',
    priceRange: '$$',
    currenciesAccepted: 'ALL',
    paymentAccepted: ['Cash', 'Bank Transfer'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rruga Muhamet Deliu',
      addressLocality: 'Tiranë',
      addressRegion: 'Qarku i Tiranës',
      postalCode: '1062',
      addressCountry: 'AL',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.348868,
      longitude: 19.862798,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:00',
      },
    ],
    // isAccessibleForDisabled: true,
    sameAs: [
      'https://maps.app.goo.gl/GCrBLRUZZvJWBhUUA',
      'https://www.instagram.com/canajlift_shpk/',
      'https://www.companywall.al/kompania/canaj-lift/MM9gNRdq',
      'https://www.youtube.com/@CanajLift',
    ],
  }

  useSchemaOrg([
    computed(() => ({
      ...sharedOrg,
      name: 'Canaj Lift',
      alternateName: isEn.value ? 'Canaj Lift Albania' : 'Canaj Lift Shqipëri',
      description: isEn.value
        ? 'Canaj Lift offers over 20 years of experience in the installation, maintenance, and modernization of passenger, freight, car, and home elevators in Albania under European CE standards.'
        : 'Canaj Lift ofron mbi 20 vjet përvojë në instalimin, mirëmbajtjen dhe modernizimin e ashensorëve pasagjerësh, mallrash, makinash dhe homelift në Shqipëri sipas standardeve europiane CE.',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+355696042852',
          contactType: 'customer service',
          areaServed: 'AL',
          availableLanguage: isEn.value ? ['en', 'sq'] : ['sq', 'en'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+355696042852',
          contactType: 'emergency',
          hoursAvailable: '24/7',
          areaServed: 'AL',
          availableLanguage: isEn.value ? ['en', 'sq'] : ['sq', 'en'],
        },
      ],
      areaServed: isEn.value
        ? [
            { '@type': 'Country', name: 'Albania' },
            { '@type': 'City', name: 'Tirana' },
            { '@type': 'City', name: 'Durrës' },
            { '@type': 'City', name: 'Vlorë' },
            { '@type': 'City', name: 'Fier' },
            { '@type': 'City', name: 'Elbasan' },
          ]
        : [
            { '@type': 'Country', name: 'Shqipëri' },
            { '@type': 'City', name: 'Tiranë' },
            { '@type': 'City', name: 'Durrës' },
            { '@type': 'City', name: 'Vlorë' },
            { '@type': 'City', name: 'Fier' },
            { '@type': 'City', name: 'Elbasan' },
          ],
      knowsAbout: isEn.value
        ? [
            'Elevators',
            'Elevator design',
            'Elevator installation',
            'Elevator maintenance',
            'Elevator modernization',
            'Passenger elevators',
            'Car elevators',
            'Home lifts',
            'Panoramic elevators',
            'Hydraulic elevators',
            'CE standards',
          ]
        : [
            'Ashensorë',
            'Projektim ashensorësh',
            'Instalim ashensorësh',
            'Mirëmbajtje ashensorësh',
            'Modernizim ashensorësh',
            'Ashensorë pasagjerësh',
            'Ashensorë makinash',
            'Homelift',
            'Ashensorë panoramikë',
            'Ashensorë hidraulikë',
            'Standarde CE',
          ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: isEn.value ? 'Canaj Lift Services' : 'Shërbimet e Canaj Lift',
        itemListElement: isEn.value
          ? [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Elevator Design' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Elevator Supply & Installation' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '24/7 Maintenance & Service' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Elevator Modernization' } },
            ]
          : [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Projektim Ashensorësh' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Furnizim dhe Instalim Ashensorësh' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mirëmbajtje dhe Servis 24/7' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Modernizim Ashensorësh' } },
            ],
      },
    })),
  ])
}