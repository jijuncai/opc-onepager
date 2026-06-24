"use client";

import { useState } from "react";

// ⬇️ LIVE-BUILD 步骤 3:留资表单(前端)
// 收集姓名 + 邮箱,POST 给 /api/lead。
export function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="text-amber font-medium">谢谢!我们会很快联系你 🎉 (Thanks — you&apos;re on the list!)</p>;
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="你的名字 / Name"
        className="border border-ink/15 rounded px-3 py-2"
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="邮箱 / Email"
        className="border border-ink/15 rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="bg-ink text-paper rounded px-4 py-2 font-medium disabled:opacity-50"
      >
        {state === "loading" ? "提交中…" : "免费抢先体验 →"}
      </button>
      {state === "error" && <p className="text-red-600 text-sm">提交失败,请检查邮箱后重试。</p>}
    </form>
  );
}
