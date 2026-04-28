import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const COOKIE_NAME = "admin_session_v1";

function base64url(input: ArrayBuffer | Uint8Array | string) {
  const bytes =
    typeof input === "string"
      ? new TextEncoder().encode(input)
      : input instanceof Uint8Array
        ? input
        : new Uint8Array(input);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64urlToBytes(s: string) {
  const padded = s.replaceAll("-", "+").replaceAll("_", "/") + "===".slice((s.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacSign(message: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return base64url(sig);
}

async function safeEqual(a: string, b: string) {
  const ab = new TextEncoder().encode(a);
  const bb = new TextEncoder().encode(b);
  if (ab.length !== bb.length) return false;
  // constant-time compare-ish
  let out = 0;
  for (let i = 0; i < ab.length; i++) out |= ab[i] ^ bb[i];
  return out === 0;
}

export type AdminSessionPayload = {
  iat: number;
  exp: number;
};

export function getAdminEnv() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SECRET ?? process.env.ANON_PEPPER ?? "";
  return { password, secret };
}

export async function createAdminSessionCookie() {
  const { secret } = getAdminEnv();
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = { iat: now, exp: now + 7 * 24 * 3600 };
  const encodedPayload = base64url(JSON.stringify(payload));
  const sig = await hmacSign(encodedPayload, secret);
  return `${encodedPayload}.${sig}`;
}

export async function verifyAdminSessionCookieValue(value: string | undefined | null) {
  if (!value) return null;
  const { secret } = getAdminEnv();
  if (!secret) return null;

  const [encodedPayload, sig] = value.split(".");
  if (!encodedPayload || !sig) return null;
  const expected = await hmacSign(encodedPayload, secret);
  const ok = await safeEqual(sig, expected);
  if (!ok) return null;

  try {
    const json = new TextDecoder().decode(base64urlToBytes(encodedPayload));
    const payload = JSON.parse(json) as AdminSessionPayload;
    if (!payload?.exp) return null;
    if (Math.floor(Date.now() / 1000) > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function isAdminRequest(req: NextRequest) {
  const value = req.cookies.get(COOKIE_NAME)?.value;
  const payload = await verifyAdminSessionCookieValue(value);
  return Boolean(payload);
}

export function setAdminCookie(value: string) {
  cookies().set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 3600,
  });
}

export function clearAdminCookie() {
  cookies().set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
}

