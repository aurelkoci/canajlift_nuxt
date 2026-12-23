<script setup>
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/vue/20/solid'

const { t, te } = useI18n()
const tr = (key, fallback) => (te(key) ? t(key) : fallback)

const items = useBreadcrumbItems({
    overrides: computed(() => [
        { label: t('common.home') },
        { label: t('nav.services') },
    ]),
})

useSeoMeta({
    title: () => t('seo.services.title'),
    description: () => t('seo.services.description'),
})

useSchemaOrg([
    defineWebPage({
        name: () => t('seo.services.name'),
        description: () => t('seo.services.description'),
    }),
    defineService({
        name: () => t('seo.services.name'),
        description: () => t('seo.services.description'),
        serviceType: () => t('seo.services.name'),
        provider: { '@id': 'https://canajlift.al/#localbusiness' },
        areaServed: () => t('seo.services.areaServed'),
    }),
    defineBreadcrumb({
        itemListElement: items.value
    })
])

const services = computed(() => [
    {
        name: tr('home.serviceCards.installation.name', 'Instalim Profesional'),
        description: tr(
            'home.serviceCards.installation.description',
            '12 grupe instalimi të certifikuara për projekte bazike deri te ato më komplekse.'
        ),
        highlight: tr('home.serviceCards.installation.highlight', 'Rreth 20 ashensorë të instaluar çdo muaj në afat dhe siguri të plotë.'),
        href: '/sherbime/instalim',
        icon: '/icon/Instalim.svg',
    },
    {
        name: tr('home.serviceCards.maintenance.name', 'Mirëmbajtje & Servis 24/7'),
        description: tr(
            'home.serviceCards.maintenance.description',
            'Plane të personalizuara periodike dhe gatishmëri 24/7 për çdo emergjencë.'
        ),
        highlight: tr('home.serviceCards.maintenance.highlight', 'Mbi 400 ashensorë aktivë nën mirëmbajtjen tonë të vazhdueshme.'),
        href: '/sherbime/mirembajtje',
        icon: '/icon/Mirembajtje.svg',
    },
    {
        name: tr('home.serviceCards.modernization.name', 'Modernizim Sistemesh'),
        description: tr(
            'home.serviceCards.modernization.description',
            'Përditësim i kompjuterizuar, automatizim dhe rritje e efikasitetit për ashensorët ekzistues.'
        ),
        highlight: tr('home.serviceCards.modernization.highlight', 'Përshtatje e plotë me standardet e fundit industriale europiane.'),
        href: '/sherbime/modernizim',
        icon: '/icon/Modernizim.svg',
    },
    {
        name: tr('home.serviceCards.spareParts.name', 'Pjesë Këmbimi Origjinale'),
        description: tr(
            'home.serviceCards.spareParts.description',
            'Furnizim i shpejtë nga stoku ynë i përhershëm me komponentë origjinalë.'
        ),
        highlight: tr(
            'home.serviceCards.spareParts.highlight',
            'Çdo pjesë kontrollohet dhe testohet për siguri maksimale para instalimit.'
        ),
        href: '/sherbime/pjese-kembimi',
        icon: '/icon/pjesekembimi.svg',
    },
])
</script>

