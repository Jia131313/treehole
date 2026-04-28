import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { rateLimitOrThrow } from "@/lib/rateLimit";
import { assertNonEmpty } from "@/lib/text";

function getRequestOrigin(req: Request) {
  const proto = req.headers.get("x-forwarded-proto") ?? "http";
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = forwardedHost ?? req.headers.get("host") ?? "localhost";
  const forwardedPort = req.headers.get("x-forwarded-port");
  const hasPort = host.includes(":");

  // 某些反向代理会把 host 的端口剥掉（导致重定向回到 80 端口而连接失败）
  const hostWithPort =
    !hasPort && forwardedPort && forwardedPort !== "80" && forwardedPort !== "443"
      ? `${host}:${forwardedPort}`
      : host;

  return `${proto}://${hostWithPort}`;
}

export async function POST(req: Request) {
  try {
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`post:${user.id}:${ip}`, 1, 30_000);

    const form = await req.formData();
    const content = assertNonEmpty(String(form.get("content") ?? ""), 4000);

    const post = await db.post.create({
      data: { authorId: user.id, content },
    });

    const url = new URL(`/p/${post.id}`, getRequestOrigin(req));
    return NextResponse.redirect(url, { status: 303 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "未知错误";
    const url = new URL("/new", getRequestOrigin(req));
    url.searchParams.set("error", msg);
    return NextResponse.redirect(url, { status: 303 });
  }
}
