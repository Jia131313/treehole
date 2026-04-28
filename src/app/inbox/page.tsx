"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { anonFetch } from "@/lib/anon";
import { Badge, Button, Card, CardBody, CardHeader } from "@/components/ui";

type ConversationItem = {
  id: string;
  otherLabel: string;
  lastMessageAt: string;
  lastMessagePreview: string;
};

export default function InboxPage() {
  const [items, setItems] = useState<ConversationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await anonFetch("/api/conversations");
      const data = (await res.json()) as {
        conversations?: ConversationItem[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "加载失败");
      setItems(data.conversations ?? []);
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
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[700] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            私信
          </h1>
          <div className="text-sm text-[color:var(--muted)]">
            目前仅支持：从帖子给楼主私信
          </div>
        </div>
        <Button variant="secondary" onClick={load}>
          刷新
        </Button>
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
      ) : items.length === 0 ? (
        <Card>
          <CardBody className="py-12 text-center">
            <div className="mx-auto max-w-md space-y-2">
              <div className="text-lg font-semibold">收件箱为空</div>
              <div className="text-sm text-[color:var(--muted)]">
                去任意帖子里点“给楼主私信”，就会在这里看到会话。
              </div>
              <div className="pt-2">
                <Link href="/feed">
                  <Button>去看看帖子</Button>
                </Link>
              </div>
            </div>
          </CardBody>
        </Card>
      ) : (
        <ul className="grid gap-4">
          {items.map((c) => (
            <li key={c.id}>
              <Card className="transition hover:shadow-[var(--shadow-soft)]">
                <CardHeader className="items-center">
                  <div className="flex items-center gap-2">
                    <Badge>{c.otherLabel}</Badge>
                    {c.lastMessagePreview ? <Badge tone="cool">有新消息</Badge> : null}
                  </div>
                  <div className="text-xs text-[color:var(--muted)]">
                    {new Date(c.lastMessageAt).toLocaleString()}
                  </div>
                </CardHeader>
                <CardBody className="pt-2">
                  <div className="text-sm text-zinc-700 dark:text-zinc-200 line-clamp-2">
                    {c.lastMessagePreview || "（暂无消息）"}
                  </div>
                  <div className="mt-3 flex justify-end">
                    <Link href={`/dm/${c.id}`}>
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
