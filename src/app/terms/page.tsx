'use client';

import { useState } from 'react';
import LegalPageLayout from '@/components/LegalPageLayout';
import type { Lang } from '@/components/LangToggle';

const EMAIL = 'support@our-wedding-story.com';
const WEBSITE = 'https://our-wedding-story.com';
const LAST_UPDATED = { bs: '4. juni 2026.', en: '4 June 2026' };

const CONTENT: Record<Lang, { title: string; updated: string; sections: { h: string; body: React.ReactNode }[] }> = {
  bs: {
    title: 'Uslovi korištenja',
    updated: 'Posljednje ažuriranje',
    sections: [
      {
        h: '1. Saglasnost',
        body: (
          <p>
            Pristupanjem ili korištenjem usluge Our Wedding Story na{' '}
            <a href={WEBSITE}>{WEBSITE}</a>, slažete se sa
            ovim Uslovima korištenja. Ako se ne slažete, molimo vas da ne koristite uslugu.
          </p>
        ),
      },
      {
        h: '2. Usluga',
        body: (
          <>
            <p>Our Wedding Story pruža digitalnu platformu koja omogućava mladencima (vlasnicima računa) da:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Kreiraju personaliziranu stranicu vjenčanja sa jedinstvenim QR kodom</li>
              <li>Omoguće svojim gostima upload slika na tu stranicu</li>
              <li>Prikupe i pregledaju sve slike u privatnoj galeriji</li>
              <li>Sinhronizuju slike na odabrani cloud (npr. Google Drive)</li>
            </ul>
          </>
        ),
      },
      {
        h: '3. Računi',
        body: (
          <p>
            Za korištenje usluge morate kreirati račun. Odgovorni ste za sigurnost svojih podataka za
            prijavu. Pri registraciji morate dati tačne informacije.
          </p>
        ),
      },
      {
        h: '4. Plaćanje',
        body: (
          <>
            <p>
              Usluga je dostupna uz <strong>jednokratno plaćanje od 29 EUR</strong>. Nema ponavljajućih
              naplata ni pretplata. Plaćanje obrađuje Creem, naš Merchant of Record, koji u naše ime
              obrađuje sve primjenjive poreze.
            </p>
            <p className="mt-2">
              Pristup se odobrava odmah nakon potvrde plaćanja. Jednokratna kupovina omogućava trajan
              pristup svim funkcijama opisanim u usluzi.
            </p>
          </>
        ),
      },
      {
        h: '5. Povrat novca',
        body: (
          <p>
            Zbog digitalne prirode proizvoda, povrat novca se uglavnom ne nudi nakon što je usluga
            pristupljena i konfigurisana. Ako naiđete na tehnički problem koji vas sprječava u korištenju
            usluge, kontaktirajte nas na{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> u roku od
            14 dana od kupovine i razmotrit ćemo vaš slučaj.
          </p>
        ),
      },
      {
        h: '6. Vaš sadržaj',
        body: (
          <>
            <p>
              Zadržavate vlasništvo nad svim slikama i sadržajem uploadovanim putem usluge. Uploadom
              sadržaja dajete nam ograničenu licencu za pohranu i prikaz tog sadržaja isključivo u svrhu
              pružanja usluge vama.
            </p>
            <p className="mt-2">
              Odgovorni ste za to da sadržaj koji uploadate vi i vaši gosti ne krši prava trećih strana i
              da je u skladu sa primjenjivim zakonima.
            </p>
          </>
        ),
      },
      {
        h: '7. Prihvatljivo korištenje',
        body: (
          <>
            <p>Slažete se da nećete:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Uploadovati ilegalan, štetan ili uvredljiv sadržaj</li>
              <li>Pokušavati neovlašteno pristupiti podacima drugih korisnika</li>
              <li>Koristiti uslugu u bilo koju svrhu osim ličnog prikupljanja slika sa vjenčanja</li>
              <li>Pokušavati obrnuti inženjering, prikupljanje (scraping) ili zloupotrebu platforme</li>
            </ul>
          </>
        ),
      },
      {
        h: '8. Dostupnost',
        body: (
          <p>
            Nastojimo da usluga bude dostupna u svako vrijeme, ali ne garantujemo neprekidan pristup.
            Možemo vršiti održavanje ili ažuriranja koja privremeno utiču na dostupnost. Ne snosimo
            odgovornost za gubitke uzrokovane prekidom rada.
          </p>
        ),
      },
      {
        h: '9. Ograničenje odgovornosti',
        body: (
          <p>
            U najvećoj mjeri dopuštenoj zakonom, Our Wedding Story ne snosi odgovornost za bilo kakvu
            indirektnu, slučajnu ili posljedičnu štetu nastalu korištenjem usluge, uključujući gubitak
            podataka ili slika. Naša ukupna odgovornost neće premašiti iznos koji ste platili za uslugu.
          </p>
        ),
      },
      {
        h: '10. Raskid',
        body: (
          <p>
            Zadržavamo pravo da suspendujemo ili ukinemo račune koji krše ove uslove. Račun možete
            zatvoriti u bilo kojem trenutku kontaktiranjem nas.
          </p>
        ),
      },
      {
        h: '11. Izmjene ovih uslova',
        body: (
          <p>
            Ove uslove možemo povremeno ažurirati. Nastavak korištenja usluge nakon objave izmjena
            predstavlja vaše prihvatanje ažuriranih uslova.
          </p>
        ),
      },
      {
        h: '12. Mjerodavno pravo',
        body: (
          <p>
            Ovi uslovi su uređeni zakonima Bosne i Hercegovine. Svi sporovi rješavat će se pred sudovima
            u Bosni i Hercegovini.
          </p>
        ),
      },
      {
        h: '13. Kontakt',
        body: (
          <p>
            Za sva pitanja o ovim uslovima, kontaktirajte nas na{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ),
      },
    ],
  },
  en: {
    title: 'Terms of Service',
    updated: 'Last updated',
    sections: [
      {
        h: '1. Agreement',
        body: (
          <p>
            By accessing or using Our Wedding Story at{' '}
            <a href={WEBSITE}>{WEBSITE}</a>, you agree to
            these Terms of Service. If you do not agree, please do not use the service.
          </p>
        ),
      },
      {
        h: '2. The service',
        body: (
          <>
            <p>Our Wedding Story provides a digital platform that allows couples (account holders) to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Create a personalised wedding page with a unique QR code</li>
              <li>Allow their guests to upload photos to that page</li>
              <li>Collect and view all photos in a private gallery</li>
              <li>Sync photos to their chosen cloud storage (e.g. Google Drive)</li>
            </ul>
          </>
        ),
      },
      {
        h: '3. Accounts',
        body: (
          <p>
            You must create an account to use the service. You are responsible for keeping your login
            credentials secure. You must provide accurate information when registering.
          </p>
        ),
      },
      {
        h: '4. Payment',
        body: (
          <>
            <p>
              The service is available for a <strong>one-time payment of 29 EUR</strong>. There are no
              recurring charges or subscriptions. Payment is processed by Creem, our Merchant of Record,
              who handles all applicable taxes on our behalf.
            </p>
            <p className="mt-2">
              Access is granted immediately after payment is confirmed. The one-time purchase grants
              permanent access to all features described in the service.
            </p>
          </>
        ),
      },
      {
        h: '5. Refunds',
        body: (
          <p>
            Due to the digital nature of the product, refunds are generally not offered once the service
            has been accessed and configured. If you experience a technical issue that prevents you from
            using the service, please contact us at{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> within
            14 days of purchase and we will review your case.
          </p>
        ),
      },
      {
        h: '6. Your content',
        body: (
          <>
            <p>
              You retain ownership of all photos and content uploaded through the service. By uploading
              content, you grant us a limited licence to store and display it solely for the purpose of
              providing the service to you.
            </p>
            <p className="mt-2">
              You are responsible for ensuring that content uploaded by you and your guests does not
              infringe any third-party rights and complies with applicable laws.
            </p>
          </>
        ),
      },
      {
        h: '7. Acceptable use',
        body: (
          <>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Upload illegal, harmful, or offensive content</li>
              <li>Attempt to gain unauthorised access to other users&apos; data</li>
              <li>Use the service for any purpose other than personal wedding photo collection</li>
              <li>Attempt to reverse engineer, scrape, or abuse the platform</li>
            </ul>
          </>
        ),
      },
      {
        h: '8. Availability',
        body: (
          <p>
            We aim to keep the service available at all times but do not guarantee uninterrupted access.
            We may perform maintenance or updates that temporarily affect availability. We are not liable
            for any losses caused by downtime.
          </p>
        ),
      },
      {
        h: '9. Limitation of liability',
        body: (
          <p>
            To the maximum extent permitted by law, Our Wedding Story is not liable for any indirect,
            incidental, or consequential damages arising from your use of the service, including loss of
            data or photos. Our total liability shall not exceed the amount you paid for the service.
          </p>
        ),
      },
      {
        h: '10. Termination',
        body: (
          <p>
            We reserve the right to suspend or terminate accounts that violate these terms. You may close
            your account at any time by contacting us.
          </p>
        ),
      },
      {
        h: '11. Changes to these terms',
        body: (
          <p>
            We may update these terms from time to time. Continued use of the service after changes are
            posted constitutes your acceptance of the updated terms.
          </p>
        ),
      },
      {
        h: '12. Governing law',
        body: (
          <p>
            These terms are governed by the laws of Bosnia and Herzegovina. Any disputes shall be resolved
            in the courts of Bosnia and Herzegovina.
          </p>
        ),
      },
      {
        h: '13. Contact',
        body: (
          <p>
            For any questions about these terms, contact us at{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        ),
      },
    ],
  },
};

export default function TermsPage() {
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
        { href: '/privacy-policy', label: lang === 'bs' ? 'Politika privatnosti' : 'Privacy Policy' },
        { href: '/', label: lang === 'bs' ? 'Početna' : 'Home' },
      ]}
    />
  );
}
