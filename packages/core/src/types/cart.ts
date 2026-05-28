export interface CartItem {
  sku: string;
  title?: string;
  qty: number;
  price: number;
  category?: string;
}

export interface CartSnapshot {
  userId: string;
  sessionId?: string;
  amount: number;
  currency: string;
  items: CartItem[];
  customerTier?: string;
  orderCount?: number;
  locale?: string;
  channelHint?: "sms" | "whatsapp" | "push" | "in_app";
  metadata?: Record<string, string | number | boolean>;
}
