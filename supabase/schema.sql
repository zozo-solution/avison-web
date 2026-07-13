-- ============ Avison Real Estate schema (zozo-apps project) ============
create extension if not exists pgcrypto;

create table if not exists avison_admins ( email text primary key, created_at timestamptz default now() );

create table if not exists avison_agents (
  id uuid primary key default gen_random_uuid(),
  name text not null, title text, email text, phone text,
  photo_url text, bio text, socials jsonb default '{}'::jsonb,
  sort int default 0, created_at timestamptz default now()
);

create table if not exists avison_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null, city text default 'Prishtina', country text default 'Kosovo',
  slug text unique, latitude double precision, longitude double precision,
  created_at timestamptz default now()
);

create table if not exists avison_categories (
  id uuid primary key default gen_random_uuid(),
  name_en text not null, name_sq text, slug text unique, property_type text,
  created_at timestamptz default now()
);

create table if not exists avison_properties (
  id uuid primary key default gen_random_uuid(),
  title_en text not null, title_sq text, slug text unique not null,
  description_en text, description_sq text,
  price numeric, currency text default 'EUR',
  property_type text not null default 'apartment',
  listing_type text not null default 'sale',
  bedrooms int, bathrooms int, parking int,
  area_m2 numeric, lot_size_m2 numeric, year_built int, energy_class text,
  furnished boolean,
  address text, neighborhood text, city text default 'Prishtina', country text default 'Kosovo',
  latitude double precision, longitude double precision,
  features text[] default '{}', amenities text[] default '{}',
  images jsonb default '[]'::jsonb, cover_image text,
  status text not null default 'available',      -- available | sold | rented | draft
  published boolean not null default true,
  featured boolean not null default false,
  agent_id uuid references avison_agents(id) on delete set null,
  source_url text, views int default 0,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
create index if not exists avison_props_pub_idx on avison_properties(published, status);
create index if not exists avison_props_type_idx on avison_properties(property_type, listing_type);
create index if not exists avison_props_feat_idx on avison_properties(featured) where featured;

create table if not exists avison_testimonials (
  id uuid primary key default gen_random_uuid(),
  author text not null, role text, content text not null, rating int default 5,
  photo_url text, sort int default 0, created_at timestamptz default now()
);

create table if not exists avison_inquiries (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references avison_properties(id) on delete set null,
  name text not null, email text, phone text, message text,
  created_at timestamptz default now()
);

-- updated_at trigger
create or replace function avison_touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists avison_props_touch on avison_properties;
create trigger avison_props_touch before update on avison_properties
  for each row execute function avison_touch();

-- admin check
create or replace function avison_is_admin() returns boolean language sql stable
  security definer set search_path = public as $$
  select exists (select 1 from avison_admins where email = (auth.jwt() ->> 'email'));
$$;

-- ---------- RLS ----------
alter table avison_admins       enable row level security;
alter table avison_agents       enable row level security;
alter table avison_locations    enable row level security;
alter table avison_categories   enable row level security;
alter table avison_properties   enable row level security;
alter table avison_testimonials enable row level security;
alter table avison_inquiries    enable row level security;

-- public read
drop policy if exists r_props on avison_properties;
create policy r_props on avison_properties for select using (published = true or avison_is_admin());
drop policy if exists r_agents on avison_agents;
create policy r_agents on avison_agents for select using (true);
drop policy if exists r_loc on avison_locations;
create policy r_loc on avison_locations for select using (true);
drop policy if exists r_cat on avison_categories;
create policy r_cat on avison_categories for select using (true);
drop policy if exists r_test on avison_testimonials;
create policy r_test on avison_testimonials for select using (true);

-- inquiries: anyone can submit, only admin can read
drop policy if exists i_inq on avison_inquiries;
create policy i_inq on avison_inquiries for insert with check (true);
drop policy if exists r_inq on avison_inquiries;
create policy r_inq on avison_inquiries for select using (avison_is_admin());

-- admin write on all content tables
do $$ declare t text;
begin
  foreach t in array array['avison_properties','avison_agents','avison_locations','avison_categories','avison_testimonials'] loop
    execute format('drop policy if exists w_%1$s on %1$s', t);
    execute format('create policy w_%1$s on %1$s for all using (avison_is_admin()) with check (avison_is_admin())', t);
  end loop;
end $$;

drop policy if exists r_admins on avison_admins;
create policy r_admins on avison_admins for select using (avison_is_admin());

-- seed admin allowlist
insert into avison_admins(email) values ('endritti95@gmail.com'), ('avisonrealestate@gmail.com')
  on conflict do nothing;
