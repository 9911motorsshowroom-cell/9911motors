-- 9911 Motors: Row Level Security policies
-- Public (anon + authenticated) can read all vehicles & images.
-- Only authenticated users (admins) can insert/update/delete.
-- Admin accounts must be created manually in the Supabase dashboard
-- (Authentication > Users) — public sign-up is not used by this app.

alter table public.vehicles enable row level security;
alter table public.vehicle_images enable row level security;

-- Vehicles: read access for everyone
drop policy if exists "Public can view vehicles" on public.vehicles;
create policy "Public can view vehicles"
  on public.vehicles
  for select
  to anon, authenticated
  using (true);

-- Vehicles: write access for authenticated admins only
drop policy if exists "Admins can insert vehicles" on public.vehicles;
create policy "Admins can insert vehicles"
  on public.vehicles
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admins can update vehicles" on public.vehicles;
create policy "Admins can update vehicles"
  on public.vehicles
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can delete vehicles" on public.vehicles;
create policy "Admins can delete vehicles"
  on public.vehicles
  for delete
  to authenticated
  using (true);

-- Vehicle images: read access for everyone
drop policy if exists "Public can view vehicle images" on public.vehicle_images;
create policy "Public can view vehicle images"
  on public.vehicle_images
  for select
  to anon, authenticated
  using (true);

-- Vehicle images: write access for authenticated admins only
drop policy if exists "Admins can insert vehicle images" on public.vehicle_images;
create policy "Admins can insert vehicle images"
  on public.vehicle_images
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admins can update vehicle images" on public.vehicle_images;
create policy "Admins can update vehicle images"
  on public.vehicle_images
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can delete vehicle images" on public.vehicle_images;
create policy "Admins can delete vehicle images"
  on public.vehicle_images
  for delete
  to authenticated
  using (true);
