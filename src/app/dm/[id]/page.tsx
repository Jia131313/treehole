"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { anonFetch } from "@/lib/anon";
import { Badge, Button, Card, CardBody, CardHeader, Divider, Textarea } from "@/components/ui";

type Msg = {
  id: string;
  content: string;
  createdAt: string;
  isMine: boolean;
  senderLabel: string;
};

type DmData = {
  conversation: { id: string; otherLabel: string };
  messages: Msg[];
  error?: string;
};

export default function DmPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [data, setData] = useState<DmData | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const title = useMemo(() => data?.conversation.otherLabel ?? "私信会话", [data]);

  async function load(silent = false) {
    if (!silent) setLoading(true);
    setErr(null);
    try {
      const res = await anonFetch(`/api/conversations/${id}/messages`);
      const d = (await res.json()) as DmData;
      if (!res.ok) throw new Error(d.error || "加载失败");
      setData(d);
      requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ block: "end" }));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "加载失败");
    } finally {
      if (!silent) setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const t = setInterval(() => load(true), 2500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function send() {
    setSending(true);
    try {
      const res = await anonFetch(`/api/conversations/${id}/messages`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const d = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(d.error || "发送失败");
      setContent("");
      await load(true);
    } catch (e) {
      alert(e instanceof Error ? e.message : "发送失败");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[700] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            {title}
          </h1>
          <div className="text-sm text-[color:var(--muted)]">轮询刷新 · 2.5s</div>
        </div>
        <div className="flex gap-2">
          <Link href="/inbox">
            <Button variant="secondary">返回列表</Button>
          </Link>
          <Button variant="secondary" onClick={() => load()}>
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
          <CardBody className="text-sm text-red-700 dark:text-red-200">{err}</CardBody>
        </Card>
      ) : (
        <Card>
          <CardHeader className="items-center">
            <div className="flex items-center gap-2">
              <Badge tone="cool">会话</Badge>
              <Badge>{data?.conversation.id.slice(0, 6).toUpperCase()}</Badge>
            </div>
            <div className="text-xs text-[color:var(--muted)]">
              {(data?.messages?.length ?? 0) === 0 ? "还没有消息" : "保持礼貌"}
            </div>
          </CardHeader>
          <CardBody className="pt-3 space-y-4">
            <div className="space-y-2">
              {(data?.messages ?? []).map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.isMine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={[
                      "max-w-[84%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap shadow-sm",
                      "border",
                      m.isMine
                        ? "border-black/10 bg-zinc-950 text-white dark:border-white/10"
                        : "border-black/10 bg-white/70 text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100",
                    ].join(" ")}
                  >
                    <div className="mb-1 flex items-center justify-between gap-3 text-[10px] opacity-75">
                      <span>{m.senderLabel}</span>
                      <span>{new Date(m.createdAt).toLocaleTimeString()}</span>
                    </div>
                    {m.content}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <Divider />

            <div className="space-y-2">
              <Textarea
                className="min-h-24"
                placeholder="输入消息…"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="flex justify-end">
                <Button onClick={send} disabled={sending}>
                  {sending ? "发送中…" : "发送"}
                </Button>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
