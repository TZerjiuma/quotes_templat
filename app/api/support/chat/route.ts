import { marketUpstreamRequest } from "@/lib/market-upstream";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Partial<ChatMessage>;
  return (message.role === "user" || message.role === "assistant") && typeof message.content === "string";
}

export async function POST(request: Request) {
  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 20 || !body.messages.every(isChatMessage)) {
    return Response.json({ error: "Invalid messages" }, { status: 400 });
  }
  const messages = body.messages as ChatMessage[];
  if (messages.some((message) => message.content.length > 4000)) {
    return Response.json({ error: "Message is too long" }, { status: 400 });
  }

  const upstream = marketUpstreamRequest("/api/market/ai/chat/stream");
  if (!upstream) {
    return Response.json({ error: "Market API is not configured" }, { status: 503 });
  }
  if (!upstream.headers.has("Authorization")) {
    return Response.json({ error: "Market API token is not configured" }, { status: 503 });
  }

  upstream.headers.set("Accept", "text/event-stream");
  upstream.headers.set("Content-Type", "application/json");
  upstream.headers.set("Referer", "https://oneboat.io/");

  try {
    const response = await fetch(upstream.url, {
      method: "POST",
      headers: upstream.headers,
      body: JSON.stringify({ messages, max_tokens: 400, temperature: 0.7 }),
      cache: "no-store",
      signal: AbortSignal.timeout(60_000),
    });

    if (response.status === 429) {
      return Response.json({ error: "Daily usage limit reached" }, { status: 429 });
    }
    if (!response.ok || !response.body) {
      return Response.json({ error: "Support service is temporarily unavailable" }, { status: 502 });
    }

    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") || "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch {
    return Response.json({ error: "Support service is temporarily unavailable" }, { status: 502 });
  }
}
