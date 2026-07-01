import { Munafa } from "@munafa/sdk";

export const munafa = new Munafa({
  apiKey: process.env.MUNAFA_API_KEY ?? "demo",
  baseUrl: process.env.MUNAFA_API_URL,
});
