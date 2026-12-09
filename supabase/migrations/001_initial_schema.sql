-- Aureus Design Studio initial schema
-- Public visitors can read published content. Authenticated owners can manage their rows.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  section_key text not null unique,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author text not null,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  filename text not null,
  mime_type text,
  alt_text text not null default '',
  metadata jsonb not null default '{}'::jsonb,
  owner uuid references auth.users(id) on delete set null,
  is_published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  budget text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  owner uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  is_confirmed boolean not null default false,
  owner uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Enforce row-level security for every application table.
do $$
declare
  table_name text;
begin
  foreach table_name in array array['site_settings', 'sections', 'projects', 'services', 'faqs', 'testimonials', 'plans', 'posts', 'media', 'leads', 'subscribers'] loop
    execute format('alter table public.%I enable row level security', table_name);
  end loop;
end;
$$;

-- Published content is readable without authentication; mutations are limited to the row owner.
create policy "Public can read published site settings" on public.site_settings for select using (is_published);
create policy "Owners manage site settings" on public.site_settings for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published sections" on public.sections for select using (is_published);
create policy "Owners manage sections" on public.sections for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published projects" on public.projects for select using (is_published);
create policy "Owners manage projects" on public.projects for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published services" on public.services for select using (is_published);
create policy "Owners manage services" on public.services for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published faqs" on public.faqs for select using (is_published);
create policy "Owners manage faqs" on public.faqs for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published testimonials" on public.testimonials for select using (is_published);
create policy "Owners manage testimonials" on public.testimonials for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published plans" on public.plans for select using (is_published);
create policy "Owners manage plans" on public.plans for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published posts" on public.posts for select using (is_published);
create policy "Owners manage posts" on public.posts for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Public can read published media metadata" on public.media for select using (is_published);
create policy "Owners manage media metadata" on public.media for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Owners manage leads" on public.leads for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "Owners manage subscribers" on public.subscribers for all to authenticated using (auth.uid() = owner) with check (auth.uid() = owner);

-- Keep modification timestamps current.
do $$
declare
  table_name text;
begin
  foreach table_name in array array['site_settings', 'sections', 'projects', 'services', 'faqs', 'testimonials', 'plans', 'posts', 'media', 'leads', 'subscribers'] loop
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()', table_name, table_name);
  end loop;
end;
$$;

-- Public media URLs; authenticated users may manage only their own uploaded objects.
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = excluded.public;

create policy "Public can view media objects" on storage.objects for select using (bucket_id = 'media');
create policy "Owners upload media objects" on storage.objects for insert to authenticated with check (bucket_id = 'media' and owner = auth.uid()::text);
create policy "Owners update media objects" on storage.objects for update to authenticated using (bucket_id = 'media' and owner = auth.uid()::text) with check (bucket_id = 'media' and owner = auth.uid()::text);
create policy "Owners delete media objects" on storage.objects for delete to authenticated using (bucket_id = 'media' and owner = auth.uid()::text);

-- Seed initial content from content/starting.json. The journal starts empty.
insert into public.site_settings (key, value, is_published)
values ('settings', '{"name":"Aurele Siegfried","studio":"Aureus Design Studio","logoLetter":"A","email":"bonjour@aurelesieg.com","whatsapp":"","location":"Abuja"}'::jsonb, true)
on conflict (key) do nothing;

