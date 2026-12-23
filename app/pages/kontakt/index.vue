<template>
  <main class="bg-baze text-grafit selection:bg-primary selection:text-baze dark:bg-grafit dark:text-baze">
    <!-- ==========================================
         SEKSIONI 1: KOKA E FAQES SË KONTAKTIT
         ========================================== -->
    <section class="relative overflow-hidden border-b border-mjegull pb-16 pt-8 sm:pb-20 dark:border-celiku/30">
      <!-- Vijat gjeometrike të brandit në sfond -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 opacity-15 lg:block dark:opacity-20"
      >
        <svg class="h-full w-full text-primary" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M200 40L360 190V400H40V190L200 40Z" stroke="currentColor" stroke-width="1.5" />
          <path d="M200 90L320 205V400H80V205L200 90Z" stroke="currentColor" stroke-width="1.5" />
          <path d="M200 140L280 220V400H120V220L200 140Z" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </div>

      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <UBreadcrumb
          :items="items"
          :aria-label="$t('common.breadcrumb')"
          :ui="{
            link: 'text-celiku hover:text-primary dark:text-mjegull dark:hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            separator: 'text-primary',
          }"
        />
        <div class="max-w-3xl pt-12 sm:pt-16">
          <p class="inline-flex items-center gap-x-2 text-xs font-semibold tracking-widest uppercase text-primary">
            <span class="size-2 rounded-full bg-primary"></span>
            {{ tr(content.hero.kategori) }}
          </p>
          <h1 class="mt-3 text-4xl font-bold tracking-tight text-grafit sm:text-5xl dark:text-baze">
            {{ tr(content.hero.titull) }}
          </h1>
          <p class="mt-4 text-lg/8 text-celiku dark:text-mjegull">
            {{ tr(content.hero.pershkrim) }}
          </p>
        </div>
      </div>
    </section>

    <!-- ==========================================
         SEKSIONI 2: TË DHËNAT, HARTA & FORMULARI
         ========================================== -->
    <section class="py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          
          <!-- KOLONA E MAJTË (5 kolona): Të dhënat e kontaktit & Foto e Hartës -->
          <div class="space-y-8 lg:col-span-5">
            <!-- Kartat e Kontaktit -->
            <div class="rounded-2xl border border-mjegull bg-mjegull/25 p-6 sm:p-8 dark:border-celiku/30 dark:bg-celiku/5">
              <h2 class="text-xl font-bold text-grafit dark:text-baze">
                {{ tr(content.info.titull) }}
              </h2>
              <p class="mt-2 text-sm/6 text-celiku dark:text-mjegull">
                {{ tr(content.info.nentitull) }}
              </p>

              <dl class="mt-8 space-y-6">
                <div
                  v-for="(item, index) in content.info.detaje"
                  :key="index"
                  class="flex items-start gap-x-4"
                >
                  <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <component :is="item.icon" class="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt class="text-xs font-semibold tracking-wider uppercase text-celiku dark:text-mjegull">
                      {{ tr(item.etiketa) }}
                    </dt>
                    <dd class="mt-1 text-base font-semibold text-grafit dark:text-baze">
                      <a
                        v-if="item.href"
                        :href="item.href"
                        :target="item.external ? '_blank' : undefined"
                        :rel="item.external ? 'noopener noreferrer' : undefined"
                        class="transition hover:text-primary"
                      >
                        {{ tr(item.vlera) }}
                      </a>
                      <span v-else>{{ tr(item.vlera) }}</span>
                    </dd>
                    <p v-if="item.shenim" class="mt-0.5 text-xs text-celiku dark:text-mjegull">
                      {{ tr(item.shenim) }}
                    </p>
                  </div>
                </div>
              </dl>
            </div>

            <!-- Karta me Foton e Hartës (E klikueshme për të hapur Google Maps) -->
            <div class="overflow-hidden rounded-2xl border border-mjegull bg-baze dark:border-celiku/30 dark:bg-grafit">
              <div class="flex items-center justify-between border-b border-mjegull px-6 py-4 dark:border-celiku/30">
                <div>
                  <h3 class="text-sm font-bold text-grafit dark:text-baze">
                    {{ tr(content.harta.titull) }}
                  </h3>
                  <p class="text-xs text-celiku dark:text-mjegull">
                    {{ tr(content.harta.adresa) }}
                  </p>
                </div>
                <span class="inline-flex items-center gap-x-1 text-xs font-semibold text-primary">
                  <MapPinIcon class="size-4" aria-hidden="true" />
                  GPS
                </span>
              </div>

              <!-- Linku që hap hartën kur klikohet fotoja -->
              <a
                :href="content.harta.linkuHarte"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="tr(content.harta.butonTekst)"
                class="group relative block aspect-16/10 w-full overflow-hidden bg-mjegull dark:bg-celiku/20"
              >
                <img
                  :src="content.harta.imazh"
                  :alt="tr(content.harta.alt)"
                  class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                <!-- Shtresa e errët e lehtë për kontrast -->
                <div class="absolute inset-0 bg-grafit/20 transition group-hover:bg-grafit/40"></div>

                <!-- Shënjuesi (Pin) në qendër të fotos së hartës -->
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span class="relative flex size-12 items-center justify-center">
                    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                    <span class="relative flex size-10 items-center justify-center rounded-full bg-primary text-baze shadow-lg">
                      <MapPinIcon class="size-6" aria-hidden="true" />
                    </span>
                  </span>
                </div>

                <!-- Butoni që shfaqet poshtë mbi foto -->
                <div class="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-baze/20 bg-grafit/90 px-4 py-3 text-xs font-semibold text-baze backdrop-blur-md transition group-hover:border-primary group-hover:bg-primary">
                  <span>{{ tr(content.harta.butonTekst) }}</span>
                  <ArrowTopRightOnSquareIcon class="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
              </a>
            </div>
          </div>

          <!-- KOLONA E DJATHTË (7 kolona): Formulari i Kontaktit me Cloudflare Turnstile -->
          <div class="rounded-2xl border border-mjegull bg-baze p-6 shadow-sm sm:p-10 lg:col-span-7 dark:border-celiku/30 dark:bg-grafit">
            <h2 class="text-2xl font-bold tracking-tight text-grafit dark:text-baze">
              {{ tr(content.forma.titull) }}
            </h2>
            <p class="mt-2 text-sm/6 text-celiku dark:text-mjegull">
              {{ tr(content.forma.pershkrim) }}
            </p>

            <form @submit.prevent="submitForm" class="mt-8 space-y-6" novalidate>
              <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <!-- Emri i Plotë / Kompania -->
                <div>
                  <label for="name" class="block text-xs font-semibold tracking-wider uppercase text-grafit dark:text-baze">
                    {{ tr(content.forma.fusha.emri.etiketa) }} <span class="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    v-model.trim="form.name"
                    type="text"
                    required
                    autocomplete="name"
                    :placeholder="tr(content.forma.fusha.emri.placeholder)"
                    :aria-invalid="!!fieldErrors.name"
                    :aria-describedby="fieldErrors.name ? 'name-error' : undefined"
                    @input="touched.name = true"
                    @blur="touched.name = true"
                    class="mt-2 block w-full rounded-xl border border-mjegull bg-mjegull/20 px-4 py-3 text-sm text-grafit placeholder:text-celiku/70 focus:border-primary focus:bg-baze focus:outline-none dark:border-celiku/30 dark:bg-celiku/10 dark:text-baze dark:placeholder:text-mjegull/50 dark:focus:border-primary dark:focus:bg-grafit"
                  />
                  <p v-if="fieldErrors.name" id="name-error" class="mt-2 text-xs font-medium text-primary" aria-live="polite">
                    {{ fieldErrors.name }}
                  </p>
                </div>

                <!-- Numri i Telefonit -->
                <div>
                  <label for="phone" class="block text-xs font-semibold tracking-wider uppercase text-grafit dark:text-baze">
                    {{ tr(content.forma.fusha.telefoni.etiketa) }} <span class="text-primary">*</span>
                  </label>
                  <input
                    id="phone"
                    v-model.trim="form.phone"
                    type="tel"
                    required
                    autocomplete="tel"
                    :placeholder="tr(content.forma.fusha.telefoni.placeholder)"
                    :aria-invalid="!!fieldErrors.phone"
                    :aria-describedby="fieldErrors.phone ? 'phone-error' : undefined"
                    @input="touched.phone = true"
                    @blur="touched.phone = true"
                    class="mt-2 block w-full rounded-xl border border-mjegull bg-mjegull/20 px-4 py-3 text-sm text-grafit placeholder:text-celiku/70 focus:border-primary focus:bg-baze focus:outline-none dark:border-celiku/30 dark:bg-celiku/10 dark:text-baze dark:placeholder:text-mjegull/50 dark:focus:border-primary dark:focus:bg-grafit"
                  />
                  <p v-if="fieldErrors.phone" id="phone-error" class="mt-2 text-xs font-medium text-primary" aria-live="polite">
                    {{ fieldErrors.phone }}
                  </p>
                </div>
              </div>

              <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <!-- Adresa e Email-it -->
                <div>
                  <label for="email" class="block text-xs font-semibold tracking-wider uppercase text-grafit dark:text-baze">
                    {{ tr(content.forma.fusha.email.etiketa) }} <span class="text-primary">*</span>
                  </label>
                  <input
                    id="email"
                    v-model.trim="form.email"
                    type="email"
                    required
                    autocomplete="email"
                    :placeholder="tr(content.forma.fusha.email.placeholder)"
                    :aria-invalid="!!fieldErrors.email"
                    :aria-describedby="fieldErrors.email ? 'email-error' : undefined"
                    @input="touched.email = true"
                    @blur="touched.email = true"
                    class="mt-2 block w-full rounded-xl border border-mjegull bg-mjegull/20 px-4 py-3 text-sm text-grafit placeholder:text-celiku/70 focus:border-primary focus:bg-baze focus:outline-none dark:border-celiku/30 dark:bg-celiku/10 dark:text-baze dark:placeholder:text-mjegull/50 dark:focus:border-primary dark:focus:bg-grafit"
                  />
                  <p v-if="fieldErrors.email" id="email-error" class="mt-2 text-xs font-medium text-primary" aria-live="polite">
                    {{ fieldErrors.email }}
                  </p>
                </div>

                <!-- Përzgjedhja e Shërbimit ose Produktit -->
                <div>
                  <label for="subject" class="block text-xs font-semibold tracking-wider uppercase text-grafit dark:text-baze">
                    {{ tr(content.forma.fusha.sherbimi.etiketa) }} <span class="text-primary">*</span>
                  </label>
                  <select
                    id="subject"
                    v-model="form.subject"
                    required
                    :aria-invalid="!!fieldErrors.subject"
                    :aria-describedby="fieldErrors.subject ? 'subject-error' : undefined"
                    @change="touched.subject = true"
                    @blur="touched.subject = true"
                    class="mt-2 block w-full rounded-xl border border-mjegull bg-mjegull/20 px-4 py-3 text-sm text-grafit focus:border-primary focus:bg-baze focus:outline-none dark:border-celiku/30 dark:bg-celiku/10 dark:text-baze dark:focus:border-primary dark:focus:bg-grafit"
                  >
                    <option value="" disabled>
                      {{ tr(content.forma.fusha.sherbimi.placeholder) }}
                    </option>
                    <option
                      v-for="opt in content.forma.fusha.sherbimi.opsione"
                      :key="opt.value"
                      :value="opt.value"
                    >
                      {{ tr(opt.label) }}
                    </option>
                  </select>
                  <p v-if="fieldErrors.subject" id="subject-error" class="mt-2 text-xs font-medium text-primary" aria-live="polite">
                    {{ fieldErrors.subject }}
                  </p>
                </div>
              </div>

              <!-- Mesazhi ose Specifikat e Projektit -->
              <div>
                <label for="message" class="block text-xs font-semibold tracking-wider uppercase text-grafit dark:text-baze">
                  {{ tr(content.forma.fusha.mesazhi.etiketa) }} <span class="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  rows="5"
                  required
                  :maxlength="CONTACT_MESSAGE_MAX_LENGTH"
                  :placeholder="tr(content.forma.fusha.mesazhi.placeholder)"
                  :aria-invalid="!!fieldErrors.message"
                  :aria-describedby="fieldErrors.message ? 'message-count message-error' : 'message-count'"
                  @input="touched.message = true"
                  @blur="touched.message = true"
                  class="mt-2 block w-full rounded-xl border border-mjegull bg-mjegull/20 px-4 py-3 text-sm text-grafit placeholder:text-celiku/70 focus:border-primary focus:bg-baze focus:outline-none dark:border-celiku/30 dark:bg-celiku/10 dark:text-baze dark:placeholder:text-mjegull/50 dark:focus:border-primary dark:focus:bg-grafit"
                ></textarea>
                <p id="message-count" class="mt-2 text-xs text-celiku dark:text-mjegull">
                  {{ t('contactForm.form.message.remaining', { count: remainingMessageCharacters }) }}
                </p>
                <p v-if="fieldErrors.message" id="message-error" class="mt-2 text-xs font-medium text-primary" aria-live="polite">
                  {{ fieldErrors.message }}
                </p>
              </div>

              <!-- Cloudflare Turnstile CAPTCHA -->
              <div class="pt-2">
                <NuxtTurnstile
                  ref="turnstileComponent"
                  v-model="form.cf_turnstile_response"
                  :site-key="config.public.turnstile.siteKey"
                  :options="{ 'expired-callback': clearTurnstileToken, 'error-callback': clearTurnstileToken }"
                  :reset-interval="turnstileResetInterval"
                  @update:model-value="captchaError = false"
                />
                <p v-if="captchaError" class="mt-2 text-xs font-medium text-primary">
                  {{ tr(content.forma.mesazhe.gabimCaptcha) }}
                </p>
              </div>

              <!-- Mesazhet e Suksesit ose Gabimit -->
              <div
                v-if="submitStatus === 'success'"
                class="flex items-center gap-x-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircleIcon class="size-5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>{{ tr(content.forma.mesazhe.sukses) }}</span>
              </div>

              <div
                v-if="submitStatus === 'error'"
                class="flex items-center gap-x-3 rounded-xl border border-primary/40 bg-primary/10 p-4 text-sm text-primary"
              >
                <ExclamationCircleIcon class="size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{{ errorMessage || tr(content.forma.mesazhe.gabimServeri) }}</span>
              </div>

              <!-- Butoni i Dërgimit -->
              <div class="flex flex-col items-start justify-between gap-4 border-t border-mjegull pt-6 sm:flex-row sm:items-center dark:border-celiku/30">
                <p class="text-xs text-celiku dark:text-mjegull">
                  {{ tr(content.forma.shenimPrivatesie) }}
                </p>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="inline-flex w-full items-center justify-center gap-x-2.5 rounded-xl bg-primary px-8 py-4 text-sm font-semibold text-baze shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  <span>
                    {{ isSubmitting ? tr(content.forma.butonDukeDerguar) : tr(content.forma.butonDergo) }}
                  </span>
                  <PaperAirplaneIcon class="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { CONTACT_MESSAGE_MAX_LENGTH, createContactFormSchema } from '../../../shared/utils/contactValidation'
