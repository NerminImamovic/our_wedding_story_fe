'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAuth, useUser } from '@clerk/nextjs';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { createCheckout, getMyWeddingDetails } from '@/api/apiClient';
import {
  getWeddingPackageAccessDaysLabel,
  getWeddingPackageDisplayPrice,
  type EntitlementInfo,
} from '@/lib/creem';
import WeddingPackageStatus from './WeddingPackageStatus';

type PaymentGateProps = {
  children: React.ReactNode;
};

/** Poll at most this many times (~60 seconds) before asking the user to retry manually. */
const MAX_POLL = 15;
const POLL_INTERVAL_MS = 4_000;

export default function PaymentGate({ children }: PaymentGateProps) {
  const { getToken, userId } = useAuth();
  const { user, isLoaded, isSignedIn } = useUser();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const router = useRouter();

  const email =
    user?.primaryEmailAddress?.emailAddress ?? user?.emailAddresses?.[0]?.emailAddress ?? '';

  const checkoutSuccess = searchParams.get('checkout') === 'success';
  const displayPrice = getWeddingPackageDisplayPrice();
  const accessDaysLabel = getWeddingPackageAccessDaysLabel();

  const [pollCount, setPollCount] = useState(0);
  const pollExhausted = pollCount >= MAX_POLL;

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['myWeddingDetails', email],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error('Not authenticated');
      return getMyWeddingDetails({ email }, token);
    },
    enabled: isLoaded && isSignedIn && !!email,
  });

  const entitlement = (data?.entitlement ?? null) as EntitlementInfo | null;
  const isPaid = entitlement?.active === true;

  // On first arrival at ?checkout=success, immediately invalidate so we get a
  // fresh entitlement read without waiting for the first 4-second tick.
  useEffect(() => {
    if (checkoutSuccess) {
      queryClient.invalidateQueries({ queryKey: ['myWeddingDetails'] });
      queryClient.invalidateQueries({ queryKey: ['weddingDetails'] });
    }
  }, [checkoutSuccess, queryClient]);

  // Poll every POLL_INTERVAL_MS while waiting for the webhook to write the
  // entitlement.  Stops automatically when isPaid or after MAX_POLL attempts.
  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    if (!checkoutSuccess || isPaid || pollExhausted) return;

    pollTimerRef.current = setTimeout(() => {
      refetch();
      setPollCount((c) => c + 1);
    }, POLL_INTERVAL_MS);

    return () => {
      if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    };
  }, [checkoutSuccess, isPaid, pollExhausted, pollCount, refetch]);

  // Once the entitlement is confirmed, strip ?checkout=success from the URL so
  // a later refresh doesn't re-trigger the polling logic.
  useEffect(() => {
    if (isPaid && checkoutSuccess) {
      router.replace('/user');
    }
  }, [isPaid, checkoutSuccess, router]);

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const canCheckout = Boolean(userId && email);

  const handleCheckout = async () => {
    if (!userId || !email) return;
    setCheckoutLoading(true);
    setCheckoutError(null);

    try {
      const token = await getToken();
      if (!token) throw new Error('Not authenticated');

      const result = await createCheckout(token);

      if (result?.checkoutUrl) {
        window.location.href = result.checkoutUrl;
        return;
      }

      setCheckoutError('Nije moguće kreirati checkout. Pokušajte ponovo.');
    } catch (err) {
      setCheckoutError((err as Error).message ?? 'Greška pri kreiranju checkoutu.');
    }

    setCheckoutLoading(false);
  };

  const handleManualCheck = () => {
    setPollCount(0); // reset so polling resumes
    refetch();
  };

  // ── Loading skeleton ───────────────────────────────────────────────────────
  if (!isLoaded || isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-gray-500">Učitavanje...</p>
      </div>
    );
  }

  // ── Paid — unlock the dashboard ───────────────────────────────────────────
  if (isPaid && entitlement) {
    return (
      <>
        <WeddingPackageStatus entitlement={entitlement} />
        {children}
      </>
    );
  }

  // ── Processing view: returned from Creem but webhook not yet confirmed ────
  if (checkoutSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl p-10 border-2 border-gold/25 text-center bg-wedding-pricing">
          <div className="gold-divider-wide mb-6" />

          {!pollExhausted ? (
            <>
              <div className="flex justify-center mb-5">
                <div className="w-10 h-10 rounded-full border-4 border-gold/30 border-t-gold animate-spin" />
              </div>
              <h2 className="font-display text-2xl text-wine mb-3 tracking-wide">
                Potvrđujemo vašu uplatu
              </h2>
              <p className="text-charcoal-soft text-sm mb-6 leading-relaxed">
                Čekamo potvrdu od Creem-a. Ovo obično traje ispod jedne minute.
              </p>
              <p className="text-xs text-charcoal-soft/60">
                Provjera {Math.min(pollCount + 1, MAX_POLL)} / {MAX_POLL}
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl text-wine mb-3 tracking-wide">
                Traje malo duže nego obično
              </h2>
              <p className="text-charcoal-soft text-sm mb-6 leading-relaxed">
                Uplata je vjerovatno uspjela, ali potvrda kasni. Kliknite dugme ispod da
                provjerite ručno ili nas kontaktirajte ako problem potraje.
              </p>
              <button
                type="button"
                onClick={handleManualCheck}
                className="btn-wedding"
              >
                Provjeri ponovo
              </button>
            </>
          )}

          <div className="gold-divider-wide mt-6" />
        </div>
      </div>
    );
  }

  // ── Paywall: user has not paid yet ────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto">
      <div className="rounded-2xl shadow-card p-8 border-2 border-gold/25 text-center bg-wedding-pricing">
        <p className="section-label mb-2">Jednokratno plaćanje</p>
        <h2 className="font-display text-3xl text-wine mb-3 tracking-wide">
          Aktivirajte vaše vjenčanje
        </h2>
        <div className="gold-divider-wide mb-4" />
        <p className="text-charcoal-soft mb-2 leading-relaxed">
          Platite <strong className="text-wine">jednom</strong> — bez pretplate i automatskih naplata. Odmah dobijate
          stranicu za goste, QR kod i backup na Google Drive.
        </p>
        {displayPrice && (
          <p className="text-2xl font-display text-gold-dark mb-4">{displayPrice}</p>
        )}

        <ul className="text-left text-charcoal-soft space-y-2 mb-8 pl-2">
          {[
            'Jednokratna kupovina — nema mjesečne pretplate',
            'Personalizirana stranica i QR za goste',
            'Neograničen upload gostiju tokom trajanja paketa',
            'Google Drive sync i vaša galerija',
            `Pristup važi ${accessDaysLabel} od dana kupovine`,
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <span className="text-gold mt-0.5">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleCheckout}
          disabled={!canCheckout || checkoutLoading}
          className="btn-wedding disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {checkoutLoading
            ? 'Učitavanje...'
            : displayPrice
              ? `Kupi paket — ${displayPrice}`
              : 'Kupi paket (jednokratno)'}
        </button>

        {checkoutError && (
          <p className="text-sm text-rose-deep mt-3">{checkoutError}</p>
        )}

        <p className="text-xs text-charcoal-soft mt-4">
          Plaćanje preko Creem-a. Sigurno i bez automatskog obnavljanja.
        </p>
      </div>
    </div>
  );
}
