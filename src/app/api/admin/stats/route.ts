import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const [posts, comments, conversations, messages, reports] = await Promise.all([
    db.post.count({ where: { deletedAt: null } }),
    db.comment.count({ where: { deletedAt: null } }),
    db.conversation.count(),
    db.message.count({ where: { deletedAt: null } }),
    db.report.count(),
  ]);

  return NextResponse.json({ posts, comments, conversations, messages, reports });
}

