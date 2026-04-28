import { db } from "@/lib/db";
import { getClientIp, getOrCreateAnonUser } from "@/lib/anon-server";
import { anonLabelFromHash } from "@/lib/display";
import { json, jsonError } from "@/lib/http";
import { rateLimitOrThrow } from "@/lib/rateLimit";
import { assertNonEmpty } from "@/lib/text";

export async function GET() {
  const posts = await db.post.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      author: { select: { anonIdHash: true } },
      _count: { select: { comments: true } },
    },
  });

  return json({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    posts: posts.map((p: any) => ({
      id: p.id,
      content: p.content,
      createdAt: p.createdAt,
      authorLabel: anonLabelFromHash(p.author.anonIdHash),
      commentCount: p._count.comments,
    })),
  });
}

export async function POST(req: Request) {
  try {
    const user = await getOrCreateAnonUser(req);
    const ip = getClientIp(req);
    rateLimitOrThrow(`post:${user.id}:${ip}`, 1, 30_000);

    const body = (await req.json().catch(() => ({}))) as { content?: string };
    const content = assertNonEmpty(body.content ?? "", 4000);

    const post = await db.post.create({
      data: {
        authorId: user.id,
        content,
      },
    });

    return json({ id: post.id });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "未知错误");
  }
}
