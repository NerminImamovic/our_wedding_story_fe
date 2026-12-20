'use client';

import { useState } from 'react';
import LegalPageLayout from '@/components/LegalPageLayout';
import type { Lang } from '@/components/LangToggle';

const EMAIL = 'support@our-wedding-story.com';
const WEBSITE = 'https://our-wedding-story.com';
const LAST_UPDATED = { bs: '4. juni 2026.', en: '4 June 2026' };

const CONTENT: Record<Lang, { title: string; updated: string; sections: { h: string; body: React.ReactNode }[] }> = {
  bs: {
    title: 'Politika privatnosti',
    updated: 'Posljednje ažuriranje',
    sections: [
      {
        h: '1. Ko smo mi',
        body: (
          <>
            <p>
              Our Wedding Story (&quot;mi&quot;, &quot;nas&quot;, &quot;naš&quot;) upravlja web stranicom{' '}
              <a href={WEBSITE}>{WEBSITE}</a>. Pružamo digitalnu
              uslugu koja omogućava mladencima da prikupe i pohrane slike sa vjenčanja od svojih gostiju.
            </p>
            <p className="mt-2">
              Kontakt: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </>
        ),
      },
      {
        h: '2. Koje podatke prikupljamo',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Podaci o računu:</strong> ime, email adresa, prikupljeni putem Clerk autentikacije pri registraciji.</li>
            <li><strong>Podaci o vjenčanju:</strong> imena mladenaca, datum vjenčanja, slug, naslovna slika i poruka dobrodošlice koje unesete.</li>
            <li><strong>Slike:</strong> slike koje uploadate vi i vaši gosti, pohranjene na Amazon S3 i sinhronizovane na vaš odabrani cloud.</li>
            <li><strong>Podaci o plaćanju:</strong> podatke o plaćanju obrađuje Creem (naš Merchant of Record). Mi ne pohranjujemo podatke o vašoj kartici.</li>
            <li><strong>Podaci o korištenju:</strong> osnovni serverski logovi (IP adresa, preglednik, vremenske oznake) radi sigurnosti i otklanjanja grešaka.</li>
          </ul>
        ),
      },
      {
        h: '3. Kako koristimo vaše podatke',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Za pružanje i rad usluge (prikupljanje slika, QR kod, galerija).</li>
            <li>Za obradu vašeg jednokratnog plaćanja putem Creem-a.</li>
            <li>Za sinhronizaciju vaših slika na odabrani cloud (npr. Google Drive).</li>
            <li>Za slanje transakcijskih emailova (potvrda kupovine, odgovori podrške).</li>
            <li>Za poboljšanje usluge i ispravljanje grešaka.</li>
          </ul>
        ),
      },
      {
        h: '4. Pravni osnov (GDPR)',
        body: (
          <>
            <p>Tamo gdje se primjenjuje GDPR, obrađujemo vaše podatke na osnovu:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Izvršenja ugovora</strong> — radi pružanja usluge koju ste kupili.</li>
              <li><strong>Legitimnih interesa</strong> — radi sigurnosti, sprječavanja prevara i poboljšanja usluge.</li>
              <li><strong>Zakonske obaveze</strong> — gdje to zakon zahtijeva.</li>
            </ul>
          </>
        ),
      },
      {
        h: '5. Dijeljenje podataka',
        body: (
          <>
            <p>Ne prodajemo vaše podatke. Dijelimo podatke samo sa:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Clerk</strong> — pružalac autentikacije (clerk.com)</li>
              <li><strong>Amazon Web Services</strong> — pohrana (S3) i obrada (Lambda)</li>
              <li><strong>Creem</strong> — obrada plaćanja i poreska usklađenost (creem.io)</li>
              <li><strong>Google</strong> — samo ako povežete Google Drive; slike se sinhronizuju na vaš račun</li>
              <li><strong>Sentry</strong> — praćenje grešaka</li>
            </ul>
          </>
        ),
      },
      {
        h: '6. Čuvanje podataka',
        body: (
          <p>
            Vaše podatke o računu i vjenčanju čuvamo dok je vaš račun aktivan. Slike se pohranjuju dok je
            vaša usluga aktivna. Brisanje možete zatražiti u bilo kojem trenutku kontaktiranjem nas.
          </p>
        ),
      },
      {
        h: '7. Vaša prava',
        body: (
          <>
            <p>Imate pravo na:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Pristup ličnim podacima koje čuvamo o vama</li>
              <li>Ispravak netačnih podataka</li>
              <li>Zahtjev za brisanje vaših podataka</li>
              <li>Prigovor ili ograničenje obrade</li>
              <li>Prenosivost podataka</li>
            </ul>
            <p className="mt-2">
              Za ostvarivanje ovih prava, pišite nam na{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </>
        ),
      },
      {
        h: '8. Kolačići (cookies)',
        body: (
          <p>
            Koristimo esencijalne kolačiće za autentikaciju (Clerk sesija). Ne koristimo reklamne ni
            kolačiće za praćenje.
          </p>
        ),
      },
      {
        h: '9. Sigurnost',
        body: (
          <p>
            Svi podaci se prenose putem HTTPS-a. Slike se pohranjuju u privatne S3 buckete. Pristup je
            kontrolisan putem potpisanih URL-ova i autentikacijskih tokena.
          </p>
        ),
      },
      {
        h: '10. Izmjene ove politike',
        body: (
          <p>
            Ovu politiku možemo povremeno ažurirati. O značajnim izmjenama obavijestit ćemo vas emailom
            ili objavom na web stranici.
          </p>
        ),
      },
      {
        h: '11. Kontakt',
        body: (
          <p>
            Za sva pitanja vezana za privatnost, kontaktirajte nas na{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ),
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated',
    sections: [
      {
        h: '1. Who we are',
        body: (
          <>
            <p>
              Our Wedding Story (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the website{' '}
              <a href={WEBSITE}>{WEBSITE}</a>. We provide a
              digital service that allows couples to collect and store wedding photos from their guests.
            </p>
            <p className="mt-2">
              Contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </>
        ),
      },
      {
        h: '2. What data we collect',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Account data:</strong> name, email address, collected via Clerk authentication when you register.</li>
            <li><strong>Wedding details:</strong> bride/groom names, wedding date, slug, cover image, and welcome message that you provide.</li>
            <li><strong>Photos:</strong> images uploaded by you and your guests, stored in Amazon S3 and synced to your chosen cloud storage.</li>
            <li><strong>Payment data:</strong> billing and payment information is processed by Creem (our Merchant of Record). We do not store your card details.</li>
            <li><strong>Usage data:</strong> basic server logs (IP address, browser, timestamps) for security and debugging.</li>
          </ul>
        ),
      },
      {
        h: '3. How we use your data',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li>To provide and operate the service (photo collection, QR code, gallery).</li>
            <li>To process your one-time payment via Creem.</li>
            <li>To sync your photos to your chosen cloud storage (e.g. Google Drive).</li>
            <li>To send transactional emails (purchase confirmation, support replies).</li>
            <li>To improve the service and fix bugs.</li>
          </ul>
        ),
      },
      {
        h: '4. Legal basis (GDPR)',
        body: (
          <>
            <p>Where GDPR applies, we process your data on the basis of:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Contract performance</strong> — to deliver the service you purchased.</li>
              <li><strong>Legitimate interests</strong> — for security, fraud prevention, and service improvement.</li>
              <li><strong>Legal obligation</strong> — where required by law.</li>
            </ul>
          </>
        ),
      },
      {
        h: '5. Data sharing',
        body: (
          <>
            <p>We do not sell your data. We share data only with:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Clerk</strong> — authentication provider (clerk.com)</li>
              <li><strong>Amazon Web Services</strong> — storage (S3) and compute (Lambda)</li>
              <li><strong>Creem</strong> — payment processing and tax compliance (creem.io)</li>
              <li><strong>Google</strong> — only if you connect Google Drive; photos are synced to your own account</li>
              <li><strong>Sentry</strong> — error monitoring</li>
            </ul>
          </>
        ),
      },
      {
        h: '6. Data retention',
        body: (
          <p>
            We retain your account and wedding data for as long as your account is active. Photos are
            stored as long as your service is active. You can request deletion at any time by contacting us.
          </p>
        ),
      },
      {
        h: '7. Your rights',
        body: (
          <>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing</li>
              <li>Data portability</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, email us at{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </>
        ),
      },
      {
        h: '8. Cookies',
        body: (
          <p>
            We use essential cookies for authentication (Clerk session). We do not use advertising or
            tracking cookies.
          </p>
        ),
      },
      {
        h: '9. Security',
        body: (
          <p>
            All data is transmitted over HTTPS. Photos are stored in private S3 buckets. Access is
            controlled via signed URLs and authentication tokens.
          </p>
        ),
      },
      {
        h: '10. Changes to this policy',
        body: (
          <p>
            We may update this policy from time to time. We will notify you of significant changes by
            email or by posting a notice on the website.
          </p>
        ),
      },
      {
        h: '11. Contact',
        body: (
          <p>
            For any privacy-related questions, contact us at{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ),
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  const [lang, setLang] = useState<Lang>('bs');
  const content = CONTENT[lang];

  return (
    <LegalPageLayout
      lang={lang}
      setLang={setLang}
      title={content.title}
      updatedLabel={content.updated}
      updatedDate={LAST_UPDATED[lang]}
      sections={content.sections}
      footerLinks={[
        { href: '/terms', label: lang === 'bs' ? 'Uslovi korištenja' : 'Terms of Service' },
        { href: '/', label: lang === 'bs' ? 'Početna' : 'Home' },
      ]}
    />
  );
}
