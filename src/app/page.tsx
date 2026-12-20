'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Playfair_Display } from 'next/font/google'
import { getWeddingPackageDisplayPrice } from '@/lib/creem'
import LangToggle, { type Lang } from '@/components/LangToggle'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const SUPPORT_EMAIL = 'support@our-wedding-story.com'

const COPY: Record<
  Lang,
  {
    brand: string
    heroTitle: string
    heroSubtitle: string
    heroCta: string
    intro: string
    stepsTitle: string
    steps: { title: string; desc: string }[]
    featuresTitle: string
    features: { title: string; text: string }[]
    practiceTitle: string
    practiceSubtitle: string
    imageTitles: [string, string, string]
    pricingBadge: string
    pricingNote: string
    pricingFeatures: string[]
    cta: string
    privacy: string
    terms: string
  }
> = {
  bs: {
    brand: 'Our Wedding Story',
    heroTitle: 'Sva vaša sjećanja sa vjenčanja na jednom mjestu',
    heroSubtitle:
      'Gosti uploaduju slike putem QR koda — vi ih odmah vidite na Google Drive-u. Bez aplikacija, bez komplikacija.',
    heroCta: 'Počnite odmah',
    intro:
      'Zaboravite na izgubljene uspomene. Naš sistem automatski prikuplja sve slike koje vaši gosti uploaduju i čuva ih sigurno na vašem Google Drive-u.',
    stepsTitle: 'Kako funkcioniše?',
    steps: [
      {
        title: 'Kreirajte stranicu',
        desc: 'Registrujte se i dobijete personaliziranu stranicu sa jedinstvenim QR kodom.',
      },
      {
        title: 'Podijelite sa gostima',
        desc: 'Gosti skeniraju QR kod ili otvaraju link — upload sa telefona traje sekunde.',
      },
      {
        title: 'Uživajte u uspomenama',
        desc: 'Sve fotografije se automatski spremaju na vaš Google Drive, organizovane i sigurne.',
      },
    ],
    featuresTitle: 'Zašto mladenci biraju nas',
    features: [
      { title: 'Jednostavno', text: 'Gosti uploaduju slike sa telefona ili računara — bez registracije.' },
      { title: 'Sigurno', text: 'Sve slike se automatski spremaju na vaš Google Drive.' },
      { title: 'Privatno', text: 'Samo vi imate pristup svim uspomenama.' },
      { title: 'Bez ograničenja', text: 'Neograničen broj slika i gostiju tokom trajanja paketa.' },
    ],
    practiceTitle: 'Kako izgleda u praksi',
    practiceSubtitle: 'Od skeniranja QR koda do vaše galerije — sve u nekoliko koraka.',
    imageTitles: ['Gosti uploaduju slike', 'Sve slike na jednom mjestu', 'Mladenci pregledaju uspomene'],
    pricingBadge: 'Jednokratno plaćanje',
    pricingNote: 'Platite jednom — bez pretplate i automatskih naplata.',
    pricingFeatures: [
      'Personalizirana stranica za goste',
      'QR kod za dijeljenje',
      'Neograničen upload slika',
      'Backup na Google Drive',
      'Pristup tokom trajanja paketa',
    ],
    cta: 'Počnite odmah',
    privacy: 'Politika privatnosti',
    terms: 'Uslovi korištenja',
  },
  en: {
    brand: 'Our Wedding Story',
    heroTitle: 'All your wedding memories in one place',
    heroSubtitle:
      'Guests upload photos via QR code — you see them instantly on Google Drive. No apps, no hassle.',
    heroCta: 'Get started',
    intro:
      'Never lose a memory again. Our system automatically collects every photo your guests upload and keeps them safe on your Google Drive.',
    stepsTitle: 'How does it work?',
    steps: [
      {
        title: 'Create your page',
        desc: 'Sign up and get a personalised guest page with a unique QR code.',
      },
      {
        title: 'Share with guests',
        desc: 'Guests scan the QR code or open the link — uploading from their phone takes seconds.',
      },
      {
        title: 'Enjoy the memories',
        desc: 'Every photo is automatically saved to your Google Drive, organised and secure.',
      },
    ],
    featuresTitle: 'Why couples choose us',
    features: [
      { title: 'Simple', text: 'Guests upload from their phone or computer — no sign-up required.' },
      { title: 'Secure', text: 'All photos are automatically saved to your Google Drive.' },
      { title: 'Private', text: 'Only you have access to all the memories.' },
      { title: 'Unlimited', text: 'Unlimited photos and guests for the duration of your package.' },
    ],
    practiceTitle: 'What it looks like in practice',
    practiceSubtitle: 'From scanning the QR code to your gallery — just a few steps.',
    imageTitles: ['Guests upload photos', 'All photos in one place', 'Couple browses the memories'],
    pricingBadge: 'One-time payment',
    pricingNote: 'Pay once — no subscription or automatic renewals.',
    pricingFeatures: [
      'Personalised guest upload page',
      'QR code for sharing',
      'Unlimited photo uploads',
      'Google Drive backup',
      'Access for the full package period',
    ],
    cta: 'Get started',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },
}

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1465495976277-0387dcdd766c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
]

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2070&q=80'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

function StepIcon({ step }: { step: number }) {
  const icons = [
    <svg key="1" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>,
    <svg key="2" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
    </svg>,
    <svg key="3" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
    </svg>,
  ]
  return icons[step] ?? icons[0]
}

