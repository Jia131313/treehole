import crypto from "node:crypto";
import { db } from "./db";

const PEPPER = process.env.ANON_PEPPER || "dev-change-me";

function parseCookieHeader(cookieHeader: string | null) {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (!k) continue;
    out[k] = decodeURIComponent(rest.join("=") || "");
  }
  return out;
}

export function getAnonIdFromReq(req: Request) {
  // 1) 优先使用 header（客户端 JS 可用时）
  const headerValue = req.headers.get("x-anon-id");
  if (headerValue) {
    if (headerValue.length > 200) throw new Error("anon id 非法");
    return headerValue;
  }

  // 2) 兜底使用 cookie（用于无 JS/水合失败时，仍可通过 HTML form 提交）
  const cookies = parseCookieHeader(req.headers.get("cookie"));
  const cookieValue = cookies["anon_id_v1"];
  if (cookieValue) {
    if (cookieValue.length > 200) throw new Error("anon id 非法");
    return cookieValue;
  }

  // 3) 最后兜底：当浏览器禁用 cookie 且客户端 JS 未注入 header 时，使用弱指纹保证“同设备”基本可用
  // 注意：这不是强安全方案，仅用于本地单机/演示环境的可用性兜底。
  const xff = req.headers.get("x-forwarded-for");
  const ip = (xff ? xff.split(",")[0]?.trim() : null) ?? req.headers.get("x-real-ip") ?? "unknown";
  const ua = req.headers.get("user-agent") ?? "unknown";
  const fallback = `fp:${ip}:${ua}`;
  if (fallback.length > 200) return "fp:unknown";
  return fallback;
}

export function getClientIp(req: Request) {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() ?? "unknown";
  return req.headers.get("x-real-ip") ?? "unknown";
}

export function hashAnonId(anonId: string) {
  return crypto.createHash("sha256").update(anonId + PEPPER).digest("hex");
}

export async function getOrCreateAnonUser(req: Request) {
  const anonId = getAnonIdFromReq(req);
  const anonIdHash = hashAnonId(anonId);
  return db.anonUser.upsert({
    where: { anonIdHash },
    update: {},
    create: { anonIdHash },
  });
}
