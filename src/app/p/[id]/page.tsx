"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { anonFetch } from "@/lib/anon";
import { Badge, Button, Card, CardBody, CardHeader, Divider, Textarea } from "@/components/ui";

type CommentItem = {
  id: string;
  content: string;
  createdAt: string;
  authorLabel: string;
};

type PostData = {
  post: {
    id: string;
    content: string;
    createdAt: string;
    authorLabel: string;
  };
  comments: CommentItem[];
  error?: string;
};

export default function PostDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [data, setData] = useState<PostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await anonFetch(`/api/posts/${id}`);
      const d = (await res.json()) as PostData;
      if (!res.ok) throw new Error(d.error || "加载失败");
      setData(d);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "加载失败");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function submitComment() {
    setSending(true);
    try {
      const res = await anonFetch(`/api/posts/${id}/comments`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content: comment }),
      });
      const d = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(d.error || "发送失败");
      setComment("");
      await load();
    } catch (e) {
      alert(e instanceof Error ? e.message : "发送失败");
    } finally {
      setSending(false);
    }
  }

  async function dmAuthor() {
    try {
      const res = await anonFetch("/api/conversations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ postId: id }),
      });
      const d = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(d.error || "创建会话失败");
      router.push(`/dm/${d.id}`);
    } catch (e) {
      alert(e instanceof Error ? e.message : "创建会话失败");
    }
  }

  async function reportPost() {
    const reason = window.prompt("举报原因（可选，200字内）") ?? "";
    try {
      const res = await anonFetch("/api/reports", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ targetType: "POST", targetId: id, reason }),
      });
      const d = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(d.error || "举报失败");
      alert("已提交举报");
    } catch (e) {
      alert(e instanceof Error ? e.message : "举报失败");
    }
  }

  if (loading)
    return (
      <Card>
        <CardBody className="py-10 text-center text-sm text-[color:var(--muted)]">
          加载中…
        </CardBody>
      </Card>
    );
  if (err)
    return (
      <Card className="border-red-200/60 bg-red-50/40 dark:border-red-500/20 dark:bg-red-500/10">
        <CardBody className="text-sm text-red-700 dark:text-red-200">{err}</CardBody>
      </Card>
    );
  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[700] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            详情
          </h1>
          <div className="text-sm text-[color:var(--muted)]">一条匿名文字 · 一段对话</div>
        </div>
        <Button variant="secondary" onClick={() => router.push("/feed")}>
          返回
        </Button>
      </div>

      <Card>
        <CardHeader className="items-center">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{data.post.authorLabel}</Badge>
            <Badge tone="cool">{new Date(data.post.createdAt).toLocaleString()}</Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={reportPost}>
              举报
            </Button>
            <Button onClick={dmAuthor}>给楼主私信</Button>
          </div>
        </CardHeader>
        <CardBody className="pt-4">
          <div className="whitespace-pre-wrap text-[15px] leading-7 text-zinc-900 dark:text-zinc-100">
            {data.post.content}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader className="items-center">
          <div className="flex items-center gap-2">
            <div className="text-sm font-semibold">评论</div>
            <Badge tone="warm">{data.comments.length}</Badge>
          </div>
          <div className="text-xs text-[color:var(--muted)]">保持温柔</div>
        </CardHeader>
        <CardBody className="pt-3 space-y-4">
          {data.comments.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-white/60 px-4 py-6 text-center text-sm text-[color:var(--muted)] dark:border-white/10 dark:bg-white/5">
              还没有评论。你可以做第一个回应的人。
            </div>
          ) : (
            <div className="space-y-3">
              {data.comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-black/10 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-[color:var(--muted)]">
                    <span className="inline-flex items-center gap-2">
                      <Badge>{c.authorLabel}</Badge>
                    </span>
                    <span>{new Date(c.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-900 dark:text-zinc-100">
                    {c.content}
                  </div>
                </div>
              ))}
            </div>
          )}

          <Divider />

          <div className="space-y-2">
            <Textarea
              className="min-h-24"
              placeholder="写点什么…"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <div className="flex justify-end">
              <Button onClick={submitComment} disabled={sending}>
                {sending ? "发送中…" : "发送评论"}
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
