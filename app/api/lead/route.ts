import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// ⬇️ LIVE-BUILD 步骤 4(后端):接收留资 → 写入 Supabase 的 leads 表。
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    name?: unknown;
    email?: unknown;
  };

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";

  // 简单校验:必须是个像样的邮箱
  if (!email || !email.includes("@") || email.length > 200) {
    return NextResponse.json({ error: "请填写有效邮箱" }, { status: 400 });
  }

  const { error } = await getSupabaseAdmin()
    .from("leads")
    .insert({ name: name.slice(0, 120) || null, email });

  if (error) {
    console.error("lead insert failed", error);
    return NextResponse.json({ error: "提交失败,请稍后再试" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
