import { munafa } from "../../lib/munafa";

export async function POST(req: Request) {
  const body = await req.json();
  const result = await munafa.trackCartEvent(body);
  return Response.json(result);
}
