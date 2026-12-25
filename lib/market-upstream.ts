function stripHeaderName(value: string | undefined, headerName: string): string | undefined {
  if (!value) return undefined;
  const prefix = `${headerName}:`;
  return value.toLowerCase().startsWith(prefix.toLowerCase())
    ? value.slice(prefix.length).trim()
    : value.trim();
}

export function marketUpstreamRequest(path: string, lang?: string, query?: URLSearchParams) {
  const base = process.env.BASE?.replace(/\/+$/, "");
  if (!base) return null;

  const headers = new Headers({ Accept: "application/json" });
  const token = process.env.TOKEN;
  const authorization = token
    ? `Bearer ${token}`
    : stripHeaderName(process.env.AUTH, "Authorization");
  const referer = stripHeaderName(process.env.REF, "Referer");

  if (authorization) headers.set("Authorization", authorization);
  if (referer) headers.set("Referer", referer);
  if (lang) headers.set("X-Lang", lang);

  const url = new URL(`${base}${path}`);
  query?.forEach((value, key) => url.searchParams.append(key, value));

  return { url, headers };
}

export async function proxyMarketRequest(
  path: string,
  lang?: string,
  query?: URLSearchParams,
): Promise<Response> {
  const request = marketUpstreamRequest(path, lang, query);
  const ts = Math.floor(Date.now() / 1000);

  if (!request) {
    return Response.json(
      { code: 500, msg: "upstream API is not configured", data: null, ts },
      { status: 500 },
    );
  }

  try {
    const upstream = await fetch(request.url, {
      headers: request.headers,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const payload: unknown = await upstream.json();
    return Response.json(payload, { status: upstream.status });
  } catch {
    return Response.json(
      { code: 502, msg: "upstream API unavailable", data: null, ts },
      { status: 502 },
    );
  }
}
