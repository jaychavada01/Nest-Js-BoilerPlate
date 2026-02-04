create extension if not exists "pgcrypto";

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.users
add column password text not null;

drop table "users";
drop table "refresh_tokens";

create table public.refresh_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  token text not null,
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

create index refresh_tokens_user_id_idx on public.refresh_tokens(user_id);
create index refresh_tokens_token_idx on public.refresh_tokens(token);

create table public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references public.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

