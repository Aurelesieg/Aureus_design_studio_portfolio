-- Enable RLS
ALTER DATABASE postgres SET "app.settings.jwt_secret" TO 'your-jwt-secret';

-- Tables
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  visible BOOLEAN DEFAULT TRUE,
  content JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  client TEXT,
  category TEXT,
  year INTEGER,
  caption TEXT,
  cover TEXT,
  gallery JSONB DEFAULT '[]',
  description TEXT,
  partner TEXT,
  published BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tab TEXT NOT NULL,
  name TEXT NOT NULL,
  price_label TEXT DEFAULT 'On request',
  order_index INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  order_index INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  author TEXT,
  role TEXT,
  photo TEXT,
  published BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  period TEXT,
  description TEXT,
  features JSONB DEFAULT '[]',
  badge TEXT,
  published BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT,
  read_time TEXT,
  date TEXT,
  cover TEXT,
  excerpt TEXT,
  content TEXT,
  published BOOLEAN DEFAULT FALSE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path TEXT UNIQUE NOT NULL,
  alt TEXT,
  width INTEGER,
  height INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT,
  last_name TEXT,
  email TEXT NOT NULL,
  company TEXT,
  budget TEXT,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read sections" ON sections FOR SELECT USING (visible = true);
CREATE POLICY "Public read published projects" ON projects FOR SELECT USING (published = true);
CREATE POLICY "Public read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (true);
CREATE POLICY "Public read published testimonials" ON testimonials FOR SELECT USING (published = true);
CREATE POLICY "Public read published plans" ON plans FOR SELECT USING (published = true);
CREATE POLICY "Public read published posts" ON posts FOR SELECT USING (published = true);
CREATE POLICY "Public read media" ON media FOR SELECT USING (true);

-- Admin write policies (auth required)
CREATE POLICY "Admin write site_settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write sections" ON sections FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write projects" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write services" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write faqs" ON faqs FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write plans" ON plans FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write posts" ON posts FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin write media" ON media FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin read leads" ON leads FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public insert leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read subscribers" ON subscribers FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Public insert subscribers" ON subscribers FOR INSERT WITH CHECK (true);

