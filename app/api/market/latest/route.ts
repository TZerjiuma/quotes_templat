import { proxyMarketRequest } from "@/lib/market-upstream";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (!code) {
    return Response.json({ code: 400, msg: "code is required", data: null, ts: Math.floor(Date.now() / 1000) }, { status: 400 });
  }

  const query = new URLSearchParams({ code });
  const interval = url.searchParams.get("interval");
  if (interval !== null) query.set("interval", interval);
  return proxyMarketRequest("/api/market/latest", undefined, query);
}
