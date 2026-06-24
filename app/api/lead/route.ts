import { NextResponse } from "next/server";

// ⬇️ LIVE-BUILD 步骤 4:后端 API —— 接收留资 → 校验 → 写入 Supabase。
// 课上用 Claude Code 把它建出来;完成版见 final 分支 / 实操手册步骤 4。
export async function POST() {
  // TODO 步骤 4:解析 body(name + email)→ 校验邮箱 →
  //   getSupabaseAdmin().from("leads").insert({ name, email }) → 返回 { ok: true }
  return NextResponse.json({ error: "TODO:步骤 4 后端还没实现" }, { status: 501 });
}
