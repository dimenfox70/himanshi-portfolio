-- =====================================================================
-- Row Level Security
-- Model: any authenticated user = admin (full access).
-- Anonymous (public site) can read PUBLISHED content and submit leads.
-- =====================================================================

alter table categories       enable row level security;
alter table services         enable row level security;
alter table projects         enable row level security;
alter table project_images   enable row level security;
alter table project_services enable row level security;
alter table testimonials     enable row level security;
alter table skills           enable row level security;
alter table contact_leads    enable row level security;
alter table homepage_content enable row level security;
alter table settings         enable row level security;

-- Helper: authenticated admins get full access on a table
create or replace function _admin_all_policy(tbl regclass) returns void language plpgsql as $$
begin
  execute format(
    'create policy "admin_all" on %s for all to authenticated using (true) with check (true)', tbl);
end; $$;

select _admin_all_policy('categories');
select _admin_all_policy('services');
select _admin_all_policy('projects');
select _admin_all_policy('project_images');
select _admin_all_policy('project_services');
select _admin_all_policy('testimonials');
select _admin_all_policy('skills');
select _admin_all_policy('contact_leads');
select _admin_all_policy('homepage_content');
select _admin_all_policy('settings');

-- Public read access (for the live portfolio site, using the anon key)
create policy "public_read" on categories       for select to anon using (true);
create policy "public_read" on services          for select to anon using (true);
create policy "public_read" on testimonials      for select to anon using (true);
create policy "public_read" on skills            for select to anon using (true);
create policy "public_read" on homepage_content  for select to anon using (true);
create policy "public_read_published" on projects
  for select to anon using (status = 'published');
create policy "public_read_images" on project_images
  for select to anon using (
    exists (select 1 from projects p where p.id = project_id and p.status = 'published')
  );
create policy "public_read_proj_services" on project_services
  for select to anon using (
    exists (select 1 from projects p where p.id = project_id and p.status = 'published')
  );

-- Anyone can submit a contact lead
create policy "public_insert_leads" on contact_leads
  for insert to anon with check (true);
