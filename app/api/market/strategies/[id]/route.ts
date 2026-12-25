import { isMarketLanguage, marketLanguages } from "@/lib/i18n/market";
import { proxyMarketRequest } from "@/lib/market-upstream";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const { id } = await context.params;
  const language = request.headers.get("x-lang") ?? new URL(request.url).searchParams.get("lang") ?? "en";

  if (!/^\d+$/.test(id)) {
    return Response.json(
      { code: 400, msg: "invalid strategy id", data: null, ts: Math.floor(Date.now() / 1000) },
      { status: 400 },
    );
  }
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

  return proxyMarketRequest(`/api/market/strategies/${encodeURIComponent(id)}`, language);
}
