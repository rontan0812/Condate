-- 帰り道の分かれ道: Supabase の SQL Editor にこのファイルをまるごと貼って Run する

create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  invite_code text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.members (
  household_id uuid not null references public.households(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  slot int not null check (slot in (0, 1)),
  primary key (household_id, user_id),
  unique (household_id, slot),
  unique (user_id)
);

create table if not exists public.docs (
  household_id uuid not null references public.households(id) on delete cascade,
  key text not null check (key in ('house', 'fridge', 'shop', 'days', 'money')),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (household_id, key)
);

alter table public.households enable row level security;
alter table public.members enable row level security;
alter table public.docs enable row level security;

-- 自分がその家の住人か
create or replace function public.is_member(h uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where household_id = h and user_id = auth.uid());
$$;

drop policy if exists "read own household" on public.households;
create policy "read own household" on public.households for select using (public.is_member(id));

drop policy if exists "read own members" on public.members;
create policy "read own members" on public.members for select using (public.is_member(household_id));

drop policy if exists "read docs" on public.docs;
create policy "read docs" on public.docs for select using (public.is_member(household_id));
drop policy if exists "insert docs" on public.docs;
create policy "insert docs" on public.docs for insert with check (public.is_member(household_id));
drop policy if exists "update docs" on public.docs;
create policy "update docs" on public.docs for update using (public.is_member(household_id)) with check (public.is_member(household_id));

-- 新しい家をつくる（つくった人が slot 0）
create or replace function public.create_household() returns json
language plpgsql security definer set search_path = public as $$
declare h uuid; c text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if exists (select 1 from public.members where user_id = auth.uid()) then raise exception 'already in a household'; end if;
  loop
    c := '';
    for i in 1..6 loop
      c := c || substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1);
    end loop;
    exit when not exists (select 1 from public.households where invite_code = c);
  end loop;
  insert into public.households (invite_code) values (c) returning id into h;
  insert into public.members (household_id, user_id, slot) values (h, auth.uid(), 0);
  return json_build_object('household_id', h, 'invite_code', c);
end $$;

-- 招待コードで家に入る（2人目が slot 1）
create or replace function public.join_household(code text) returns json
language plpgsql security definer set search_path = public as $$
declare h uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if exists (select 1 from public.members where user_id = auth.uid()) then raise exception 'already in a household'; end if;
  select id into h from public.households where invite_code = upper(code);
  if h is null then raise exception 'household not found'; end if;
  if (select count(*) from public.members where household_id = h) >= 2 then raise exception 'household is full'; end if;
  insert into public.members (household_id, user_id, slot) values (h, auth.uid(), 1);
  return json_build_object('household_id', h, 'slot', 1, 'invite_code', upper(code));
end $$;

revoke all on function public.create_household() from public, anon;
revoke all on function public.join_household(text) from public, anon;
grant execute on function public.create_household() to authenticated;
grant execute on function public.join_household(text) to authenticated;

-- 相手の変更をすぐ受け取る
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;
