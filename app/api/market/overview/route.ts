import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

const DEFAULT_SIZE = 3;
const MIN_SIZE = 1;
const MAX_SIZE = 20;

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const requestedLanguage = url.searchParams.get("lang") ?? request.headers.get("x-lang") ?? "en";

  if (!isMarketLanguage(requestedLanguage)) {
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

  const rawSize = url.searchParams.get("size");
  const parsedSize = rawSize === null ? DEFAULT_SIZE : Number(rawSize);
  const size = Number.isFinite(parsedSize)
    ? Math.min(MAX_SIZE, Math.max(MIN_SIZE, Math.trunc(parsedSize)))
    : DEFAULT_SIZE;

  const query = new URLSearchParams({ lang: requestedLanguage, size: String(size) });

  return proxyMarketRequest("/api/market/overview", requestedLanguage, query);
}
