export function getOrCreateAnonId() {
  if (typeof window === "undefined") return null;
  const key = "anon_id_v1";

  const randomId = () => {
    // 优先用标准 UUID
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const c: any = globalThis.crypto;
    if (c?.randomUUID) return c.randomUUID();
    if (c?.getRandomValues) {
      // 简易 uuid v4 生成（够 demo 用）
      const bytes = new Uint8Array(16);
      c.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0"));
      return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex
        .slice(6, 8)
        .join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
    }
    // 最后兜底
    return `anon_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  };

  try {
    let v = localStorage.getItem(key);
    if (!v) {
      v = randomId();
      localStorage.setItem(key, v);
    }
    return v;
  } catch {
    // 某些隐私模式 / WebView 可能禁用 localStorage
    return randomId();
  }
}

export async function anonFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const anonId = getOrCreateAnonId();
  const headers = new Headers(init.headers);
  if (anonId) headers.set("x-anon-id", anonId);
  return fetch(input, { ...init, headers });
}
