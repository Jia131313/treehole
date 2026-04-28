export function normalizeText(s: string) {
  return s.replace(/\r\n/g, "\n").trim();
}

export function assertNonEmpty(s: string, maxLen = 2000) {
  const v = normalizeText(s);
  if (!v) throw new Error("内容不能为空");
  if (v.length > maxLen) throw new Error(`内容过长（>${maxLen}）`);
  return v;
}

