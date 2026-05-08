create extension if not exists pgcrypto;

create type public.profile_role as enum ('user', 'creator', 'artist', 'organizer');
create type public.booking_status as enum ('pending', 'confirmed', 'rejected', 'cancelled', 'checked_in');
create type public.notification_type as enum ('booking_created', 'booking_accepted', 'booking_rejected', 'ticket_checked_in');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  username text unique,
  bio text,
  avatar_url text,
  role public.profile_role not null default 'user',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint username_format check (username is null or username ~ '^[a-zA-Z0-9_]{3,24}$')
);

create table public.creator_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  display_name text not null,
  tagline text,
  website text,
  instagram text,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  category text not null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location_text text not null,
  latitude double precision,
  longitude double precision,
  price numeric(10,2) not null default 0 check (price >= 0),
  capacity integer not null check (capacity > 0),
  booked_count integer not null default 0 check (booked_count >= 0 and booked_count <= capacity),
  image_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint event_date_order check (ends_at is null or ends_at > starts_at)
);

create table public.event_likes (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

create table public.event_saves (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (length(trim(body)) > 0 and length(body) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status public.booking_status not null default 'pending',
  booking_code text unique,
  checked_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint one_booking_per_user_event unique (event_id, user_id),
  constraint code_when_confirmed check (status not in ('confirmed', 'checked_in') or booking_code is not null)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  event_id uuid references public.events(id) on delete cascade,
  booking_id uuid references public.bookings(id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index events_published_starts_idx on public.events (is_published, starts_at desc);
create index events_creator_idx on public.events (creator_id, created_at desc);
create index events_search_idx on public.events using gin (to_tsvector('english', title || ' ' || description || ' ' || category || ' ' || location_text));
create index bookings_user_idx on public.bookings (user_id, created_at desc);
create index bookings_event_idx on public.bookings (event_id, status);
create index notifications_user_idx on public.notifications (user_id, created_at desc);
create index comments_event_idx on public.comments (event_id, created_at desc);

create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger creator_profiles_updated_at before update on public.creator_profiles for each row execute function public.set_updated_at();
create trigger events_updated_at before update on public.events for each row execute function public.set_updated_at();
create trigger comments_updated_at before update on public.comments for each row execute function public.set_updated_at();
create trigger bookings_updated_at before update on public.bookings for each row execute function public.set_updated_at();

create or replace function public.generate_booking_code()
returns text
language sql
security definer
set search_path = public
as $$
  select upper(encode(gen_random_bytes(16), 'hex'));
$$;

create or replace function public.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user_profile();

create or replace function public.create_booking_secure(p_event_id uuid)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_event public.events;
  v_booking public.bookings;
begin
  if v_user_id is null then raise exception 'Not authenticated'; end if;

  select * into v_event from public.events where id = p_event_id and is_published = true for update;
  if not found then raise exception 'Event not available'; end if;
  if v_event.creator_id = v_user_id then raise exception 'Creators cannot book their own event'; end if;
  if v_event.booked_count >= v_event.capacity then raise exception 'Event is full'; end if;

  insert into public.bookings (event_id, user_id, status)
  values (p_event_id, v_user_id, 'pending')
  returning * into v_booking;

  update public.events set booked_count = booked_count + 1 where id = p_event_id;

  insert into public.notifications (user_id, actor_id, event_id, booking_id, type, title, body)
  values (v_event.creator_id, v_user_id, p_event_id, v_booking.id, 'booking_created', 'New booking request', 'A guest requested a spot at your event.');

  return v_booking;
exception
  when unique_violation then raise exception 'You already booked this event';
end;
$$;

create or replace function public.update_booking_status_secure(p_booking_id uuid, p_status public.booking_status)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_booking public.bookings;
  v_event public.events;
  v_type public.notification_type;
begin
  if v_user_id is null then raise exception 'Not authenticated'; end if;
  if p_status not in ('confirmed', 'rejected', 'cancelled') then raise exception 'Invalid status transition'; end if;

  select * into v_booking from public.bookings where id = p_booking_id for update;
  if not found then raise exception 'Booking not found'; end if;
  select * into v_event from public.events where id = v_booking.event_id for update;

  if p_status = 'cancelled' then
    if v_booking.user_id <> v_user_id then raise exception 'Only the guest can cancel this booking'; end if;
  elsif v_event.creator_id <> v_user_id then
    raise exception 'Only the event owner can manage this booking';
  end if;

  if v_booking.status in ('checked_in', 'cancelled') then raise exception 'Booking cannot be changed'; end if;

  if p_status in ('rejected', 'cancelled') and v_booking.status in ('pending', 'confirmed') then
    update public.events set booked_count = greatest(booked_count - 1, 0) where id = v_event.id;
  end if;

  update public.bookings
  set status = p_status,
      booking_code = case when p_status = 'confirmed' and booking_code is null then public.generate_booking_code() else booking_code end
  where id = p_booking_id
  returning * into v_booking;

  v_type := case when p_status = 'confirmed' then 'booking_accepted'::public.notification_type else 'booking_rejected'::public.notification_type end;
  if p_status in ('confirmed', 'rejected') then
    insert into public.notifications (user_id, actor_id, event_id, booking_id, type, title, body)
    values (v_booking.user_id, v_user_id, v_event.id, v_booking.id, v_type,
      case when p_status = 'confirmed' then 'Booking confirmed' else 'Booking rejected' end,
      case when p_status = 'confirmed' then 'Your QR ticket is ready.' else 'Your booking request was not accepted.' end);
  end if;

  return v_booking;
end;
$$;

create or replace function public.check_in_booking_secure(p_booking_code text)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_booking public.bookings;
  v_event public.events;
begin
  if v_user_id is null then raise exception 'Not authenticated'; end if;

  select * into v_booking from public.bookings where booking_code = p_booking_code for update;
  if not found then raise exception 'Ticket not found'; end if;
  select * into v_event from public.events where id = v_booking.event_id;
  if v_event.creator_id <> v_user_id then raise exception 'Only the event owner can check in this ticket'; end if;
  if v_booking.status <> 'confirmed' then raise exception 'Ticket is not valid for check-in'; end if;

  update public.bookings
  set status = 'checked_in', checked_in_at = now()
  where id = v_booking.id
  returning * into v_booking;

  insert into public.notifications (user_id, actor_id, event_id, booking_id, type, title, body)
  values (v_booking.user_id, v_user_id, v_event.id, v_booking.id, 'ticket_checked_in', 'Ticket checked in', 'Enjoy the event.');

  return v_booking;
end;
$$;

alter table public.profiles enable row level security;
alter table public.creator_profiles enable row level security;
alter table public.events enable row level security;
alter table public.event_likes enable row level security;
alter table public.event_saves enable row level security;
alter table public.comments enable row level security;
alter table public.bookings enable row level security;
alter table public.notifications enable row level security;

create policy "Profiles are readable" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "Creator profiles are readable" on public.creator_profiles for select using (true);
create policy "Users manage own creator profile" on public.creator_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "Published events readable" on public.events for select using (is_published = true or creator_id = auth.uid());
create policy "Creators insert own events" on public.events for insert with check (creator_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('creator', 'artist', 'organizer')));
create policy "Creators update own events" on public.events for update using (creator_id = auth.uid()) with check (creator_id = auth.uid());
create policy "Creators delete own events" on public.events for delete using (creator_id = auth.uid());

create policy "Likes readable" on public.event_likes for select using (true);
create policy "Users manage own likes" on public.event_likes for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Saves readable by owner" on public.event_saves for select using (user_id = auth.uid());
create policy "Users manage own saves" on public.event_saves for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "Comments readable on visible events" on public.comments for select using (exists (select 1 from public.events e where e.id = event_id and (e.is_published or e.creator_id = auth.uid())));
create policy "Users insert own comments" on public.comments for insert with check (user_id = auth.uid());
create policy "Users update own comments" on public.comments for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Users delete own comments" on public.comments for delete using (user_id = auth.uid());

create policy "Booking parties can read" on public.bookings for select using (user_id = auth.uid() or exists (select 1 from public.events e where e.id = event_id and e.creator_id = auth.uid()));
create policy "Users can create booking via function" on public.bookings for insert with check (user_id = auth.uid());
create policy "Booking owner can cancel only" on public.bookings for update using (user_id = auth.uid()) with check (user_id = auth.uid() and status = 'cancelled');

create policy "Users read own notifications" on public.notifications for select using (user_id = auth.uid());
create policy "Users update own notification read state" on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 2097152, array['image/jpeg','image/png','image/webp']),
  ('event-images', 'event-images', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "Avatar public read" on storage.objects for select using (bucket_id = 'avatars');
create policy "Users upload own avatar" on storage.objects for insert with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Users update own avatar" on storage.objects for update using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]) with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Users delete own avatar" on storage.objects for delete using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Event images public read" on storage.objects for select using (bucket_id = 'event-images');
create policy "Creators upload event images" on storage.objects for insert with check (bucket_id = 'event-images' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Creators update event images" on storage.objects for update using (bucket_id = 'event-images' and auth.uid()::text = (storage.foldername(name))[1]) with check (bucket_id = 'event-images' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Creators delete event images" on storage.objects for delete using (bucket_id = 'event-images' and auth.uid()::text = (storage.foldername(name))[1]);

grant execute on function public.create_booking_secure(uuid) to authenticated;
grant execute on function public.update_booking_status_secure(uuid, public.booking_status) to authenticated;
grant execute on function public.check_in_booking_secure(text) to authenticated;
