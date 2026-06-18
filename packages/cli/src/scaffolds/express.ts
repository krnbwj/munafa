export const expressSnippet = `
import express from "express";
import { Munafa } from "@munafa/sdk";

const app = express();
const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY! });

app.post("/cart/events", async (req, res) => {
  const result = await munafa.trackCartEvent(req.body);
  res.json(result);
});
`;
