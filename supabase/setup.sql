-- Run in Supabase SQL Editor for project appdbt3.
-- Keeps existing tbluser rows; adds columns required to link Supabase Auth.
alter table public.tbluser add column if not exists email varchar;
alter table public.tbluser add column if not exists auth_uid uuid unique;
alter table public.tbluser alter column password drop not null;

alter table public.tbluser enable row level security;

-- Users may read only their own linked profile.
drop policy if exists "Users can read own tbluser profile" on public.tbluser;
create policy "Users can read own tbluser profile"
on public.tbluser for select to authenticated
using (auth_uid = (select auth.uid()));

-- Signup client may insert a profile row only linked to its authenticated uid.
drop policy if exists "Users can insert own tbluser profile" on public.tbluser;
create policy "Users can insert own tbluser profile"
on public.tbluser for insert to authenticated
with check (auth_uid = (select auth.uid()));
