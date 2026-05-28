export interface DiscountOffer {
  code: string;
  percent: number;
  absoluteValue?: number;
  currency: string;
  expiresAt: string;
  reason: string;
  skillId?: string;
  channel: "sms" | "whatsapp" | "push" | "in_app";
  userId: string;
}

export interface DiscountDecision {
  offer: DiscountOffer | null;
  skipped: boolean;
  skipReason?: string;
  confidence: number;
  traces: string[];
}
