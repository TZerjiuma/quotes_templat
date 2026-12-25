import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

export async function GET(
  request: Request,
  context: { params: Promise<{ cat: string }> },
): Promise<Response> {
  const { cat } = await context.params;
  const url = new URL(request.url);
  const language = request.headers.get("x-lang") ?? url.searchParams.get("lang") ?? "en";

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

  const query = new URLSearchParams();
  for (const key of ["page", "size"]) {
    const value = url.searchParams.get(key);
    if (value !== null) query.set(key, value);
  }

  return proxyMarketRequest(`/api/market/quotes/${encodeURIComponent(cat)}`, language, query);
}
