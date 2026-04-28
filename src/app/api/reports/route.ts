import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { db } from "@/lib/db";
import { json, jsonError } from "@/lib/http";
import { rateLimitOrThrow } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`report:${user.id}:${ip}`, 10, 60_000);

    const body = (await req.json().catch(() => ({}))) as {
      targetType?: "POST" | "COMMENT" | "MESSAGE";
      targetId?: string;
      reason?: string;
    };
    if (!body.targetType || !body.targetId) return jsonError("参数不完整");

    const report = await db.report.create({
      data: {
        reporterId: user.id,
        targetType: body.targetType,
        targetId: body.targetId,
        reason: body.reason?.slice(0, 200) ?? null,
      },
      select: { id: true },
    });

    return json({ id: report.id });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}