<template>
    <main class="overflow-hidden bg-baze text-grafit selection:bg-primary selection:text-baze dark:bg-grafit dark:text-baze">
        <section class="relative border-b border-mjegull dark:border-celiku/30">
            <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] opacity-15 lg:block dark:opacity-20"
            >
                <svg class="h-full w-full text-primary" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="300" cy="300" r="230" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="300" cy="300" r="180" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="300" cy="300" r="130" stroke="currentColor" stroke-width="1.5" />
                    <circle cx="300" cy="300" r="80" stroke="currentColor" stroke-width="1.5" />
                    <line x1="300" y1="20" x2="300" y2="580" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6" />
                </svg>
            </div>

            <div class="relative mx-auto max-w-7xl px-6 pt-8 lg:px-8">
                <UBreadcrumb
                    :items="items"
                    :aria-label="$t('common.breadcrumb')"
                    :ui="{
                        link: 'text-celiku hover:text-primary dark:text-mjegull dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        separator: 'text-primary',
                    }"
                />
            </div>
            <div class="mx-auto max-w-7xl px-6 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:px-8 lg:pb-28 lg:pt-20">
                <div class="lg:col-span-8">
                    <p class="text-xs font-semibold tracking-widest text-primary uppercase">
                        {{ tr('home.services.eyebrow', '02 / Zgjidhje End-to-End') }}
                    </p>
                    <h1 class="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-grafit sm:text-6xl lg:leading-[1.05] dark:text-baze">
                        {{ tr('home.services.title', 'Nga koncepti te sistemi.') }}
                        <span class="mt-2 block text-primary">
                            {{ tr('servicesPage.heroAccent', 'Mbështetje që nuk ndalon.') }}
                        </span>
                    </h1>
                    <p class="mt-6 max-w-2xl text-lg/8 text-celiku dark:text-mjegull">
                        {{ tr(
                            'home.services.subtitle',
                            'Gjithçka e nevojshme për funksionimin pa ndërprerje dhe në përputhje të plotë me direktivat e Bashkimit Europian.'
                        ) }}
                    </p>
                    <div class="mt-8 flex flex-wrap gap-3">
                        <NuxtLinkLocale
                            to="/kontakt"
                            class="group inline-flex items-center gap-x-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-baze transition hover:opacity-95"
                        >
                            {{ tr('home.hero.ctaPrimary', 'Kërko një ofertë') }}
                            <ArrowUpRightIcon class="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </NuxtLinkLocale>
                        <NuxtLinkLocale
                            to="/projekte"
                            class="inline-flex items-center gap-x-2 rounded-xl border border-mjegull bg-baze px-6 py-3.5 text-sm font-semibold text-grafit transition hover:border-primary hover:text-primary dark:border-celiku/40 dark:bg-grafit dark:text-baze"
                        >
                            {{ tr('home.hero.ctaSecondary', 'Shiko projektet') }}
                        </NuxtLinkLocale>
                    </div>
                </div>
            </div>
        </section>

        <section class="border-b border-mjegull bg-mjegull/30 dark:border-celiku/30 dark:bg-celiku/5">
            <div class="mx-auto max-w-7xl px-6 lg:px-8">
                <dl class="grid grid-cols-2 divide-x divide-mjegull lg:grid-cols-4 dark:divide-celiku/30">
                    <div class="px-4 py-8 first:pl-0 sm:px-8">
                        <dt class="text-xs font-semibold tracking-wider text-primary uppercase">Përvojë</dt>
                        <dd class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">20+</dd>
                        <p class="mt-2 text-sm text-celiku dark:text-mjegull">Vjet në industrinë e ashensorëve</p>
                    </div>
                    <div class="px-4 py-8 sm:px-8">
                        <dt class="text-xs font-semibold tracking-wider text-primary uppercase">Ekip</dt>
                        <dd class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">12</dd>
                        <p class="mt-2 text-sm text-celiku dark:text-mjegull">Grupe të specializuara instalimi</p>
                    </div>
                    <div class="hidden px-4 py-8 sm:px-8 lg:block">
                        <dt class="text-xs font-semibold tracking-wider text-primary uppercase">Kapacitet</dt>
                        <dd class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">20</dd>
                        <p class="mt-2 text-sm text-celiku dark:text-mjegull">Instalime mesatarisht çdo muaj</p>
                    </div>
                    <div class="hidden px-4 py-8 sm:px-8 lg:block">
                        <dt class="text-xs font-semibold tracking-wider text-primary uppercase">Mirëmbajtje</dt>
                        <dd class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">400+</dd>
                        <p class="mt-2 text-sm text-celiku dark:text-mjegull">Ashensorë nën kujdesin tonë</p>
                    </div>
                </dl>
            </div>
        </section>

        <section class="py-20 sm:py-28">
            <div class="mx-auto max-w-7xl px-6 lg:px-8">
                <div class="flex flex-col justify-between gap-6 border-b border-mjegull pb-10 lg:flex-row lg:items-end dark:border-celiku/30">
                    <div>
                        <p class="text-xs font-semibold tracking-widest text-primary uppercase">
                            {{ tr('servicesPage.cardsEyebrow', '01 / Shërbimet tona') }}
                        </p>
                        <h2 class="mt-2 text-3xl font-bold tracking-tight text-grafit sm:text-4xl dark:text-baze">
                            {{ tr('servicesPage.cardsTitle', 'Zgjidhje profesionale në çdo nivel.') }}
                        </h2>
                    </div>
                    <p class="max-w-xl text-base text-celiku dark:text-mjegull">
                        {{ tr(
                            'servicesPage.cardsSubtitle',
                            'Nga instalimi dhe mirëmbajtja deri te modernizimi dhe pjesët origjinale, jemi partneri juaj i besueshëm për gjithë ciklin e jetës së ashensorit.'
                        ) }}
                    </p>
                </div>

                <div class="mt-12 grid gap-6 md:grid-cols-2">
                    <NuxtLinkLocale
                        v-for="(service, index) in services"
                        :key="service.href"
                        :to="service.href"
                        class="group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-mjegull bg-baze p-6 transition duration-200 hover:border-primary hover:shadow-lg sm:p-8 dark:border-celiku/30 dark:bg-grafit"
                    >
                        <div>
                            <div class="flex items-start justify-between gap-4">
                                <div class="flex size-14 items-center justify-center rounded-xl bg-mjegull group-hover:bg-primary/10 dark:bg-celiku/20">
                                    <img :src="service.icon" alt="" aria-hidden="true" class="size-10 object-contain" />
                                </div>
                                <span class="text-sm font-bold tracking-widest text-primary">0{{ index + 1 }}</span>
                            </div>
                            <h3 class="mt-6 text-2xl font-bold text-grafit transition group-hover:text-primary dark:text-baze">
                                {{ service.name }}
                            </h3>
                            <p class="mt-3 max-w-xl leading-7 text-celiku dark:text-mjegull">
                                {{ service.description }}
                            </p>
                            <p class="mt-6 border-t border-mjegull pt-4 text-sm font-semibold leading-6 text-grafit dark:border-celiku/30 dark:text-baze">
                                {{ service.highlight }}
                            </p>
                        </div>
                        <div class="mt-6 flex items-center justify-between pt-2 text-sm font-semibold text-grafit group-hover:text-primary dark:text-baze">
                            <span>{{ tr('common.seeMore', 'Shiko detajet') }}</span>
                            <ArrowRightIcon class="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </div>
                    </NuxtLinkLocale>
                </div>
            </div>
        </section>

        <section class="border-t border-mjegull bg-mjegull/30 dark:border-celiku/30 dark:bg-celiku/5">
            <div class="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
                <div class="rounded-2xl border border-grafit bg-grafit px-6 py-10 text-baze sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14">
                    <div class="max-w-3xl">
                        <p class="text-xs font-semibold tracking-widest text-primary uppercase">
                            {{ tr('servicesPage.ctaEyebrow', 'Konsulencë falas') }}
                        </p>
                        <h2 class="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                            {{ tr('servicesPage.ctaTitle', 'Na tregoni nevojat tuaja.') }}
                        </h2>
                        <p class="mt-4 leading-7 text-mjegull">
                            {{ tr('servicesPage.ctaText', 'Ekipi ynë do të rekomandojë zgjidhjen më të sigurt dhe më të përshtatshme për ndërtesën ose sistemin tuaj.') }}
                        </p>
                    </div>
                    <NuxtLinkLocale
                        to="/kontakt"
                        class="mt-8 inline-flex flex-none items-center justify-center rounded-lg border-l-4 border-primary bg-baze px-6 py-3 text-sm font-bold text-grafit transition hover:bg-mjegull lg:mt-0"
                    >
                        {{ tr('installationPage.contactCta', 'Na kontaktoni') }}
                    </NuxtLinkLocale>
                </div>
            </div>
        </section>
    </main>
</template>
