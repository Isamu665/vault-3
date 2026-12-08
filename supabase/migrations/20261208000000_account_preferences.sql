create table public.account_preferences (
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  value jsonb not null,
  primary key (user_id, name),
  check (
    (name = 'assistant_consent_v1' and jsonb_typeof(value) = 'boolean')
    or (name = 'rule_50_30_20_config' and jsonb_typeof(value) = 'object'
        and value ? 'categories' and jsonb_typeof(value->'categories') = 'array'
        and octet_length(value::text) <= 16384)
  )
);
alter table public.account_preferences enable row level security;
revoke all on public.account_preferences from public, anon, authenticated;
grant select, insert, update on public.account_preferences to authenticated;
create policy own_preferences on public.account_preferences to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
