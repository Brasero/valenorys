export const christmasOffer = {
  name: 'Offre de Noël 2026',
  priceCents: 49000,
  depositCents: 24500,
  balanceCents: 24500,
  currency: 'EUR',
  endsAt: '2026-12-24T23:59:59+01:00',
  deadlineLabel: '24 décembre 2026',
} as const

export function isChristmasOfferOpen(now: Date = new Date()) {
  return now.getTime() <= new Date(christmasOffer.endsAt).getTime()
}

export function getCampaign(now: Date = new Date()) {
  return { ...christmasOffer, isOpen: isChristmasOfferOpen(now) }
}

export type Campaign = ReturnType<typeof getCampaign>
