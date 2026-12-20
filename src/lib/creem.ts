export type EntitlementInfo = {
  active: boolean;
  purchaseType: 'one_time' | null;
  packageName: string | null;
  status: 'active' | 'refunded' | null;
  purchasedAt?: string;
  accessExpiresAt?: string;
  daysRemaining: number | null;
  orderId?: string;
};

const WEDDING_PACKAGE_ACCESS_DAYS =
  Number(process.env.NEXT_PUBLIC_WEDDING_PACKAGE_ACCESS_DAYS) || 365;

export function formatAccessExpiry(isoDate?: string): string | null {
  if (!isoDate) return null;
  try {
    return new Date(isoDate).toLocaleDateString('bs-BA', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}

export function getWeddingPackageDisplayPrice(): string | null {
  return process.env.NEXT_PUBLIC_WEDDING_PACKAGE_PRICE ?? null;
}

export function getWeddingPackageAccessDaysLabel(): string {
  return `${WEDDING_PACKAGE_ACCESS_DAYS} dana`;
}
