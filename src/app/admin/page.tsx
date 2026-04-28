"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Badge, Button, Card, CardBody, CardHeader } from "@/components/ui";

type Stats = {
  posts: number;
  comments: number;
  conversations: number;
  messages: number;
  reports: number;
};

export default function AdminHomePage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/stats");
        const data = (await res.json()) as Stats & { error?: string };
        if (!res.ok) throw new Error(data.error || "加载失败");
        setStats(data);
      } catch (e) {
        setErr(e instanceof Error ? e.message : "加载失败");
      }
    })();
  }, []);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-[750] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            运营后台
          </h1>
          <div className="text-sm text-[color:var(--muted)]">本地单机 · 内容治理与数据概览</div>
        </div>
        <div className="flex gap-2">
          <Link href="/">
            <Button variant="secondary">回前台</Button>
          </Link>
          <Button variant="secondary" onClick={logout}>
            退出后台
          </Button>
        </div>
      </div>

      {err ? (
        <Card className="border-red-200/60 bg-red-50/40 dark:border-red-500/20 dark:bg-red-500/10">
          <CardBody className="text-sm text-red-700 dark:text-red-200">{err}</CardBody>
        </Card>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="items-center">
            <div className="text-sm font-semibold">举报处理</div>
            <Badge tone="warm">{stats ? stats.reports : "…"}</Badge>
          </CardHeader>
          <CardBody className="pt-2 space-y-3">
            <div className="text-sm text-[color:var(--muted)]">
              查看举报列表，隐藏/删除内容，必要时封禁设备。
            </div>
            <Link href="/admin/reports">
              <Button>进入举报队列</Button>
            </Link>
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="items-center">
            <div className="text-sm font-semibold">数据概览</div>
            <Badge tone="cool">{stats ? "已加载" : "加载中"}</Badge>
          </CardHeader>
          <CardBody className="pt-2">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="text-xs text-[color:var(--muted)]">帖子</div>
                <div className="text-lg font-semibold">{stats?.posts ?? "—"}</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="text-xs text-[color:var(--muted)]">评论</div>
                <div className="text-lg font-semibold">{stats?.comments ?? "—"}</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="text-xs text-[color:var(--muted)]">会话</div>
                <div className="text-lg font-semibold">{stats?.conversations ?? "—"}</div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                <div className="text-xs text-[color:var(--muted)]">消息</div>
                <div className="text-lg font-semibold">{stats?.messages ?? "—"}</div>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="items-center">
            <div className="text-sm font-semibold">下一步</div>
            <Badge>计划</Badge>
          </CardHeader>
          <CardBody className="pt-2 text-sm text-[color:var(--muted)] space-y-2">
            <div>• 举报闭环：状态、处理记录</div>
            <div>• 持久化限流：防刷更可靠</div>
            <div>• 分页/搜索：可用性提升</div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

