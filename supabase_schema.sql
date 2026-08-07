-- Extensão necessária para gen_random_uuid()
create extension if not exists pgcrypto;

create table couples (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) not null,
  bride_name text not null,
  groom_name text not null,
  story text,
  cover_photo_url text,
  gallery_urls text[] default '{}',
  event_date timestamptz not null,
  event_location text not null,
  event_address text,
  map_url text,
  message_template text not null,
  created_at timestamptz default now()
);

create table invites (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid references couples(id) on delete cascade not null,
  code text unique not null,
  guest_name text not null,
  type text not null check (type in ('liberal', 'fechado')),
  max_guests int default 1,
  status text not null default 'pendente' check (status in ('pendente','confirmado','recusado')),
  created_at timestamptz default now()
);

create table rsvps (
  id uuid primary key default gen_random_uuid(),
  invite_id uuid references invites(id) on delete cascade not null unique,
  confirmed boolean not null,
  num_guests int not null default 1,
  dietary_notes text,
  message text,
  responded_at timestamptz default now()
);

create index idx_invites_code on invites(code);
create index idx_invites_couple on invites(couple_id);
create index idx_invites_status on invites(status);

create or replace function get_invite_by_code(invite_code text)
returns table (
  id uuid, guest_name text, type text, max_guests int, status text,
  bride_name text, groom_name text, story text, cover_photo_url text,
  gallery_urls text[], event_date timestamptz, event_location text,
  event_address text, map_url text, message_template text
)
language sql security definer as $$
  select i.id, i.guest_name, i.type, i.max_guests, i.status,
         c.bride_name, c.groom_name, c.story, c.cover_photo_url,
         c.gallery_urls, c.event_date, c.event_location,
         c.event_address, c.map_url, c.message_template
  from invites i
  join couples c on c.id = i.couple_id
  where i.code = invite_code;
$$;

create or replace view invite_stats as
select
  couple_id,
  count(*) as total,
  count(*) filter (where status = 'confirmado') as confirmados,
  count(*) filter (where status = 'pendente') as pendentes,
  count(*) filter (where status = 'recusado') as recusados,
  coalesce(sum(r.num_guests) filter (where i.status = 'confirmado'), 0) as total_pessoas_confirmadas
from invites i
left join rsvps r on r.invite_id = i.id
group by couple_id;

alter table couples enable row level security;
alter table invites enable row level security;
alter table rsvps enable row level security;

create policy "couple_owns_data" on couples
  for all using (auth.uid() = auth_user_id);

create policy "couple_manages_own_invites" on invites
  for all using (
    couple_id in (select id from couples where auth_user_id = auth.uid())
  );

create policy "couple_reads_rsvps" on rsvps
  for select using (
    invite_id in (
      select i.id from invites i
      join couples c on c.id = i.couple_id
      where c.auth_user_id = auth.uid()
    )
  );

create policy "anyone_can_insert_rsvp" on rsvps
  for insert with check (true);
