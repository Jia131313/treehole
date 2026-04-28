"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { anonFetch } from "@/lib/anon";
import { Badge, Button, Card, CardBody, CardHeader } from "@/components/ui";

type PostItem = {
  id: string;
  content: string;
  createdAt: string;
  authorLabel: string;
  commentCount: number;
};

export default function FeedPage() {
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await anonFetch("/api/posts");
      const data = (await res.json()) as { posts: PostItem[]; error?: string };
      if (!res.ok) throw new Error(data.error || "加载失败");
      setPosts(data.posts);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "加载失败");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[700] tracking-tight [font-family:var(--font-noto-serif-sc)] text-[color:var(--ink)]">
            随便逛逛
          </h1>
          <div className="text-sm text-[color:var(--muted)]">
            这些话来自陌生人，也可能来自另一个你。
          </div>
        </div>
        <div className="flex gap-2">
          <Link href="/new">
            <Button>丢进树洞</Button>
          </Link>
          <Button variant="secondary" onClick={load}>
            刷新
          </Button>
        </div>
      </div>

      {loading ? (
        <Card>
          <CardBody className="py-10 text-center text-sm text-[color:var(--muted)]">
            加载中…
          </CardBody>
        </Card>
      ) : err ? (
        <Card className="border-red-200/60 bg-red-50/40 dark:border-red-500/20 dark:bg-red-500/10">
          <CardBody className="text-sm text-red-700 dark:text-red-200">
            {err}
          </CardBody>
        </Card>
      ) : posts.length === 0 ? (
        <Card>
          <CardBody className="py-12 text-center">
            <div className="mx-auto max-w-md space-y-3">
              <div className="text-lg font-semibold">这里还很安静</div>
              <div className="text-sm text-[color:var(--muted)]">
                去写下第一条树洞，让它有一点点回声。
              </div>
              <div className="pt-2">
                <Link href="/new">
                  <Button>发第一条</Button>
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>
      ) : (
        <ul className="grid gap-4">
          {posts.map((p) => (
            <li key={p.id}>
              <Card className="transition hover:shadow-[var(--shadow-soft)]">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge>{p.authorLabel}</Badge>
                    <Badge tone="cool">{p.commentCount} 评论</Badge>
                  </div>
                  <div className="text-xs text-[color:var(--muted)]">
                    {new Date(p.createdAt).toLocaleString()}
                  </div>
                </CardHeader>
                <CardBody className="pt-3">
                  <Link
                    href={`/p/${p.id}`}
                    className="block whitespace-pre-wrap text-[15px] leading-7 text-zinc-900 dark:text-zinc-100"
                  >
                    {p.content.length > 240 ? p.content.slice(0, 240) + "…" : p.content}
                  </Link>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xs text-[color:var(--muted)]">
                      点击展开 · 继续聊下去
                    </div>
                    <Link href={`/p/${p.id}`}>
                      <Button variant="ghost" size="sm">
                        打开 →
                      </Button>
                    </Link>
                  </div>
                </CardBody>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

