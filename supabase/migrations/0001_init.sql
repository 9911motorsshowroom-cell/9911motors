-- 9911 Motors: initial schema
create extension if not exists "pgcrypto";

-- Enum-like check constraints are used instead of native enums for easy editing via dashboard.

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  brand text not null,
  model text not null,
  trim text,
  price numeric(14, 2) not null default 0,
  currency text not null default 'USD' check (currency in ('USD', 'MNT')),
  year integer not null,
  mileage integer not null default 0,
  color text not null default '',
  engine text not null default '',
  horsepower integer not null default 0,
  transmission text not null default 'automatic'
    check (transmission in ('automatic', 'manual', 'cvt', 'dct')),
  fuel_type text not null default 'petrol'
    check (fuel_type in ('petrol', 'diesel', 'hybrid', 'electric', 'lpg')),
  steering_side text not null default 'left'
    check (steering_side in ('left', 'right')),
  drive_type text not null default 'awd'
    check (drive_type in ('fwd', 'rwd', 'awd', '4wd')),
  country_of_origin text not null default '',
  category text not null default 'available'
    check (category in ('available', 'import')),
  description_en text not null default '',
  description_mn text not null default '',
  is_featured boolean not null default false,
  is_sold boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists vehicles_brand_idx on public.vehicles (brand);
create index if not exists vehicles_model_idx on public.vehicles (model);
create index if not exists vehicles_category_idx on public.vehicles (category);
create index if not exists vehicles_is_featured_idx on public.vehicles (is_featured);
create index if not exists vehicles_is_sold_idx on public.vehicles (is_sold);
create index if not exists vehicles_price_idx on public.vehicles (price);
create index if not exists vehicles_year_idx on public.vehicles (year);
create index if not exists vehicles_mileage_idx on public.vehicles (mileage);
create index if not exists vehicles_created_at_idx on public.vehicles (created_at);

create table if not exists public.vehicle_images (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles (id) on delete cascade,
  url text not null,
  path text not null,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists vehicle_images_vehicle_id_idx on public.vehicle_images (vehicle_id);
create index if not exists vehicle_images_position_idx on public.vehicle_images (position);

-- Keep updated_at fresh
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists vehicles_set_updated_at on public.vehicles;
create trigger vehicles_set_updated_at
  before update on public.vehicles
  for each row
  execute function public.set_updated_at();
