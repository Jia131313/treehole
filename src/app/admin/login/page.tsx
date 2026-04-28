"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Button, Card, CardBody, CardHeader, Textarea } from "@/components/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get("next") || "/admin";

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit() {
    setErr(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "登录失败");
      router.replace(next);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "登录失败");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <Card>
        <CardHeader className="items-center">
          <div className="space-y-1">
            <div className="text-sm font-semibold">后台登录</div>
            <div className="text-xs text-[color:var(--muted)]">
              本地单机模式：使用管理员口令进入管理后台
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-3 space-y-3">
          <Textarea
            className="min-h-16"
            placeholder="输入 ADMIN_PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {err ? (
            <div className="rounded-2xl border border-red-200/60 bg-red-50/40 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
              {err}
            </div>
          ) : null}
          <div className="flex items-center justify-between gap-2">
            <Link href="/" className="text-sm text-zinc-600 hover:underline">
              返回前台
            </Link>
            <Button onClick={submit} disabled={loading}>
              {loading ? "登录中…" : "登录"}
            </Button>
          </div>
        </CardBody>
      </Card>
      <div className="text-xs text-[color:var(--muted)]">
        提示：请在 <code className="px-1">.env</code> 中设置{" "}
        <code className="px-1">ADMIN_PASSWORD</code>。
      </div>
    </div>
  );
}

