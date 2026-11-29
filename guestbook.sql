-- Guestbook for the hidden disc.
-- Run this once in your Supabase project's SQL editor, then put the project URL
-- and the publishable (anon) key into GUESTBOOK at the bottom of script.js.
-- Notes appear on the site as soon as they are signed.

create table public.guestbook (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 200),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

-- Visitors can read every note that is not hidden.
create policy "read approved notes" on public.guestbook
  for select to anon using (approved);

-- Visitors can add a note.
create policy "sign the guestbook" on public.guestbook
  for insert to anon with check (true);

-- Let the public (anon) role use the table at all. It may only fill in the name and the
-- message when signing, so it cannot change anything else about a note.
grant select on public.guestbook to anon;
grant insert (name, message) on public.guestbook to anon;

-- To hide a note: open the guestbook table in Supabase and untick "approved" on that row,
-- or delete the row.
