"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { anonFetch } from "@/lib/anon";
import { Badge, Button, Card, CardBody, CardHeader, Textarea } from "@/components/ui";

export default function NewPostPage() {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit() {
    setErr(null);
    const trimmed = content.trim();
    if (trimmed.length === 0) {
      setErr("内容不能为空");
      return;
    }

    setSubmitting(true);
    try {
      const res = await anonFetch("/api/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ content: trimmed }),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "发布失败");
      router.push(`/p/${data.id}`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "发布失败");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[700] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            发帖
          </h1>
          <div className="text-sm text-[color:var(--muted)]">纯文本 · 不留痕</div>
        </div>
        <Badge tone="warm">30 秒/次限制</Badge>
      </div>

      <Card>
        <CardHeader className="items-center">
          <div className="text-sm font-semibold">写下这一刻</div>
          <div className="text-xs text-[color:var(--muted)]">建议 1–6 行</div>
        </CardHeader>
        {/* 同时支持：有 JS 时走 fetch；无 JS/水合失败时走 HTML form 提交 */}
        <form
          method="post"
          action="/api/posts/form"
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <CardBody className="pt-3 space-y-3">
            <Textarea
              name="content"
              className="min-h-44"
              placeholder="想说点什么…（纯文本）"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            {err ? (
              <div className="rounded-2xl border border-red-200/60 bg-red-50/40 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
                {err}
              </div>
            ) : null}

            <div className="flex justify-end gap-2">
              <Link
                href="/feed"
                className="inline-flex h-10 items-center justify-center rounded-full border border-black/10 bg-white/70 px-5 text-sm font-medium text-zinc-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
              >
                取消
              </Link>
              <Button type="submit" disabled={submitting}>
                {submitting ? "发布中…" : "发布"}
              </Button>
            </div>
          </CardBody>
        </form>
      </Card>

      <div className="text-xs text-[color:var(--muted)]">
        小提示：写具体一点会更容易收到温柔的回复。
      </div>
    </div>
  );
}
