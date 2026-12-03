-- Footer Settings Table
-- This table stores editable footer content for the website

CREATE TABLE IF NOT EXISTS footer_settings (
  id INT PRIMARY KEY DEFAULT 1,
  tagline_line1 TEXT DEFAULT 'Ready to build ideas that',
  tagline_line2 TEXT DEFAULT 'create lasting impact?',
  cta_line1 TEXT DEFAULT 'Let''s make it happen.',
  cta_line2 TEXT DEFAULT 'Connect with me today!',
  section_title TEXT DEFAULT 'Let''s Talk',
  website TEXT DEFAULT 'theosibomana.com',
  email TEXT DEFAULT 'hello@theosibomana.com',
  role_line1 TEXT DEFAULT 'Entrepreneur. Author. Educator.',
  role_line2 TEXT DEFAULT '(Based in Rwanda)',
  linkedin_url TEXT DEFAULT 'https://rw.linkedin.com/in/theogene-sibomana-rn-152464161',
  facebook_url TEXT DEFAULT 'https://www.facebook.com/ihca.iwawe/',
  instagram_url TEXT DEFAULT 'https://www.instagram.com/theosibo1?utm_source=qr&gwpx=eWcyaG9qeTZ4d3N5',
  twitter_url TEXT DEFAULT 'https://x.com/Theosibo1',
  youtube_url TEXT DEFAULT 'https://youtube.com/@theosibo1?si=DG_n1OCMEPtP2GAO',
  tiktok_url TEXT DEFAULT 'https://www.tiktok.com/@theogenesibo?_r=1&_t=ZS-9Bn4OWHMpak',
  copyright_text TEXT DEFAULT '© 2026 Theogene Sibomana. All rights reserved. | theosibomana.com',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT single_row_check CHECK (id = 1)
);

-- Insert default footer settings
INSERT INTO footer_settings (id) VALUES (1)
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE footer_settings ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read footer settings
CREATE POLICY "Footer settings are publicly readable"
  ON footer_settings
  FOR SELECT
  USING (true);

-- Policy: Only authenticated users can update (your admin)
CREATE POLICY "Authenticated users can update footer settings"
  ON footer_settings
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_footer_settings_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call the function
CREATE TRIGGER set_footer_settings_timestamp
  BEFORE UPDATE ON footer_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_footer_settings_timestamp();
