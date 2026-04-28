import { db } from "@/lib/db";
import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { anonLabelFromHash } from "@/lib/display";
import { json, jsonError } from "@/lib/http";
import { rateLimitOrThrow } from "@/lib/rateLimit";
import { assertNonEmpty } from "@/lib/text";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params;
  const comments = await db.comment.findMany({
    where: { postId: id, deletedAt: null },
    orderBy: { createdAt: "asc" },
    include: { author: { select: { anonIdHash: true } } },
    take: 200,
  });
  return json({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    comments: comments.map((c: any) => ({
      id: c.id,
      content: c.content,
      createdAt: c.createdAt,
      authorLabel: anonLabelFromHash(c.author.anonIdHash),
    })),
  });
}

export async function POST(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id: postId } = await ctx.params;
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`comment:${user.id}:${ip}`, 5, 60_000);

    const body = (await req.json().catch(() => ({}))) as { content?: string };
    const content = assertNonEmpty(body.content ?? "", 2000);

    const post = await db.post.findFirst({ where: { id: postId, deletedAt: null } });
    if (!post) return jsonError("帖子不存在", 404);

    const comment = await db.comment.create({
      data: {
        postId,
        authorId: user.id,
        content,
      },
    });

    return json({ id: comment.id });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}