import {
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  ClockIcon,
  EnvelopeIcon,
  ExclamationCircleIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  PhoneIcon,
} from '@heroicons/vue/20/solid'

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

interface ContactDetailItem {
  etiketa: string
  vlera: string
  shenim?: string
  href?: string
  external?: boolean
  icon: Component
}

interface ContactPageContent {
  hero: {
    kategori: string
    titull: string
    pershkrim: string
  }
  info: {
    titull: string
    nentitull: string
    detaje: ContactDetailItem[]
  }
  harta: {
    titull: string
    adresa: string
    imazh: string
    alt: string
    linkuHarte: string
    butonTekst: string
  }
  forma: {
    titull: string
    pershkrim: string
    fusha: {
      emri: { etiketa: string; placeholder: string }
      telefoni: { etiketa: string; placeholder: string }
      email: { etiketa: string; placeholder: string }
      sherbimi: { etiketa: string; placeholder: string; opsione: { label: string; value: string }[] }
      mesazhi: { etiketa: string; placeholder: string }
    }
    shenimPrivatesie: string
    butonDergo: string
    butonDukeDerguar: string
    mesazhe: {
      sukses: string
      gabimServeri: string
      gabimCaptcha: string
    }
  }
}

// Çdo element i faqes është i lidhur me objektin `content`
const props = withDefaults(
  defineProps<{
    content?: ContactPageContent
    apiEndpoint?: string
  }>(),
  {
    apiEndpoint: '/api/contact',
    content: () => ({
      hero: {
        kategori: 'contactForm.hero.category',
        titull: 'contactForm.hero.title',
        pershkrim: 'contactForm.hero.description',
      },
      info: {
        titull: 'contactForm.info.title',
        nentitull: 'contactForm.info.description',
        detaje: [
          {
            etiketa: 'contactForm.info.office.label',
            vlera: 'contactForm.info.office.address',
            shenim: 'contactForm.info.office.note',
            href: 'https://maps.app.goo.gl/s6hAnoGXNPaSCWqL6',
            external: true,
            icon: MapPinIcon,
          },
          {
            etiketa: 'contactForm.info.phone.label',
            vlera: '+355 69 604 2852',
            shenim: 'contactForm.info.phone.note',
            href: 'tel:+355696042852',
            icon: PhoneIcon,
          },
          {
            etiketa: 'contactForm.info.email.label',
            vlera: 'canajlift@gmail.com',
            shenim: 'contactForm.info.email.note',
            href: 'mailto:canajlift@gmail.com',
            icon: EnvelopeIcon,
          },
          {
            etiketa: 'contactForm.info.hours.label',
            vlera: 'contactForm.info.hours.value',
            shenim: 'contactForm.info.hours.note',
            icon: ClockIcon,
          },
        ],
      },
      harta: {
        titull: 'contactForm.map.title',
        adresa: 'contactForm.map.address',
        // Zëvendësoje me foton statike të hartës në projektin tënd (p.sh. /images/harta-canaj-lift.webp)
        imazh: '/images/harta-canaj-lift.webp',
        alt: 'contactForm.map.alt',
        linkuHarte: 'https://maps.app.goo.gl/s6hAnoGXNPaSCWqL6',
        butonTekst: 'contactForm.map.button',
      },
      forma: {
        titull: 'contactForm.form.title',
        pershkrim: 'contactForm.form.description',
        fusha: {
          emri: {
            etiketa: 'contactForm.form.name.label',
            placeholder: 'contactForm.form.name.placeholder',
          },
          telefoni: {
            etiketa: 'contactForm.form.phone.label',
            placeholder: '+355 69 XX XX XXX',
          },
          email: {
            etiketa: 'contactForm.form.email.label',
            placeholder: 'contactForm.form.email.placeholder',
          },
          sherbimi: {
            etiketa: 'contactForm.form.service.label',
            placeholder: 'contactForm.form.service.placeholder',
            opsione: [
              { label: 'contactForm.form.service.options.passenger', value: 'Ashensor Pasagjerësh (Elektrik / Hidraulik)' },
              { label: 'contactForm.form.service.options.freight', value: 'Ashensor Mallrash / Platformë' },
              { label: 'contactForm.form.service.options.car', value: 'Ashensor Makinash' },
              { label: 'contactForm.form.service.options.home', value: 'Ashensor Vilash (Homelift)' },
              { label: 'contactForm.form.service.options.stairlift', value: 'Platformë Ngjitëse (Stairlift)' },
              { label: 'contactForm.form.service.options.escalators', value: 'Shkallë dhe Tapete Lëvizëse' },
              { label: 'contactForm.form.service.options.industrial', value: 'Ashensor Industrial' },
              { label: 'contactForm.form.service.options.installation', value: 'Shërbim Instalimi' },
              { label: 'contactForm.form.service.options.maintenance', value: 'Kontratë Mirëmbajtjeje 24/7' },
              { label: 'contactForm.form.service.options.modernization', value: 'Modernizim Ashensori Ekzistues' },
              { label: 'contactForm.form.service.options.spareParts', value: 'Pjesë Këmbimi Origjinale' },
            ],
          },
          mesazhi: {
            etiketa: 'contactForm.form.message.label',
            placeholder: 'contactForm.form.message.placeholder',
          },
        },
        shenimPrivatesie: 'contactForm.form.privacy',
        butonDergo: 'contactForm.form.submit',
        butonDukeDerguar: 'contactForm.form.submitting',
        mesazhe: {
          sukses: 'contactForm.form.messages.success',
          gabimServeri: 'contactForm.form.messages.serverError',
          gabimCaptcha: 'contactForm.form.messages.captchaError',
        },
      },
    }),
  }
)

