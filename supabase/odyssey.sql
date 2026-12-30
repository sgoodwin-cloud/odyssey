-- The online copy of the game, in its own schema of a shared Supabase project.
-- Only logins listed in odyssey.players can use it, and each one sees
-- only its own records. There's no way to delete a record from the app.

create schema odyssey;
revoke all on schema odyssey from public;

create table odyssey.players (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

create sequence odyssey.record_seq;

-- data is the record exactly as the device saved it. seq says what order the
-- server received things in, so a device can ask for everything since last time.
create table odyssey.records (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('answers', 'stops', 'seas', 'cards', 'settings')),
  id text not null check (length(id) between 1 and 200),
  data jsonb not null check (jsonb_typeof(data) = 'object' and length(data::text) < 20000),
  seq bigint not null default nextval('odyssey.record_seq'),
  received_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
create unique index records_by_seq on odyssey.records (user_id, seq);

alter table odyssey.players enable row level security;
alter table odyssey.records enable row level security;

create policy "own entry" on odyssey.players for select to authenticated
  using (user_id = (select auth.uid()));

create policy "own records, players only" on odyssey.records for select to authenticated
  using (user_id = (select auth.uid()) and exists (select 1 from odyssey.players));
create policy "add own records, players only" on odyssey.records for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (select 1 from odyssey.players));
create policy "update own records, players only" on odyssey.records for update to authenticated
  using (user_id = (select auth.uid()) and exists (select 1 from odyssey.players))
  with check (user_id = (select auth.uid()) and exists (select 1 from odyssey.players));

-- Whether a record from a device replaces the one already here. The app's own
-- rules for loading a backup are in js/engine/backup.js.
create function odyssey.replaces(kind text, theirs jsonb, mine jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(case kind
    -- An answer or a card choice is final, and so is a finished stop.
    when 'answers' then false
    when 'cards' then false
    when 'stops' then jsonb_typeof(mine -> 'finishedAt') is distinct from 'number'
      and (jsonb_typeof(theirs -> 'finishedAt') = 'number'
        or (theirs ->> 'updatedAt')::numeric > (mine ->> 'updatedAt')::numeric)
    when 'seas' then (theirs ->> 'startedAt')::numeric < (mine ->> 'startedAt')::numeric
    when 'settings' then (theirs ->> 'updatedAt')::numeric > (mine ->> 'updatedAt')::numeric
  end, false)
$$;

-- Takes a device's changes and hands back whatever it doesn't have yet:
--   changes: [{ "kind": "answers", "id": "...", "data": {...} }], each record once
--   after: the cursor from last time, or 0
-- Returns { records, cursor, more }. A change that lost to the copy already here
-- comes back as that copy, so the device can fall into line.
create function odyssey.sync(changes jsonb, after bigint) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare
  me uuid := auth.uid();
  page_size constant integer := 1000;
  answer jsonb;
begin
  if me is null or not exists (select 1 from odyssey.players) then
    raise exception 'This login is not a player' using errcode = '42501';
  end if;
  if jsonb_array_length(changes) > page_size then
    raise exception 'Too many changes at once' using errcode = '22023';
  end if;

  -- One device at a time, so the sequence numbers appear in order and a device
  -- can never skip past a record that is still being saved.
  perform pg_advisory_xact_lock(hashtextextended('odyssey:' || me, 0));

  insert into odyssey.records as r (kind, id, data)
  select c.kind, c.id, c.data from jsonb_to_recordset(changes) as c (kind text, id text, data jsonb)
  on conflict (user_id, kind, id) do update
    set data = excluded.data, seq = nextval('odyssey.record_seq'), received_at = now()
    where odyssey.replaces(r.kind, excluded.data, r.data);

  with page as (
    select r.kind, r.id, r.data, r.seq from odyssey.records r
    where r.user_id = me and r.seq > after order by r.seq limit page_size
  ), sent as (
    select c.kind, c.id, c.data from jsonb_to_recordset(changes) as c (kind text, id text, data jsonb)
  ), wanted as (
    select p.kind, p.id, p.data from page p
    union
    select r.kind, r.id, r.data from odyssey.records r
      join sent s on s.kind = r.kind and s.id = r.id and s.data <> r.data
    where r.user_id = me
  )
  select jsonb_build_object(
    'records', coalesce((select jsonb_agg(jsonb_build_object('kind', w.kind, 'id', w.id, 'data', w.data))
      from wanted w
      where not exists (select 1 from sent s where s.kind = w.kind and s.id = w.id and s.data = w.data)), '[]'),
    'cursor', coalesce((select max(p.seq) from page p), after),
    'more', (select count(*) from page) = page_size
  ) into answer;
  return answer;
end
$$;

-- For writing new questions: every answer, one row each. Not open to the app.
create view odyssey.results with (security_invoker = true) as
select user_id, data ->> 'questionId' as question_id, data ->> 'mode' as mode,
  (data ->> 'correct')::boolean as correct, data ->> 'chosen' as chosen,
  to_timestamp((data ->> 'answeredAt')::numeric / 1000) as answered_at
from odyssey.records where kind = 'answers';

revoke all on all tables in schema odyssey from public, anon, authenticated;
revoke all on all sequences in schema odyssey from public, anon, authenticated;
revoke all on all functions in schema odyssey from public, anon, authenticated;

grant usage on schema odyssey to authenticated;
grant select on odyssey.players, odyssey.records to authenticated;
grant insert (kind, id, data), update (data, seq, received_at) on odyssey.records to authenticated;
grant usage on sequence odyssey.record_seq to authenticated;
grant execute on function odyssey.replaces(text, jsonb, jsonb) to authenticated;
grant execute on function odyssey.sync(jsonb, bigint) to authenticated;
