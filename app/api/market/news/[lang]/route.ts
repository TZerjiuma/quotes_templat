import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

const topics = new Set(["stocks", "global_stocks", "crypto", "forex", "futures", "ai"]);

export async function GET(
  request: Request,
  context: { params: Promise<{ lang: string }> },
): Promise<Response> {
  const { lang } = await context.params;
  const url = new URL(request.url);
  const topic = url.searchParams.get("topic") ?? "";
  const page = Number(url.searchParams.get("page") ?? 1);
  const size = Number(url.searchParams.get("size") ?? 20);

  if (!isMarketLanguage(lang)) {
    return Response.json({ code: 400, msg: `unsupported language; use ${marketLanguages.join(", ")}`, data: null, ts: Math.floor(Date.now() / 1000) }, { status: 400 });
  }
  if (topic && !topics.has(topic)) {
    return Response.json({ code: 400, msg: "invalid news topic", data: null, ts: Math.floor(Date.now() / 1000) }, { status: 400 });
  }
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1) {
    return Response.json({ code: 400, msg: "page and size must be positive integers", data: null, ts: Math.floor(Date.now() / 1000) }, { status: 400 });
  }

  const query = new URLSearchParams({ page: String(page), size: String(Math.min(size, 100)) });
  if (topic) query.set("topic", topic);
  return proxyMarketRequest(`/api/market/news/${encodeURIComponent(lang)}`, lang, query);
}
