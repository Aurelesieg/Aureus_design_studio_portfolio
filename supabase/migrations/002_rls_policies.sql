-- Enable RLS on all tables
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

-- Drop existing policies (idempotent)
DO $$
DECLARE
  tbl text;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['site_settings','sections','projects','services','faqs','testimonials','plans','posts','media','leads','subscribers']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Public read %I" ON %I', tbl, tbl);
    EXECUTE format('DROP POLICY IF EXISTS "Admin write %I" ON %I', tbl, tbl);
  END LOOP;
  -- Specific policies
  EXECUTE 'DROP POLICY IF EXISTS "Public read published projects" ON projects';
  EXECUTE 'DROP POLICY IF EXISTS "Public read published testimonials" ON testimonials';
  EXECUTE 'DROP POLICY IF EXISTS "Public read published plans" ON plans';
  EXECUTE 'DROP POLICY IF EXISTS "Public read published posts" ON posts';
  EXECUTE 'DROP POLICY IF EXISTS "Admin read leads" ON leads';
  EXECUTE 'DROP POLICY IF EXISTS "Public insert leads" ON leads';
  EXECUTE 'DROP POLICY IF EXISTS "Admin read subscribers" ON subscribers';
  EXECUTE 'DROP POLICY IF EXISTS "Public insert subscribers" ON subscribers';
END $$;

-- Public read policies
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read sections" ON sections FOR SELECT USING (visible = true);
CREATE POLICY "Public read published projects" ON projects FOR SELECT USING (published = true);
CREATE POLICY "Public read services" ON services FOR SELECT USING (true);
CREATE POLICY "Public read faqs" ON faqs FOR SELECT USING (true);
CREATE POLICY "Public read published testimonials" ON testimonials FOR SELECT USING (published = true);
CREATE POLICY "Public read published plans" ON plans FOR SELECT USING (published = true);
CREATE POLICY "Public read published posts" ON posts FOR SELECT USING (published = true);
CREATE POLICY "Public read media" ON media FOR SELECT USING (true);

-- Admin write policies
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
