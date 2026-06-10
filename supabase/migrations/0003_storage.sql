-- 9911 Motors: storage bucket for vehicle images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'vehicle-images',
  'vehicle-images',
  true,
  10485760, -- 10 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Public read access to vehicle images
drop policy if exists "Public can view vehicle images bucket" on storage.objects;
create policy "Public can view vehicle images bucket"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'vehicle-images');

-- Authenticated admins can upload
drop policy if exists "Admins can upload vehicle images" on storage.objects;
create policy "Admins can upload vehicle images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'vehicle-images');

-- Authenticated admins can update
drop policy if exists "Admins can update vehicle images bucket" on storage.objects;
create policy "Admins can update vehicle images bucket"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'vehicle-images')
  with check (bucket_id = 'vehicle-images');

-- Authenticated admins can delete
drop policy if exists "Admins can delete vehicle images bucket" on storage.objects;
create policy "Admins can delete vehicle images bucket"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'vehicle-images');