const { t, te } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const tr = (textOrKey: string) => (te(textOrKey) ? t(textOrKey) : textOrKey)

const items = useBreadcrumbItems({
  overrides: computed(() => [
    { label: t('common.home') },
    { label: t('nav.contact') },
  ]),
})

useSeoMeta({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description'),
})

useSchemaOrg([
  defineWebPage({
    '@type': 'ContactPage',
    name: () => tr(props.content.hero.titull),
    description: () => t('seo.contact.description'),
    about: { '@id': 'https://canajlift.al/#localbusiness' },
  }),
])

// Gjendja reaktive e formularit
const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
  cf_turnstile_response: '',
})

const remainingMessageCharacters = computed(() => Math.max(0, CONTACT_MESSAGE_MAX_LENGTH - form.message.length))

const contactFields = ['name', 'phone', 'email', 'subject', 'message'] as const
type ContactField = typeof contactFields[number]
const touched = reactive<Record<ContactField, boolean>>({
  name: false,
  phone: false,
  email: false,
  subject: false,
  message: false,
})

const contactSchema = computed(() => createContactFormSchema({
  nameMin: t('contactForm.form.validation.nameMin'),
  nameMax: t('contactForm.form.validation.nameMax'),
  emailInvalid: t('contactForm.form.validation.emailInvalid'),
  emailMax: t('contactForm.form.validation.emailMax'),
  phoneMin: t('contactForm.form.validation.phoneMin'),
  phoneMax: t('contactForm.form.validation.phoneMax'),
  phoneInvalid: t('contactForm.form.validation.phoneInvalid'),
  subject: t('contactForm.form.validation.subject'),
  messageMin: t('contactForm.form.validation.messageMin'),
  messageMax: t('contactForm.form.validation.messageMax'),
}))

