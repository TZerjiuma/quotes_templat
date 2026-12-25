import { withBasePath } from "./base-path";

const rawApiBase = (process.env.NEXT_PUBLIC_API_BASE ?? "").trim().replace(/\/+$/, "");

// 静态导出后前端不再带 /api 代理：默认同源 + basePath（如 /kline/api/market/...），
// 由你的反向代理转发到后端；也可以用 NEXT_PUBLIC_API_BASE 直接指向后端完整域名。
export function apiUrl(path: string): string {
  if (rawApiBase) return `${rawApiBase}${path}`;
  return withBasePath(path);
}
