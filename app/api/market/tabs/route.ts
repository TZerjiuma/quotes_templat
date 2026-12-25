import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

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

  return proxyMarketRequest("/api/market/tabs", requestedLanguage);
}
