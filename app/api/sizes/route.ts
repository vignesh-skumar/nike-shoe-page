import { sortedSizes } from "@/lib/product";

export const dynamic = "force-dynamic";

/**
 * Serves the size and stock list. In development only, ?delay=<ms> slows the
 * response and ?fail=1 returns an error, to test loading and error states.
 */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  if (process.env.NODE_ENV !== "production") {
    const delay = Number(params.get("delay") ?? 0);
    if (delay > 0) await new Promise((r) => setTimeout(r, Math.min(delay, 10000)));
    if (params.get("fail") === "1") {
      return Response.json({ error: "Simulated failure" }, { status: 500 });
    }
  }
  return Response.json(sortedSizes);
}
