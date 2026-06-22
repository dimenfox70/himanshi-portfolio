-- =====================================================================
-- Storage buckets + policies
-- =====================================================================

insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Public read for both buckets
create policy "public_read_objects" on storage.objects
  for select to anon, authenticated
  using (bucket_id in ('project-images', 'media'));

-- Authenticated admins can write/update/delete
create policy "admin_write_objects" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('project-images', 'media'));

create policy "admin_update_objects" on storage.objects
  for update to authenticated
  using (bucket_id in ('project-images', 'media'));

create policy "admin_delete_objects" on storage.objects
  for delete to authenticated
  using (bucket_id in ('project-images', 'media'));
