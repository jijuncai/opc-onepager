// ⬇️ LIVE-BUILD 步骤 2:落地页(Landing)
// 课上跟着 Claude Code 把这里建成:Hero 一句话定位 + 三个卖点 + CTA,
// 最后在下面放 <LeadForm/>(步骤 3)。完成版见 final 分支。
export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      <p className="text-sm uppercase tracking-widest text-amber mb-4">One-Person Company</p>
      <h1 className="text-4xl sm:text-5xl font-bold leading-tight">你的一人公司落地页</h1>
      <p className="text-lg text-ink/70 mt-5 leading-relaxed">跟着课程,一步步把它建出来。</p>

      {/* TODO 步骤 2:把标题换成你的「一句话定位」,加三个卖点卡片 + 行动按钮(CTA) */}
      {/* TODO 步骤 3:在这里放 <LeadForm />(姓名 + 邮箱留资表单) */}

      <p className="text-xs text-ink/40 mt-12">
        starter 分支 · 按「实操手册」一步步搭建 · 卡住了看 final 分支
      </p>
    </main>
  );
}
