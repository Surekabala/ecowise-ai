
-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  eco_points integer not null default 0,
  eco_level integer not null default 1,
  streak_days integer not null default 0,
  last_log_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.profiles to authenticated;
grant select on public.profiles to anon;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "profiles_select_all" on public.profiles for select using (true);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);

-- CARBON RECORDS
create table public.carbon_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  record_date date not null default current_date,
  transport_kg numeric(10,2) not null default 0,
  electricity_kg numeric(10,2) not null default 0,
  food_kg numeric(10,2) not null default 0,
  waste_kg numeric(10,2) not null default 0,
  water_kg numeric(10,2) not null default 0,
  total_kg numeric(10,2) not null default 0,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index carbon_records_user_date_idx on public.carbon_records(user_id, record_date desc);
grant select, insert, update, delete on public.carbon_records to authenticated;
grant all on public.carbon_records to service_role;
alter table public.carbon_records enable row level security;
create policy "records_own" on public.carbon_records for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- GOALS
create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  category text not null default 'overall',
  target_reduction_pct numeric(5,2) not null default 10,
  baseline_kg numeric(10,2) not null default 0,
  target_date date,
  status text not null default 'active',
  created_at timestamptz not null default now()
);
create index goals_user_idx on public.goals(user_id);
grant select, insert, update, delete on public.goals to authenticated;
grant all on public.goals to service_role;
alter table public.goals enable row level security;
create policy "goals_own" on public.goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ACHIEVEMENTS
create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  code text not null,
  title text not null,
  description text,
  icon text default 'award',
  earned_at timestamptz not null default now(),
  unique(user_id, code)
);
create index achievements_user_idx on public.achievements(user_id);
grant select, insert, update, delete on public.achievements to authenticated;
grant all on public.achievements to service_role;
alter table public.achievements enable row level security;
create policy "achievements_own" on public.achievements for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- AI RECOMMENDATIONS
create table public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  generated_at timestamptz not null default now(),
  content jsonb not null
);
create index ai_recs_user_idx on public.ai_recommendations(user_id, generated_at desc);
grant select, insert, update, delete on public.ai_recommendations to authenticated;
grant all on public.ai_recommendations to service_role;
alter table public.ai_recommendations enable row level security;
create policy "ai_recs_own" on public.ai_recommendations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- HANDLE NEW USER TRIGGER
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    split_part(new.email, '@', 1) || '_' || substr(new.id::text, 1, 4)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- UPDATED_AT TRIGGER
create or replace function public.update_updated_at_column()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger update_profiles_updated_at before update on public.profiles
  for each row execute function public.update_updated_at_column();
