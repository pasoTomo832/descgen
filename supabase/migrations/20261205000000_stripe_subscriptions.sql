create table if not exists public.subscriptions (
  user_id uuid references auth.users (id) on delete set null,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text not null default 'incomplete',
  updated_at timestamptz not null default now()
);

alter table public.subscriptions
  add column if not exists current_period_end timestamptz;

create unique index if not exists subscriptions_stripe_subscription_id_key
  on public.subscriptions (stripe_subscription_id);

alter table public.subscriptions enable row level security;

grant select, insert, update on table public.subscriptions to service_role;
