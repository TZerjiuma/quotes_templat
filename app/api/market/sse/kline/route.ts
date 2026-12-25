import { marketUpstreamRequest } from "@/lib/market-upstream";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function configuredToken() {
  const token = process.env.TOKEN;
  if (token) return token;
  const authorization = process.env.AUTH?.trim();
  return authorization?.replace(/^Bearer\s+/i, "");
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (!code) return Response.json({ error: "code is required" }, { status: 400 });

  const token = configuredToken();
  const upstream = marketUpstreamRequest("/api/market/sse/kline");
  if (!upstream || !token) return Response.json({ error: "Market API is not configured" }, { status: 503 });

  const query = new URLSearchParams({ code });
  for (const key of ["interval", "num", "push"]) {
    const value = url.searchParams.get(key);
    if (value !== null) query.set(key, value);
  }
  query.set("token", token);
  upstream.url.search = query.toString();
  upstream.headers.set("Accept", "text/event-stream");
  upstream.headers.set("Referer", "https://oneboat.io/");

  try {
    const response = await fetch(upstream.url, { headers: upstream.headers, cache: "no-store" });
    if (!response.ok || !response.body) {
      return Response.json({ error: "K-line stream is unavailable" }, { status: response.status || 502 });
    }
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") || "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "Connection": "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch {
    return Response.json({ error: "K-line stream is unavailable" }, { status: 502 });
  }
}
