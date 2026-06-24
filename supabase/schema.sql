-- ⬇️ LIVE-BUILD 步骤 1:在 Supabase 建一张表存留资。
-- 打开 Supabase → SQL Editor,粘贴运行这段。

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null,
  created_at timestamptz not null default now()
);

-- 打开行级安全(RLS):默认谁都读不到 / 写不了。
-- 我们的后端用 service role key 写入,会绕过 RLS;
-- 这样浏览器里的人拿不到你的留资名单。
alter table public.leads enable row level security;
