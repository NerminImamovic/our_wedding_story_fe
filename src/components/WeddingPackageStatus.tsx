'use client';

import React from 'react';
import { type EntitlementInfo } from '@/lib/creem';
import { type Lang } from './LangToggle';
import { useLang } from '@/contexts/LangContext';

type WeddingPackageStatusProps = {
  entitlement: EntitlementInfo;
};

const COPY: Record<Lang, { badge: string; tagline: string; note: string }> = {
  bs: {
    badge: 'Paket je aktivan',
    tagline: 'Trajni pristup — vaša stranica i galerija su uvijek dostupni.',
    note: 'Jednokratna kupovina · bez pretplate',
  },
  en: {
    badge: 'Package is active',
    tagline: 'Permanent access — your page and gallery are always available.',
    note: 'One-time purchase · no subscription',
  },
};

export default function WeddingPackageStatus({ entitlement: _entitlement }: WeddingPackageStatusProps) {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <div className="max-w-2xl mx-auto mb-8">
      <div className="rounded-2xl border border-gold/30 bg-gold-pale/60 px-6 py-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-block w-2 h-2 rounded-full bg-gold flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-display text-wine font-semibold tracking-wide">{copy.badge}</p>
            <p className="text-charcoal-soft text-sm mt-0.5 leading-relaxed">{copy.tagline}</p>
            <p className="text-charcoal-soft/60 text-xs mt-1.5">{copy.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
