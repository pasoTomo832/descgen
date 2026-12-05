create table public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  template_id text not null check (template_id in ('casual', 'formal', 'seo', 'minimal', 'story')),
  product_name text not null,
  result text not null,
  created_at timestamptz not null default now()
);

create index generations_user_created_at_idx
  on public.generations (user_id, created_at);

alter table public.generations enable row level security;

create policy "Users can read their own generations"
  on public.generations for select to authenticated
  using ((select auth.uid()) = user_id);

revoke all on public.generations from anon, authenticated;
grant select on public.generations to authenticated;

create function public.record_generation(
  p_user_id uuid, p_template_id text, p_product_name text, p_result text
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  is_pro boolean;
begin
  -- Keep concurrent requests from the same account within the monthly allowance.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text, 0));

  select exists (
    select 1 from public.subscriptions
    where user_id = p_user_id and status in ('active', 'trialing')
  ) into is_pro;

  if not is_pro then
    if p_template_id not in ('casual', 'formal') then
      return 'pro_required';
    end if;

    if (select count(*) from public.generations
        where user_id = p_user_id
          and created_at >= pg_catalog.date_trunc('month', now(), 'UTC')) >= 3 then
      return 'limit_reached';
    end if;
  end if;

  insert into public.generations (user_id, template_id, product_name, result)
  values (p_user_id, p_template_id, p_product_name, p_result);

  return 'saved';
end;
$$;

revoke execute on function public.record_generation(uuid, text, text, text) from public, anon, authenticated;
grant execute on function public.record_generation(uuid, text, text, text) to service_role;
