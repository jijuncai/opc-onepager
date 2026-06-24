import { LeadForm } from "@/components/LeadForm";

// ⬇️ LIVE-BUILD 步骤 2:落地页(Landing)
// 把下面的文案换成你自己「一人公司」的定位。这页是给陌生访客看的第一眼。
export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      {/* Hero — 一句话定位 */}
      <p className="text-sm uppercase tracking-widest text-amber mb-4">One-Person Company</p>
      <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
        一个人 + AI,<br />也能跑一家公司。
      </h1>
      <p className="text-lg text-ink/70 mt-5 leading-relaxed">
        我用 AI 做完产品、营销和客服。留个邮箱,第一时间收到我的更新与早鸟名额。
      </p>

      {/* 三个卖点 */}
      <ul className="grid sm:grid-cols-3 gap-4 mt-10">
        {[
          ["⚡ 更快", "AI 把一周的活压成一天"],
          ["💸 更省", "没有团队,也能交付"],
          ["🚀 更自由", "一个人,一家公司"],
        ].map(([t, d]) => (
          <li key={t} className="rounded-lg border border-ink/10 bg-white/50 p-4">
            <p className="font-medium">{t}</p>
            <p className="text-sm text-ink/60 mt-1">{d}</p>
          </li>
        ))}
      </ul>

      {/* 留资 */}
      <div className="mt-12 rounded-xl border border-ink/10 bg-white/60 p-6">
        <h2 className="text-xl font-semibold">抢先了解 · Get early access</h2>
        <p className="text-sm text-ink/60 mt-1 mb-4">留下邮箱,我会第一时间通知你。</p>
        <LeadForm />
      </div>

      <p className="text-xs text-ink/40 mt-10">
        Built in 1 hour with AI · BayAIU OPCS 第 1 节作品
      </p>
    </main>
  );
}
