"use client";

import * as React from "react";

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-black/10 bg-white/70 shadow-[var(--shadow)] backdrop-blur",
        "dark:border-white/10 dark:bg-white/5",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-start justify-between gap-3 px-5 pt-5", className)}
      {...props}
    />
  );
}

export function CardBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-5 pb-5", className)} {...props} />;
}

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "warm" | "cool";
}) {
  const toneCls =
    tone === "warm"
      ? "border-amber-200/70 bg-amber-50/60 text-amber-800 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200"
      : tone === "cool"
        ? "border-sky-200/70 bg-sky-50/60 text-sky-800 dark:border-sky-300/20 dark:bg-sky-300/10 dark:text-sky-200"
        : "border-black/10 bg-white/60 text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs",
        toneCls,
        className
      )}
      {...props}
    />
  );
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition active:translate-y-[1px] disabled:opacity-50 disabled:pointer-events-none";

  const sizes =
    size === "sm" ? "h-9 px-4 text-sm" : "h-10 px-5 text-sm";

  const variants =
    variant === "secondary"
      ? "border border-black/10 bg-white/70 text-zinc-800 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
      : variant === "ghost"
        ? "text-zinc-700 hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
        : variant === "danger"
          ? "bg-red-600 text-white hover:bg-red-500"
          : "bg-zinc-950 text-white hover:bg-zinc-900";

  return (
    <button
      // 默认使用 type="button"：避免在未知 form 上下文中触发意外提交/刷新
      type={type ?? "button"}
      className={cn(base, sizes, variants, className)}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full resize-y rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm outline-none",
        "focus:border-black/20 focus:ring-4 focus:ring-[color:var(--ring)]",
        "placeholder:text-zinc-400 dark:border-white/10 dark:bg-white/5 dark:placeholder:text-zinc-500",
        className
      )}
      {...props}
    />
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/10",
        className
      )}
    />
  );
}
