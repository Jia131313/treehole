import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "匿名树洞 Demo",
  description: "Next.js + Prisma + SQLite 的匿名树洞示例",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansSC.variable} ${notoSerifSC.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-20 border-b border-black/5 bg-[color:var(--paper)/0.78] backdrop-blur supports-[backdrop-filter]:bg-[color:var(--paper)/0.6]">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
            <Link href="/" className="group inline-flex items-baseline gap-2">
              <span className="font-[650] tracking-tight text-[color:var(--ink)]">
                匿名树洞
              </span>
              <span className="hidden sm:inline rounded-full border border-black/10 bg-white/60 px-2 py-0.5 text-xs text-zinc-500">
                calm · private · text
              </span>
            </Link>
            <nav className="flex items-center gap-1 text-sm">
              <Link
                className="rounded-full px-3 py-1.5 text-zinc-700 transition hover:bg-black/5 hover:text-zinc-900"
                href="/"
              >
                首页
              </Link>
              <Link
                className="rounded-full px-3 py-1.5 text-zinc-700 transition hover:bg-black/5 hover:text-zinc-900"
                href="/feed"
              >
                逛逛
              </Link>
              <Link
                className="rounded-full px-3 py-1.5 text-zinc-700 transition hover:bg-black/5 hover:text-zinc-900"
                href="/new"
              >
                发帖
              </Link>
              <Link
                className="rounded-full px-3 py-1.5 text-zinc-700 transition hover:bg-black/5 hover:text-zinc-900"
                href="/inbox"
              >
                私信
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-4xl px-4 pb-10 text-xs text-zinc-500">
          <div className="flex flex-col gap-1">
            <div>Demo：匿名但有设备ID；频率限制为内存版。</div>
            <div className="text-zinc-400">
              仅供 vibe coding 参考，上线请补风控/审核与更可靠的限流存储。
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