insert into public.sections (section_key, content, is_published, sort_order) values
('nav', '[{"label":"Work","href":"#work"},{"label":"Services","href":"#services"},{"label":"Why us","href":"#why-us"},{"label":"Contact","href":"#contact"}]'::jsonb, true, 0),
('hero', '{"eyebrow":"AURELE SIEGFRIED · SINCE 2011","title":"Brands built on *structure*. Design made to *last*.","subtitle":"Brand strategy, identity, and digital systems for structured SMEs across West Africa.","primary":{"label":"Start a project","href":"#contact"},"secondary":{"label":"View work","href":"#work"},"chips":[{"icon":"dot","label":"Studio","href":"#"},{"icon":"grid","label":"Work","href":"#work"},{"icon":"sparkle","label":"Services","href":"#services"},{"icon":"diamond","label":"Why us","href":"#why-us"},{"icon":"mail","label":"Contact","href":"#contact"}]}'::jsonb, true, 1),
('stats', '{"eyebrow":"AT A GLANCE","title":"Clarity in every detail.","subtitle":"A focused design practice built around thoughtful strategy and lasting systems.","cards":[{"value":"2011","label":"A considered practice","description":"Independent design work shaped by more than a decade of curiosity and craft.","bar":{"segments":12,"filled":12}},{"value":"03","label":"Connected disciplines","description":"Strategy, identity, and digital design working together as one system.","bar":{"segments":12,"filled":9},"rows":[{"name":"Strategy","value":"01"},{"name":"Identity","value":"02"},{"name":"Digital","value":"03"}]},{"value":"1:1","label":"Direct collaboration","description":"A close partnership from the first conversation through final delivery.","bar":{"segments":12,"filled":10}}]}'::jsonb, true, 2),
('work', '{"eyebrow":"SELECTED WORK","title":"Built with intention.","subtitle":"A selection of identity and digital projects. More case studies are on the way.","items":[{"client":"Selected project 01","type":"","slug":"selected-project-01"},{"client":"Selected project 02","type":"","slug":"selected-project-02"},{"client":"Selected project 03","type":"","slug":"selected-project-03"}],"allButton":{"label":"All case studies","href":"#work"}}'::jsonb, true, 3),
('services', '{"eyebrow":"SERVICES","title":"A clear path from idea to identity.","subtitle":"Thoughtful services for brands ready to move forward.","tabs":[{"id":"identity","label":"Identity","lines":[{"name":"Brand identity","price":"On request"},{"name":"Visual direction","price":"On request"},{"name":"Brand guidelines","price":"On request"}]},{"id":"strategy","label":"Strategy","lines":[{"name":"Brand strategy","price":"On request"},{"name":"Positioning","price":"On request"},{"name":"Naming","price":"On request"}]},{"id":"digital","label":"Digital","lines":[{"name":"Website design","price":"On request"},{"name":"Digital systems","price":"On request"},{"name":"Art direction","price":"On request"}]}],"phone":{"eyebrow":"IDENTITY · PROPOSAL","title":"Built on structure.","swatches":[{"name":"Mountain Meadow","role":"primary","token":"accent"},{"name":"Dark Green","role":"base","token":"bg"},{"name":"Anti-Flash White","role":"text","token":"text"},{"name":"Bangladesh Green","role":"secondary","token":"accent-secondary"}],"type":"TYPE · FRAUNCES / GEIST"},"cta":{"label":"Start a project","href":"#contact"}}'::jsonb, true, 4),
('whyUs', '{"eyebrow":"WHY AUREUS","title":"Everything connected, under one roof.","subtitle":"One thoughtful partner to bring every part of your brand into focus.","cards":[{"type":"disciplines","label":"ALL UNDER ONE ROOF","chips":["Identity","Web","Strategy","Print","Digital"],"description":"A joined-up approach across strategy, design, and digital—built to make your brand work as one."},{"type":"clients","label":"TRUSTED BY","clients":["Vista Bank","Oscar Motors","SpartanBet","BBDA","Mémorial Thomas Sankara","SOPAMIB","Gallery Zaaka"]}]}'::jsonb, true, 5),
('howItWorks', '{"eyebrow":"HOW IT WORKS","title":"A clear process. A considered outcome.","subtitle":"From the first conversation to a system ready for the real world.","steps":[{"number":1,"title":"Discover","description":"We get to know your ambitions, audience, and the opportunity ahead.","image":""},{"number":2,"title":"Design","description":"We turn the strategy into a distinctive identity and connected design system.","image":""},{"number":3,"title":"Deliver","description":"You receive a practical set of assets and guidance to put your brand to work.","image":""}]}'::jsonb, true, 6),
('sideBySide', '{"eyebrow":"SIDE BY SIDE","title":"What you get by choosing *Aureus*.","left":{"title":"Aureus studio","items":["Direct access to the designer","Strategy and design in one practice","A considered, tailored process","Clear communication at every stage","A practical system built to last"]},"right":{"title":"Traditional agency","items":["Several layers between you and the work","Separate teams and handoffs","A standardised process","More stakeholders to coordinate","A campaign-first approach"]}}'::jsonb, true, 7),
('faq', '{"eyebrow":"FAQ","title":"Frequently asked *questions*.","subtitle":"Quick answers — about scope, timelines, and how we actually work.","items":[{"question":"Who do you work with?","answer":"I partner with structured SMEs and ambitious teams across West Africa who are ready to build a clearer, more consistent brand."},{"question":"What does a project include?","answer":"Every engagement is shaped around your goals. Depending on the scope, it can include strategy, visual identity, brand guidelines, and digital design."},{"question":"How long does a project take?","answer":"Timelines depend on the scope and the pace of feedback. We agree on a clear schedule together before the work begins."},{"question":"How much do services cost?","answer":"Pricing is based on the needs and scope of each project. Share a little about your goals and I will prepare a considered proposal."},{"question":"How do we get started?","answer":"Send a short note using the contact form. I will reply within 48 hours to learn more about your project and discuss next steps."}]}'::jsonb, true, 8),
('journal', '{"eyebrow":"JOURNAL","title":"Notes on *design* and *strategy*.","subtitle":"Field notes from inside the studio — no listicles, no SEO bait.","posts":[]}'::jsonb, true, 9),
('contact', '{"eyebrow":"CONTACT","title":"Let\u0027s build something *lasting*.","image":"","fields":[{"name":"firstName","label":"First name","type":"text"},{"name":"lastName","label":"Last name","type":"text"},{"name":"email","label":"Email","type":"email"},{"name":"company","label":"Company","type":"text"},{"name":"budget","label":"Budget","type":"select","options":["Under $5k","$5k–$15k","$15k–$30k","Over $30k"]},{"name":"message","label":"Message","type":"textarea"}],"button":"Send message","note":"I reply within 48 hours."}'::jsonb, true, 10),
('footer', '{"description":"Brand strategy, identity, and digital systems for structured SMEs across West Africa.","columns":[{"title":"Work","links":[{"label":"Selected work","href":"#work"}]},{"title":"Services","links":[{"label":"Identity","href":"#services"},{"label":"Web","href":"#services"},{"label":"Strategy","href":"#services"}]},{"title":"Studio","links":[{"label":"Why us","href":"#why-us"},{"label":"How it works","href":"#how-it-works"}]},{"title":"Contact","links":[{"label":"Start a project","href":"#contact"}]}],"email":"bonjour@aurelesieg.com","socials":[]}'::jsonb, true, 11)
on conflict (section_key) do nothing;
