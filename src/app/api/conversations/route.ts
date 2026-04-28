import { db } from "@/lib/db";
import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { anonLabelFromHash } from "@/lib/display";
import { json, jsonError } from "@/lib/http";
import { rateLimitOrThrow } from "@/lib/rateLimit";

function orderedPair(a: string, b: string) {
  return a < b ? ([a, b] as const) : ([b, a] as const);
}

export async function GET(req: Request) {
  try {
    const user = await getOrCreateAnonUser(req);

    const convs = await db.conversation.findMany({
      where: { OR: [{ userAId: user.id }, { userBId: user.id }] },
      orderBy: { lastMessageAt: "desc" },
      take: 50,
      include: {
        userA: { select: { id: true, anonIdHash: true } },
        userB: { select: { id: true, anonIdHash: true } },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { content: true, createdAt: true },
        },
      },
    });

    return json({
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conversations: convs.map((c: any) => {
        const other = c.userAId === user.id ? c.userB : c.userA;
        return {
          id: c.id,
          otherLabel: anonLabelFromHash(other.anonIdHash),
          lastMessageAt: c.lastMessageAt,
          lastMessagePreview: c.messages[0]?.content ?? "",
        };
      }),
    });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}

/**
 * 创建会话（demo：仅支持“从帖子私信楼主”）
 * body: { postId: string }
 */
export async function POST(req: Request) {
  try {
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`conv:${user.id}:${ip}`, 5, 60_000);

    const body = (await req.json().catch(() => ({}))) as { postId?: string };
    const postId = body.postId;
    if (!postId) return jsonError("缺少 postId");

    const post = await db.post.findFirst({
      where: { id: postId, deletedAt: null },
      select: { authorId: true },
    });
    if (!post) return jsonError("帖子不存在", 404);
    if (post.authorId === user.id) return jsonError("不能给自己发私信");

    const [userAId, userBId] = orderedPair(user.id, post.authorId);
    const conv = await db.conversation.upsert({
      where: { userAId_userBId: { userAId, userBId } },
      update: {},
      create: { userAId, userBId },
      select: { id: true },
    });

    return json({ id: conv.id });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}
