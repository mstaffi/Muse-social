alter table bookings
  add column if not exists estimated_total_cents integer;

alter table bookings
  add column if not exists notify_emailed boolean not null default false;
