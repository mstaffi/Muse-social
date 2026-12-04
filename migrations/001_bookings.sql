create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'pending',
  package_id text not null,
  event_date date not null,
  event_type text not null,
  venue text not null,
  location text not null,
  duration text not null,
  add_ons jsonb not null default '[]'::jsonb,
  guest_name text not null,
  guest_email text not null,
  guest_phone text not null,
  notes text not null default '',
  quote_amount_cents integer,
  quote_notes text not null default '',
  deposit_amount_cents integer,
  deposit_status text not null default 'none',
  admin_notes text not null default ''
);

create index if not exists bookings_created_at_idx on bookings (created_at desc);
create index if not exists bookings_event_date_idx on bookings (event_date);
create index if not exists bookings_status_idx on bookings (status);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null
);

create table if not exists blocked_dates (
  id uuid primary key default gen_random_uuid(),
  blocked_date date not null unique,
  reason text not null default '',
  created_at timestamptz not null default now()
);