-- Insert starting data
INSERT INTO sections (key, type, order_index, visible, content) VALUES
('hero', 'hero', 1, true, '{"eyebrow":"AURELE SIEGFRIED · SINCE 2011","title":"Brands built on *structure*. Design made to *last*.","subtitle":"Brand strategy, identity, and digital systems for structured SMEs across West Africa.","primary":{"label":"Start a project","href":"#contact"},"secondary":{"label":"View work","href":"#work"},"chips":[{"icon":"dot","label":"Studio","href":"#"},{"icon":"grid","label":"Work","href":"#work"},{"icon":"sparkle","label":"Services","href":"#services"},{"icon":"diamond","label":"Why us","href":"#why-us"},{"icon":"mail","label":"Contact","href":"#contact"}]}'),
('stats', 'stats', 2, true, '{"eyebrow":"AT A GLANCE","title":"Clarity in every detail.","subtitle":"A focused design practice built around thoughtful strategy and lasting systems.","cards":[{"value":"2011","label":"A considered practice","description":"Independent design work shaped by more than a decade of curiosity and craft.","bar":{"segments":10,"filled":10}},{"value":"03","label":"Connected disciplines","description":"Strategy, identity, and digital design working together as one system.","bar":{"segments":10,"filled":8},"rows":[{"name":"Strategy","value":"01"},{"name":"Identity","value":"02"},{"name":"Digital","value":"03"}]},{"value":"1:1","label":"Direct collaboration","description":"A close partnership from the first conversation through final delivery.","bar":{"segments":10,"filled":7}}]}'),
('work', 'work', 3, true, '{"eyebrow":"SELECTED WORK","title":"Built with intention.","subtitle":"A selection of identity and digital projects. More case studies are on the way.","items":[{"client":"Vista Bank","type":"","slug":"vista-bank"},{"client":"Oscar Motors","type":"","slug":"oscar-motors"},{"client":"Mémorial Thomas Sankara","type":"","slug":"memorial-thomas-sankara"}],"allButton":{"label":"All case studies","href":"#work"}}'),
('services', 'services', 4, true, '{"eyebrow":"SERVICES","title":"A clear path from idea to identity.","subtitle":"Thoughtful services for brands ready to move forward.","tabs":[{"id":"identity","label":"Identity","lines":[{"name":"Brand identity","price":"On request"},{"name":"Visual direction","price":"On request"},{"name":"Brand guidelines","price":"On request"}]},{"id":"strategy","label":"Strategy","lines":[{"name":"Brand strategy","price":"On request"},{"name":"Positioning","price":"On request"}]},{"id":"digital","label":"Digital","lines":[{"name":"Website design","price":"On request"},{"name":"Digital systems","price":"On request"}]}],"phone":{"eyebrow":"IDENTITY · PROPOSAL","title":"Built on structure.","swatches":[{"name":"Mountain Meadow","role":"primary","token":"accent"},{"name":"Dark Green","role":"base","token":"bg"},{"name":"Anti-Flash White","role":"text","token":"text"},{"name":"Bangladesh Green","role":"secondary","token":"accent-secondary"}],"type":"TYPE · FRAUNCES / GEIST"},"cta":{"label":"Start a project","href":"#contact"}}'),
('whyUs', 'whyUs', 5, true, '{"eyebrow":"WHY AUREUS","title":"One studio for *strategy*, identity, and *launch*.","subtitle":"Brand, web, and digital systems built together — no hand-offs between three vendors.","cards":[{"type":"disciplines","label":"ALL UNDER ONE ROOF","chips":["Identity","Web","Strategy","Print","Digital"],"description":"Strategy, identity, and digital design working together as one system."},{"type":"clients","label":"TRUSTED BY","clients":["Vista Bank","Oscar Motors","SpartanBet","BBDA","Mémorial Thomas Sankara","SOPAMIB","Gallery Zaaka"]}]}'),
('howItWorks', 'howItWorks', 6, true, '{"eyebrow":"HOW IT WORKS","title":"Working together is *simple*.","subtitle":"Three steps from first conversation to launch.","steps":[{"number":1,"title":"Discovery call","description":"A conversation to understand your brand, your market, and your goals.","image":""},{"number":2,"title":"Strategy & direction","description":"A clear roadmap: positioning, identity direction, and deliverables — agreed before any design.","image":""},{"number":3,"title":"Build & launch","description":"Identity, site, and systems delivered together. Ongoing support after launch.","image":""}]}'),
('sideBySide', 'sideBySide', 7, true, '{"eyebrow":"SIDE BY SIDE","title":"What you get by choosing *Aureus*.","left":{"title":"Aureus studio","items":["One senior designer holding the whole picture","Strategy, identity, and digital systems in one engagement","Direct collaboration from first call to launch","Fixed scope, clear timelines, no annual lock-in","Work shaped for West African markets and global standards"]},"right":{"title":"Traditional agency","items":["Layers of account managers between you and the work","Three vendors stitched together with weekly status decks","Mood-boards before metrics; outcomes assumed, not tracked","Annual contracts, change-order fees, slow turnarounds","Hand-off and goodbye on launch day"]}}'),
('faq', 'faq', 8, true, '{"eyebrow":"FAQ","title":"Frequently asked *questions*.","subtitle":"Quick answers — about scope, timelines, and how we actually work.","items":[{"question":"How fast can we start?","answer":"Most projects begin within 2–3 weeks of the first call. We agree on scope, timeline, and deliverables before any design."},{"question":"Do you work with non-tech brands?","answer":"Yes. Identity, print, and positioning for SMEs across retail, finance, culture, and public institutions."},{"question":"What\'s included in a brand identity project?","answer":"Strategy, logo, visual system, guidelines, and the digital touchpoints you need — site, social, or print."},{"question":"Can we pause or cancel a project?","answer":"Projects are fixed-scope. If priorities shift, we renegotiate deliverables before continuing."},{"question":"Do you work in French?","answer":"Yes. I work in English and French. The site is in English; French content can be added later."}]}'),
('journal', 'journal', 9, true, '{"eyebrow":"JOURNAL","title":"Notes on *design* and *strategy*.","subtitle":"Field notes from inside the studio — no listicles, no SEO bait.","posts":[]}'),
('contact', 'contact', 10, true, '{"eyebrow":"CONTACT","title":"Let\'s build something *lasting*.","image":"","fields":[{"name":"firstName","label":"First name","type":"text"},{"name":"lastName","label":"Last name","type":"text"},{"name":"email","label":"Email","type":"email"},{"name":"company","label":"Company","type":"text"},{"name":"budget","label":"Budget","type":"select","options":["Under $5k","$5k–$15k","$15k–$30k","Over $30k"]},{"name":"message","label":"Message","type":"textarea"}],"button":"Send message","note":"I reply within 48 hours."}'),
('footer', 'footer', 11, true, '{"description":"Brand strategy, identity, and digital systems for structured SMEs across West Africa.","columns":[{"title":"Work","links":[{"label":"Selected work","href":"#work"}]},{"title":"Services","links":[{"label":"Identity","href":"#services"},{"label":"Web","href":"#services"},{"label":"Strategy","href":"#services"}]},{"title":"Studio","links":[{"label":"Why us","href":"#why-us"},{"label":"How it works","href":"#how-it-works"}]},{"title":"Contact","links":[{"label":"Start a project","href":"#contact"}]}],"email":"bonjour@aurelesieg.com","socials":[]}');

INSERT INTO site_settings (key, value) VALUES
('name', '"Aurele Siegfried"'),
('studio', '"Aureus Design Studio"'),
('logoLetter', '"A"'),
('email', '"bonjour@aurelesieg.com"'),
('whatsapp', '""'),
('location', '"Abuja"');
