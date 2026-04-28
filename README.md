# 匿名树洞 Demo（Next.js + Prisma + SQLite）

特性：
- 完全匿名但有“设备 ID”（浏览器 localStorage 生成），用于归属发帖/评论/私信
- 发帖 / 评论 / 私信（仅“从帖子私信楼主”）/ 举报
- 频率限制：内存版（demo 用）

## 本地启动

```bash
pnpm install
pnpm prisma migrate dev
pnpm dev
```

打开： http://localhost:3000

## 环境变量

复制一份 `.env.example` 为 `.env`：

```bash
DATABASE_URL="file:./dev.db"
ANON_PEPPER="change-me"
```

> Prisma ORM v7 起，数据库连接在 `prisma.config.ts` 里配置（schema 里不再写 url）。
