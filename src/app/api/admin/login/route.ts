import { NextResponse } from "next/server";
import { createAdminSessionCookie, getAdminEnv, setAdminCookie } from "@/lib/adminSession";

export async function POST(req: Request) {
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  const env = getAdminEnv();

  if (!env.password) {
    return NextResponse.json(
      { error: "未配置 ADMIN_PASSWORD，无法登录后台" },
      { status: 500 }
    );
  }

  if (!password || password !== env.password) {
    return NextResponse.json({ error: "口令不正确" }, { status: 401 });
  }

  const cookie = await createAdminSessionCookie();
  setAdminCookie(cookie);
  return NextResponse.json({ ok: true });
}

