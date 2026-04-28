import Link from "next/link";
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
} from "@/components/ui";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* 首屏 Hero */}
      <section className="pt-2">
        <div className="mx-auto max-w-3xl text-center space-y-5">
          <div className="flex justify-center">
            <Badge tone="warm">绝对匿名 · 即刻倾诉</Badge>
          </div>
          <h1 className="text-4xl sm:text-5xl font-[800] tracking-tight leading-tight [font-family:var(--font-noto-serif-sc)]">
            属于你的无名角落
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-8 text-[color:var(--muted)]">
            无需注册，不问身份。在这里卸下伪装，把心事写在纸上，
            与懂你的陌生灵魂安静相遇。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/new">
              <Button className="w-56">丢进树洞</Button>
            </Link>
            <Link href="/feed">
              <Button variant="secondary" className="w-56">
                随便逛逛
              </Button>
            </Link>
          </div>
          <div className="text-xs text-[color:var(--muted)]">
            提示：你的“匿名身份”由设备生成的钥匙维护；清除浏览器数据会丢失它。
          </div>
        </div>
      </section>

      {/* 亮点 */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="items-center">
            <div className="space-y-1">
              <div className="text-sm font-semibold">绝对匿名，即刻倾诉</div>
              <div className="text-xs text-[color:var(--muted)]">
                打开网页，就拥有专属隐秘身份
              </div>
            </div>
            <Badge tone="warm">无需账号</Badge>
          </CardHeader>
          <CardBody className="pt-3 text-sm leading-7 text-zinc-800 dark:text-zinc-200">
            不需要手机号，也不用绑定社交账号。打开网页的瞬间，你就拥有了一个专属的隐秘身份。畅所欲言，不留痕迹。
          </CardBody>
        </Card>
        <Card>
          <CardHeader className="items-center">
            <div className="space-y-1">
              <div className="text-sm font-semibold">悄悄话，只对你说</div>
              <div className="text-xs text-[color:var(--muted)]">匿名私信，安全距离</div>
            </div>
            <Badge tone="cool">小纸条</Badge>
          </CardHeader>
          <CardBody className="pt-3 text-sm leading-7 text-zinc-800 dark:text-zinc-200">
            在帖子中遇见共鸣？你可以直接给楼主递一张「小纸条」。完全匿名的私信通道，让两颗心在安全的距离下交流。
          </CardBody>
        </Card>
      </section>

      {/* 使用说明 */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-[750] tracking-tight [font-family:var(--font-noto-serif-sc)]">
            使用说明
          </h2>
          <div className="text-sm text-[color:var(--muted)]">How it works · 简版 Q&A</div>
        </div>

        <Card>
          <CardBody className="pt-5 space-y-4">
            <div className="space-y-2">
              <div className="text-sm font-semibold">
                Q：我没有账号，下次来还能找到我的帖子和私信吗？
              </div>
              <div className="text-sm leading-7 text-[color:var(--muted)]">
                A：当然可以。只要你不清除浏览器的缓存，这台设备就是你唯一的「钥匙」。你的帖子、收件箱和聊天记录都会一直在这里等你。
              </div>
            </div>
            <Divider />
            <div className="space-y-2">
              <div className="text-sm font-semibold">Q：别人能查到我是谁吗？</div>
              <div className="text-sm leading-7 text-[color:var(--muted)]">
                A：不能。你的身份在系统中是一串无法被反向破解的乱码。在树洞里，你只是一种情绪，而不是一个名字。
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* 底部呼唤 */}
      <section className="pb-2">
        <Card className="shadow-[var(--shadow-soft)]">
          <CardBody className="py-10 text-center space-y-4">
            <div className="text-sm text-[color:var(--muted)]">
              有些话，不足为外人道，但总需要一个出口。
            </div>
            <div className="flex justify-center">
              <Link href="/new">
                <Button className="w-72">写下我的第一张字条</Button>
              </Link>
            </div>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
