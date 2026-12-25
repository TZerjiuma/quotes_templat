import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const language = request.headers.get("x-lang") ?? url.searchParams.get("lang") ?? "en";
  const page = Number(url.searchParams.get("page") ?? 1);
  const size = Number(url.searchParams.get("size") ?? 10);

  if (!isMarketLanguage(language)) {
    return Response.json(
      {
        code: 400,
        msg: `unsupported language; use ${marketLanguages.join(", ")}`,
        data: null,
        ts: Math.floor(Date.now() / 1000),
      },
      { status: 400 },
    );
  }
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1) {
    return Response.json(
      { code: 400, msg: "page and size must be positive integers", data: null, ts: Math.floor(Date.now() / 1000) },
      { status: 400 },
    );
  }

  const query = new URLSearchParams({ page: String(page), size: String(Math.min(size, 50)) });
  return proxyMarketRequest("/api/market/strategies", language, query);
}
