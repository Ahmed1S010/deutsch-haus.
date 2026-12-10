-- دويتش هاوس: حفظ التقدم أونلاين (الصقه كله في SQL Editor ودوس Run)
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.dh_progress (
  username   text primary key,
  pass_hash  text not null,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.dh_progress enable row level security;
-- مفيش policies: محدش يقدر يقرا الجدول مباشرة، الوصول بس من الدالتين تحت
revoke all on public.dh_progress from anon, authenticated;

create or replace function public.dh_load(p_user text, p_pass text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare r public.dh_progress;
begin
  select * into r from public.dh_progress where username = lower(trim(p_user));
  if not found then return jsonb_build_object('exists', false); end if;
  if r.pass_hash <> extensions.crypt(p_pass, r.pass_hash) then
    raise exception 'wrong_password';
  end if;
  return jsonb_build_object('exists', true, 'data', r.data, 'updated_at', r.updated_at);
end $$;

create or replace function public.dh_save(p_user text, p_pass text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare u text := lower(trim(p_user)); r public.dh_progress;
begin
  if u !~ '^[a-z0-9_.-]{3,40}$' then raise exception 'bad_username'; end if;
  if length(p_pass) < 6 then raise exception 'short_password'; end if;
  if pg_column_size(p_data) > 2000000 then raise exception 'too_big'; end if;
  select * into r from public.dh_progress where username = u;
  if not found then
    insert into public.dh_progress(username, pass_hash, data)
    values (u, extensions.crypt(p_pass, extensions.gen_salt('bf', 8)), p_data);
  else
    if r.pass_hash <> extensions.crypt(p_pass, r.pass_hash) then
      raise exception 'wrong_password';
    end if;
    update public.dh_progress set data = p_data, updated_at = now() where username = u;
  end if;
  return jsonb_build_object('ok', true, 'updated_at', now());
end $$;

revoke all on function public.dh_load(text, text) from public;
revoke all on function public.dh_save(text, text, jsonb) from public;
grant execute on function public.dh_load(text, text) to anon, authenticated;
grant execute on function public.dh_save(text, text, jsonb) to anon, authenticated;
