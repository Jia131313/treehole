import { db } from "@/lib/db";
import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { anonLabelFromHash } from "@/lib/display";
import { json, jsonError } from "@/lib/http";
import { rateLimitOrThrow } from "@/lib/rateLimit";
import { assertNonEmpty } from "@/lib/text";

async function getConversationOrThrow(conversationId: string) {
  const conv = await db.conversation.findFirst({
    where: { id: conversationId },
    select: {
      id: true,
      userAId: true,
      userBId: true,
      userA: { select: { anonIdHash: true } },
      userB: { select: { anonIdHash: true } },
    },
  });
  if (!conv) throw new Error("会话不存在");
  return conv;
}

export async function GET(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const user = await getOrCreateAnonUser(req);
    const conv = await getConversationOrThrow(id);

    if (user.id !== conv.userAId && user.id !== conv.userBId) {
      return jsonError("无权限访问该会话", 403);
    }

    const msgs = await db.message.findMany({
      where: { conversationId: id, deletedAt: null },
      orderBy: { createdAt: "asc" },
      take: 200,
      include: { sender: { select: { id: true, anonIdHash: true } } },
    });

    const otherLabel =
      user.id === conv.userAId
        ? anonLabelFromHash(conv.userB.anonIdHash)
        : anonLabelFromHash(conv.userA.anonIdHash);

    return json({
      conversation: { id, otherLabel },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      messages: msgs.map((m: any) => ({
        id: m.id,
        content: m.content,
        createdAt: m.createdAt,
        isMine: m.senderId === user.id,
        senderLabel: anonLabelFromHash(m.sender.anonIdHash),
      })),
    });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}

export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`msg:${user.id}:${ip}`, 6, 60_000);

    const conv = await getConversationOrThrow(id);
    if (user.id !== conv.userAId && user.id !== conv.userBId) {
      return jsonError("无权限访问该会话", 403);
    }

    const body = (await req.json().catch(() => ({}))) as { content?: string };
    const content = assertNonEmpty(body.content ?? "", 2000);

    const msg = await db.message.create({
      data: {
        conversationId: id,
        senderId: user.id,
        content,
      },
      select: { id: true },
    });

    await db.conversation.update({
      where: { id },
      data: { lastMessageAt: new Date() },
    });

    return json({ id: msg.id });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}
