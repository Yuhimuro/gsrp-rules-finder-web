-- =====================================================================
-- GSRP Codex — Схема базы данных и хранилища для Supabase
-- Инструкция:
-- 1. Создай бесплатный проект на https://supabase.com
-- 2. Открой SQL Editor -> New query -> вставь этот файл целиком -> Run
-- 3. В Authentication -> Providers -> Email отключи "Confirm email"
-- 4. В Project Settings -> API скопируй Project URL и anon public key
--    и вставь их в файл web/supabase_config.js
-- 5. Зарегистрируйся на сайте под своим ником и выполни в SQL Editor:
--      update public.profiles set is_admin = true where nick_lower = lower('ТВОЙ_НИК');
-- =====================================================================

create extension if not exists pgcrypto;

-- 1. Таблица профилей игроков
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nick text not null,
  nick_lower text not null unique,
  email text,
  faction text not null default 'civilian',
  rank text not null default '',
  is_admin boolean not null default false,
  banned boolean not null default false,
  theme text not null default 'gold',
  favorites jsonb not null default '[]'::jsonb,
  quiz_best jsonb not null default '{}'::jsonb,
  quiz_seen_ids jsonb not null default '[]'::jsonb,
  search_layout text not null default 'classic',
  search_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Таблица заявок на фракцию и звание
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  account_nick text not null,
  unturned_nick text not null,
  faction text not null,
  rank text not null,
  comment text not null default '',
  screenshot_path text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists idx_applications_user_id on public.applications(user_id);
create index if not exists idx_applications_status on public.applications(status);

-- 3. Вспомогательная проверка прав администратора без рекурсии RLS
create or replace function public.is_current_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and is_admin = true
      and banned = false
  );
$$;

-- 4. Автоматическое создание профиля со статусом Гражданский при регистрации
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_nick text;
begin
  v_nick := nullif(trim(coalesce(new.raw_user_meta_data->>'nick', '')), '');
  if v_nick is null then
    v_nick := split_part(coalesce(new.email, 'player'), '@', 1);
  end if;

  insert into public.profiles (id, nick, nick_lower, email, faction, rank, is_admin, banned)
  values (new.id, v_nick, lower(v_nick), new.email, 'civilian', '', false, false)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Защита от самоповышения прав: обычный игрок не может менять is_admin, banned, faction, rank
create or replace function public.prevent_profile_privilege_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_current_admin() then
    new.is_admin := old.is_admin;
    new.banned := old.banned;
    new.faction := old.faction;
    new.rank := old.rank;
  end if;
  new.nick_lower := lower(trim(new.nick));
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_prevent_profile_escalation on public.profiles;
create trigger trg_prevent_profile_escalation
  before update on public.profiles
  for each row execute function public.prevent_profile_privilege_escalation();

-- 6. Удаление аккаунта администратором с каскадным удалением заявок
create or replace function public.admin_delete_user(target_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.is_current_admin() then
    raise exception 'Недостаточно прав администратора';
  end if;
  if target_user_id = auth.uid() then
    raise exception 'Нельзя удалить собственный аккаунт администратора';
  end if;
  delete from auth.users where id = target_user_id;
end;
$$;

revoke all on function public.admin_delete_user(uuid) from public;
grant execute on function public.admin_delete_user(uuid) to authenticated;

-- 7. Политики доступа RLS
alter table public.profiles enable row level security;
alter table public.applications enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_current_admin());

drop policy if exists "profiles_update_own_or_admin" on public.profiles;
create policy "profiles_update_own_or_admin" on public.profiles
  for update using (id = auth.uid() or public.is_current_admin())
  with check (id = auth.uid() or public.is_current_admin());

drop policy if exists "profiles_delete_admin" on public.profiles;
create policy "profiles_delete_admin" on public.profiles
  for delete using (public.is_current_admin() and id <> auth.uid());

drop policy if exists "applications_select_own_or_admin" on public.applications;
create policy "applications_select_own_or_admin" on public.applications
  for select using (user_id = auth.uid() or public.is_current_admin());

drop policy if exists "applications_insert_own" on public.applications;
create policy "applications_insert_own" on public.applications
  for insert with check (
    user_id = auth.uid()
    and status = 'pending'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.banned = false
    )
  );

drop policy if exists "applications_update_admin" on public.applications;
create policy "applications_update_admin" on public.applications
  for update using (public.is_current_admin())
  with check (public.is_current_admin());

drop policy if exists "applications_delete_admin" on public.applications;
create policy "applications_delete_admin" on public.applications
  for delete using (public.is_current_admin());

-- 8. Закрытое хранилище скриншотов заявок
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'application-screenshots',
  'application-screenshots',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

drop policy if exists "screenshots_upload_own" on storage.objects;
create policy "screenshots_upload_own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'application-screenshots'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "screenshots_select_own_or_admin" on storage.objects;
create policy "screenshots_select_own_or_admin" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'application-screenshots'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_current_admin()
    )
  );

drop policy if exists "screenshots_delete_admin" on storage.objects;
create policy "screenshots_delete_admin" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'application-screenshots'
    and public.is_current_admin()
  );

-- 9. После регистрации своего аккаунта на сайте выполни эту строку один раз:
-- update public.profiles set is_admin = true where nick_lower = lower('ТВОЙ_НИК');