const fieldErrors = computed(() => {
  const errors: Partial<Record<ContactField, string>> = {}
  const result = contactSchema.value.safeParse(form)
  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = contactFields.find(key => key === issue.path[0])
      if (field && touched[field] && !errors[field]) errors[field] = issue.message
    }
  }
  return errors
})

const isSubmitting = ref(false)
const captchaError = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')
const errorMessage = ref('')

// Referenca për komponentën NuxtTurnstile
const turnstileComponent = ref()

// Resetting on a timer does not clear the component's model; rely on token expiry instead.
const turnstileResetInterval = 2_147_483_647

function clearTurnstileToken() {
  form.cf_turnstile_response = ''
}

async function submitForm() {
  if (isSubmitting.value) return

  submitStatus.value = 'idle'
  errorMessage.value = ''

  for (const field of contactFields) touched[field] = true
  if (Object.keys(fieldErrors.value).length) return

  if (!form.cf_turnstile_response) {
    captchaError.value = true
    return
  }

  isSubmitting.value = true

  try {
    await $fetch(props.apiEndpoint, {
      method: 'POST',
      body: { ...form, message: form.message.trim() },
    })

    submitStatus.value = 'success'
    form.name = ''
    form.phone = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    for (const field of contactFields) touched[field] = false
  } catch (err: any) {
    submitStatus.value = 'error'
    errorMessage.value = err?.data?.message || ''
  } finally {
    clearTurnstileToken()
    turnstileComponent.value?.reset()
    isSubmitting.value = false
  }

  if (submitStatus.value === 'success') {
    await navigateTo(localePath('/'))
  }
}
</script>