function FeatureIcon({ index }: { index: number }) {
  const cls = 'w-5 h-5 text-gold-light'
  const icons = [
    <svg key="0" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>,
    <svg key="1" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>,
    <svg key="2" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>,
    <svg key="3" className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>,
  ]
  return icons[index] ?? icons[0]
}

export default function Home() {
  const [lang, setLang] = useState<Lang>('bs')
  const t = COPY[lang]
  const displayPrice = getWeddingPackageDisplayPrice() ?? '29 EUR'

  return (
    <div className={`${playfair.variable} min-h-screen bg-wedding-page text-charcoal`}>
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-gold/20 bg-cream-50/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <span className="font-display text-lg sm:text-xl tracking-tight text-wine">
            {t.brand}
          </span>
          <div className="flex items-center gap-3 sm:gap-4">
            <LangToggle lang={lang} setLang={setLang} />
            <Link href="/user" className="hidden sm:inline-flex btn-wedding px-5 py-2">
              {t.heroCta}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-16 min-h-[90vh] lg:min-h-screen flex flex-col lg:flex-row">
        <div className="relative lg:w-[52%] min-h-[42vh] sm:min-h-[50vh] lg:min-h-full">
          <Image src={HERO_IMAGE} alt="" fill priority className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-wine-deep/80 via-wine/40 to-gold/10" />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-wedding-gold" />
        </div>

        <div className="flex-1 flex flex-col justify-center bg-wedding-hero px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label mb-4">
              Google Drive · QR upload · No subscription
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] text-balance text-wine mb-5">
              {t.heroTitle}
            </h1>
            <p className="text-lg text-charcoal-soft leading-relaxed max-w-lg mb-8">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/user" className="btn-wedding">
                {t.heroCta}
              </Link>
              <a href="#pricing" className="btn-wedding-outline">
                {displayPrice}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="border-y border-gold/15 bg-white/60">
        <div className="max-w-3xl mx-auto px-6 py-14 text-center">
          <div className="gold-divider-wide mb-8" />
          <motion.p {...fadeUp} className="text-xl sm:text-2xl font-display leading-relaxed text-wine/90">
            {t.intro}
          </motion.p>
          <div className="gold-divider-wide mt-8" />
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        <motion.div {...fadeUp} className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-wine mb-3">{t.stepsTitle}</h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {t.steps.map((step, i) => (
            <motion.div
              key={step.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className="relative rounded-2xl bg-white p-8 shadow-soft border border-gold/20 border-t-4 border-t-gold"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-blush text-rose-deep">
                  <StepIcon step={i} />
                </div>
                <span className="font-display text-2xl text-gold">0{i + 1}</span>
              </div>
              <h3 className="font-display text-xl text-wine mb-2">{step.title}</h3>
              <p className="text-charcoal-soft leading-relaxed text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-wedding-wine text-white py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,#E8D5B0_0%,transparent_50%)]" />
        <div className="max-w-6xl mx-auto px-6 sm:px-8 relative">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl mb-3">{t.featuresTitle}</h2>
            <div className="gold-divider" />
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
            {t.features.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className="rounded-2xl border border-gold/25 bg-white/10 p-6 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/25 ring-1 ring-gold/40">
                    <FeatureIcon index={i} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg mb-1.5 text-gold-light">{f.title}</h3>
                    <p className="text-white/75 text-sm leading-relaxed">{f.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream-100 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl text-wine mb-3">{t.practiceTitle}</h2>
            <div className="gold-divider mb-4" />
            <p className="text-charcoal-soft max-w-xl mx-auto">{t.practiceSubtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
          {GALLERY_IMAGES.map((src, index) => (
            <motion.div
              key={src}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.1 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card ring-2 ring-gold/20"
            >
              <Image
                src={src}
                alt={t.imageTitles[index]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/85 via-wine/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs uppercase tracking-widest text-gold-light mb-1 block">
                  0{index + 1}
                </span>
                <h3 className="font-display text-lg text-white">{t.imageTitles[index]}</h3>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pb-20 sm:pb-28 pt-4">
        <div className="max-w-lg mx-auto px-6">
          <motion.div
            {...fadeUp}
            className="rounded-3xl bg-white border-2 border-gold/30 shadow-card overflow-hidden"
          >
            <div className="bg-wedding-pricing px-8 pt-10 pb-8 text-center border-b border-gold/15">
              <p className="section-label mb-3">{t.pricingBadge}</p>
              <p className="font-display text-5xl sm:text-6xl text-wine mb-2">{displayPrice}</p>
              <div className="gold-divider-wide my-4" />
              <p className="text-charcoal-soft text-sm">{t.pricingNote}</p>
            </div>

            <div className="px-8 py-8 bg-white">
              <ul className="space-y-3 mb-8">
                {t.pricingFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-charcoal-soft">
                    <svg
                      className="w-5 h-5 shrink-0 text-gold mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Link href="/user" className="btn-wedding w-full py-4">
                {t.cta}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/20 bg-rose-blush/50">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-soft">
          <span className="font-display text-sm text-wine">{t.brand}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-gold-dark transition-colors">
              {t.privacy}
            </Link>
            <Link href="/terms" className="hover:text-gold-dark transition-colors">
              {t.terms}
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-gold-dark transition-colors">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
