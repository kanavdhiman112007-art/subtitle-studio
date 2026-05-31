create table if not exists public.app_kv (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_kv enable row level security;

create or replace function public.touch_app_kv_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists app_kv_touch_updated_at on public.app_kv;
create trigger app_kv_touch_updated_at
before update on public.app_kv
for each row
execute function public.touch_app_kv_updated_at();
