import { proxyMarketRequest } from "@/lib/market-upstream";

export async function GET(): Promise<Response> {
  return proxyMarketRequest("/api/market/langs");
}
