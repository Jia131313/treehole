import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/adminSession";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 给所有访客发放 anon cookie（让无 JS 场景也能发帖/评论等）
  // - 若客户端 JS 正常，会继续用 localStorage 的 anon_id_v1 覆盖 header；
  // - 若 JS 不可用/水合失败，HTML form 仍可携带 cookie 完成提交。
  const anonCookieName = "anon_id_v1";
  const hasAnonCookie = Boolean(req.cookies.get(anonCookieName)?.value);

  // 仅保护后台与后台 API
  const isAdminArea = pathname.startsWith("/admin") || pathname.startsWith("/api/admin");
  if (!isAdminArea) {
    const res = NextResponse.next();
    if (!hasAnonCookie) {
      res.cookies.set(anonCookieName, crypto.randomUUID(), { path: "/", sameSite: "lax" });
    }
    return res;
  }

  // 放行登录页与登录接口
  if (pathname === "/admin/login" || pathname === "/api/admin/login") {
    const res = NextResponse.next();
    if (!hasAnonCookie) {
      res.cookies.set(anonCookieName, crypto.randomUUID(), { path: "/", sameSite: "lax" });
    }
    return res;
  }

  const ok = await isAdminRequest(req);
  if (ok) {
    const res = NextResponse.next();
    if (!hasAnonCookie) res.cookies.set(anonCookieName, crypto.randomUUID(), { path: "/", sameSite: "lax" });
    return res;
  }

  // 未登录 → 跳转到登录页
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("next", pathname);
  const res = NextResponse.redirect(url);
  if (!hasAnonCookie) res.cookies.set(anonCookieName, crypto.randomUUID(), { path: "/", sameSite: "lax" });
  return res;
}

export const config = {
  matcher: [
    // 覆盖前台与 API，但跳过 next 静态资源
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
