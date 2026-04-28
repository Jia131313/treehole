import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 关闭 Next.js 开发工具悬浮按钮（左下角 N）
  devIndicators: false,

  // 允许在本地开发时通过 127.0.0.1 / localhost 访问 dev 资源（HMR 等）
  // @ts-expect-error Next.js dev allowlist（部分版本类型未暴露该字段）
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    // 适配某些远程/代理开发环境（例如 web 预览、工作区代理域名）
    "run-agent-69edb033c2d4d7d9badf8e5e-mofdyf8i.remote-agent.svc.cluster.local",
    "run-agent-69edb033c2d4d7d9badf8e5e-mofdyf8i-preview.agent-sandbox-my-b1-gw.trae.ai",
  ],
};

export default nextConfig;
