alter table public.generations
  add column if not exists features text[],
  add column if not exists keywords text[],
  add column if not exists target_audience text,
  add column if not exists category text,
  add column if not exists tone text;

create or replace function public.record_generation(
  p_user_id uuid, p_template_id text, p_product_name text, p_result text,
  p_features text[], p_keywords text[], p_target_audience text, p_category text, p_tone text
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

  insert into public.generations (
    user_id, template_id, product_name, result, features, keywords, target_audience, category, tone
  ) values (
    p_user_id, p_template_id, p_product_name, p_result,
    p_features, p_keywords, p_target_audience, p_category, p_tone
  );

  return 'saved';
end;
$$;

-- Leave the previous deployment's RPC signature available during the rollout.
create or replace function public.record_generation(
  p_user_id uuid, p_template_id text, p_product_name text, p_result text
)
returns text
language sql
security definer
set search_path = ''
as $$
  select public.record_generation(
    p_user_id, p_template_id, p_product_name, p_result,
    null, null, null, null, null
  );
$$;

revoke execute on function public.record_generation(uuid, text, text, text, text[], text[], text, text, text)
  from public, anon, authenticated;
grant execute on function public.record_generation(uuid, text, text, text, text[], text[], text, text, text)
  to service_role;
