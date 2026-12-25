import { proxyMarketRequest } from "@/lib/market-upstream";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (!code) {
    return Response.json({ code: 400, msg: "code is required", data: null, ts: Math.floor(Date.now() / 1000) }, { status: 400 });
  }

  const query = new URLSearchParams({ code });
  for (const key of ["interval", "num"]) {
    const value = url.searchParams.get(key);
    if (value !== null) query.set(key, value);
  }
  return proxyMarketRequest("/api/market/kline", undefined, query);
}
