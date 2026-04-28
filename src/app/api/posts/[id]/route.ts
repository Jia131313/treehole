import { db } from "@/lib/db";
import { anonLabelFromHash } from "@/lib/display";
import { json, jsonError } from "@/lib/http";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const post = await db.post.findFirst({
      where: { id, deletedAt: null },
      include: {
        author: { select: { anonIdHash: true } },
        comments: {
          where: { deletedAt: null },
          orderBy: { createdAt: "asc" },
          include: { author: { select: { anonIdHash: true } } },
          take: 200,
        },
      },
    });

    if (!post) return jsonError("帖子不存在", 404);

    return json({
      post: {
        id: post.id,
        content: post.content,
        createdAt: post.createdAt,
        authorLabel: anonLabelFromHash(post.author.anonIdHash),
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      comments: post.comments.map((c: any) => ({
        id: c.id,
        content: c.content,
        createdAt: c.createdAt,
        authorLabel: anonLabelFromHash(c.author.anonIdHash),
      })),
    });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}
