'use client';

import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import LangToggle, { type Lang } from './LangToggle';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const BRAND = 'Our Wedding Story';

type LegalPageLayoutProps = {
  lang: Lang;
  setLang: (l: Lang) => void;
  title: string;
  updatedLabel: string;
  updatedDate: string;
  sections: { h: string; body: React.ReactNode }[];
  footerLinks: { href: string; label: string }[];
};

export default function LegalPageLayout({
  lang,
  setLang,
  title,
  updatedLabel,
  updatedDate,
  sections,
  footerLinks,
}: LegalPageLayoutProps) {
  return (
    <div className={`${playfair.variable} min-h-screen bg-wedding-page text-charcoal flex flex-col`}>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-gold/20 bg-cream-50/90 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-wine hover:text-gold-dark transition-colors"
          >
            {BRAND}
          </Link>
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </header>

      <main className="flex-1 pt-16">
        <div className="border-b border-gold/15 bg-wedding-rose">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-rose-deep hover:text-gold-dark transition-colors mb-6"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              {lang === 'bs' ? 'Nazad na početnu' : 'Back to home'}
            </Link>

            <h1 className="font-display text-3xl sm:text-4xl text-wine mb-3">{title}</h1>
            <div className="gold-divider-wide mb-4" />
            <p className="text-sm text-charcoal-soft">
              {updatedLabel}:{' '}
              <time className="text-gold-dark font-medium">{updatedDate}</time>
            </p>
          </div>
        </div>

        <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="rounded-2xl bg-white border border-gold/20 shadow-card overflow-hidden">
            <div className="divide-y divide-rose-blush">
              {sections.map((section) => (
                <section key={section.h} className="px-6 sm:px-8 py-7 sm:py-8">
                  <h2 className="font-display text-xl text-wine mb-4 flex items-center gap-3">
                    <span className="h-5 w-1 rounded-full bg-gold shrink-0" />
                    {section.h}
                  </h2>
                  <div className="legal-prose text-charcoal-soft text-[15px] leading-relaxed pl-4">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-charcoal-soft">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-gold-dark transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </article>
      </main>

      <footer className="border-t border-gold/20 bg-rose-blush/60 mt-auto">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-soft">
          <span className="font-display text-sm text-wine">{BRAND}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-gold-dark transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
