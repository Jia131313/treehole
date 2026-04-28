import { NextResponse } from "next/server";
import { clearAdminCookie } from "@/lib/adminSession";

export async function POST() {
  clearAdminCookie();
  return NextResponse.json({ ok: true });
}

