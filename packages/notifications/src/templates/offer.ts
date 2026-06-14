import type { DiscountOffer } from "@munafa/core";

export function renderOfferSms(offer: DiscountOffer): string {
  return `Munafa: use ${offer.code} for ${offer.percent}% off — expires soon.`;
}

export function renderOfferWhatsApp(offer: DiscountOffer): string {
  return `Hey! Your personal Munafa code *${offer.code}* unlocks *${offer.percent}%* off. ${offer.reason}`;
}

export function renderOfferPush(offer: DiscountOffer): { title: string; body: string } {
  return {
    title: `${offer.percent}% just for you`,
    body: `Code ${offer.code} — tap to apply before it expires.`,
  };
}
