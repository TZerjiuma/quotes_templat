const { createServer } = require("node:http");
const next = require("next");
const WebSocket = require("ws");

const { WebSocketServer } = WebSocket;
const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "0.0.0.0";
const port = Number(process.env.PORT || 3000);
const allowedCategories = new Set([
  "metals",
  "energy",
  "futures",
  "forex",
  "crypto",
  "northamerica",
  "europe",
  "asia",
  "latam",
]);
const allowedLanguages = new Set(["zh_cn", "zh_tw", "en"]);

function getHeaderValue(value, headerName) {
  if (!value) return undefined;
  const prefix = `${headerName}:`;
  return value.toLowerCase().startsWith(prefix.toLowerCase())
    ? value.slice(prefix.length).trim()
    : value.trim();
}

function rejectUpgrade(socket, status, message) {
  socket.write(`HTTP/1.1 ${status} ${message}\r\nConnection: close\r\n\r\n`);
  socket.destroy();
}

async function start() {
  const app = next({ dev, hostname, port });
  await app.prepare();
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");
  const handle = app.getRequestHandler();
  const handleUpgrade = app.getUpgradeHandler();
  const server = createServer((request, response) => handle(request, response));
  const marketSocketServer = new WebSocketServer({ noServer: true, perMessageDeflate: false });

  server.on("upgrade", (request, socket, head) => {
    const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);
    const marketPath = basePath && requestUrl.pathname.startsWith(`${basePath}/`)
      ? requestUrl.pathname.slice(basePath.length)
      : requestUrl.pathname;
    const match = marketPath.match(/^\/ws\/market\/([^/]+)$/);
    if (!match) {
      handleUpgrade(request, socket, head);
      return;
    }

    const origin = request.headers.origin;
    if (origin && new URL(origin).host !== request.headers.host) {
      rejectUpgrade(socket, 403, "Forbidden");
      return;
    }

    const category = decodeURIComponent(match[1]).toLowerCase();
    const requestedLanguage = requestUrl.searchParams.get("lang") || "zh_cn";
    const requestedPush = Number(requestUrl.searchParams.get("push") || 2);
    const push = Math.min(30, Math.max(1, Number.isFinite(requestedPush) ? requestedPush : 2));
    const token = process.env.TOKEN;
    const socketBase = process.env.SOCKET || process.env.BASE;

    if (!allowedCategories.has(category) || !allowedLanguages.has(requestedLanguage)) {
      rejectUpgrade(socket, 400, "Bad Request");
      return;
    }
    if (!token || !socketBase) {
      rejectUpgrade(socket, 503, "Service Unavailable");
      return;
    }

    marketSocketServer.handleUpgrade(request, socket, head, (client) => {
      const socketBaseUrl = new URL(socketBase);
      const protocol = socketBaseUrl.protocol === "https:" || socketBaseUrl.protocol === "wss:" ? "wss:" : "ws:";
      const basePath = socketBaseUrl.pathname.replace(/\/+$/, "");
      const upstreamUrl = new URL(`${protocol}//${socketBaseUrl.host}${basePath}/ws/market/${category}`);
      upstreamUrl.searchParams.set("lang", requestedLanguage);
      upstreamUrl.searchParams.set("push", String(push));
      upstreamUrl.searchParams.set("token", token);

      const headers = {};
      const referer = getHeaderValue(process.env.REF, "Referer");
      if (referer) headers.Referer = referer;
      const upstream = new WebSocket(upstreamUrl, { headers, perMessageDeflate: false });

      upstream.on("message", (message, isBinary) => {
        if (client.readyState === WebSocket.OPEN) client.send(message, { binary: isBinary });
      });
      upstream.on("close", (code, reason) => {
        if (client.readyState === WebSocket.OPEN) client.close(code, reason);
      });
      upstream.on("error", () => {
        if (client.readyState === WebSocket.OPEN) client.close(1011, "Market stream unavailable");
      });
      client.on("message", (message, isBinary) => {
        if (upstream.readyState === WebSocket.OPEN) upstream.send(message, { binary: isBinary });
      });
      client.on("close", () => {
        if (upstream.readyState === WebSocket.OPEN || upstream.readyState === WebSocket.CONNECTING) {
          upstream.close();
        }
      });
      client.on("error", () => upstream.close());
    });
  });

  server.listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
