-- FAQs table
create table if not exists faqs (
  id bigint generated always as identity primary key,
  question text not null,
  answer text,
  sort_order int default 0,
  created_at timestamptz default now()
);

insert into faqs (question, answer, sort_order) values
  ('WHAT IS WEALTH SCHOOL AFRICA?', null, 1),
  ('WHAT ARE THE KEY THEMES IN THEOGENE''S BOOKS?', 'Theogene Sibomana''s books cover practical wealth creation, personal financial success, and leadership for impact.

1. Building a wealth mindset from the ground up
2. Practical saving, investing and financial planning tools
3. Leadership principles for sustainable impact
4. Empowering communities through knowledge
5. Creating freedom through financial education', 2),
  ('WHERE CAN I BUY THEOGENE''S BOOKS?', null, 3),
  ('DOES THEOGENE SIBOMANA OFFER SPEAKING ENGAGEMENTS?', null, 4),
  ('HOW CAN I PARTNER WITH IGENO GATE RWANDA OR WEALTH SCHOOL AFRICA?', null, 5)
on conflict do nothing;

alter table faqs enable row level security;
create policy "Public can read faqs" on faqs for select using (true);
create policy "Authenticated can manage faqs" on faqs for all using (auth.role() = 'authenticated');


create table if not exists landing_content (
  key text primary key,
  value text not null,
  updated_at timestamptz default now()
);

-- Seed default values
insert into landing_content (key, value) values
  ('hero_title', 'Theogene Sibomana'),
  ('hero_subtitle', 'Ideas. Leadership. Impact.'),
  ('hero_description', 'Building ideas, developing people, and creating practical solutions for sustainable growth.'),
  ('hero_bg_image', '/city of kigali.jpg'),
  ('hero_profile_image', '/Theo profile image.png'),
  ('about_profile_image', '/Theo profile image - Copy.png'),
  ('about_title', 'ABOUT Theogene SIBOMANA'),
  ('about_text1', 'I am an entrepreneur, author and educator, passionate about empowering people, strengthening institutions and promoting wealth creation through knowledge.'),
  ('about_text2', 'Through Igeno Gate Rwanda and Wealth School Africa, I contribute to care & family wellbeing and wealth education — building a more educated, healthy and prosperous Africa.'),
  ('desc_heading', 'Discover the work and ideas shaping a prosperous Africa.'),
  ('desc_body', 'Building ideas, developing people, and creating practical solutions for sustainable growth. Through entrepreneurship, authorship and education, Theogene Sibomana empowers individuals and institutions across Africa to create lasting wealth and impact.'),
  ('quote_text1', 'For years, Theogene Sibomana has worked with communities across Africa, hearing the same desire: "We want to build wealth, but we don''t know where to start." As he dug deeper into the root causes of poverty and the true drivers of prosperity, Theogene discovered something transformative: the antidote to poverty wasn''t just money — it was knowledge, mindset and practical action.'),
  ('quote_text2', 'His books and initiatives are more than resources — they are a movement. Wealth School Africa and Igeno Gate Rwanda equip individuals with actionable steps to break through financial barriers and design lives rooted in purpose, health and prosperity. Begin your journey today.'),
  ('books_heading', 'EXPLORE books & resources FROM THEOGENE SIBOMANA'),
  ('order_cta_heading', 'EXPLORE books and resources FROM THEOGENE SIBOMANA'),
  ('order_cta_body', 'All readers get exclusive access to Theogene Sibomana''s wealth-building resources and community.'),
  ('steps_heading', '3 WAYS TO ENGAGE WITH Theogene SIBOMANA''S WORK'),
  ('steps_label1', 'Read his books'),
  ('steps_label2', 'Join Wealth School Africa'),
  ('steps_label3', 'Partner with Igeno Gate Rwanda'),
  ('book_tour_heading', 'BOOKS & Publications BY THEOGENE'),
  ('book_tour_body', 'Get your copy of Theogene Sibomana''s books and start your journey toward wealth, leadership and impact. Register your interest now!'),
  ('newsletter_heading', 'GET Theogene Sibomana''s IDEAS & INSIGHTS'),
  ('newsletter_body', 'Monthly, Theogene shares practical insights on leadership, wealth creation and personal growth. Join the journey toward a more educated, healthy and prosperous Africa!'),
  ('footer_tagline', 'Ready to build ideas that create lasting impact?'),
  ('footer_cta', 'Let''s make it happen. Connect with me today!'),
  ('footer_email', 'hello@theogenesibo.com'),
  ('footer_website', 'theogenesibo.com'),
  ('footer_copyright', '© 2026 Theogene Sibomana. All rights reserved. | theogenesibo.com')
on conflict (key) do nothing;

-- Enable RLS
alter table landing_content enable row level security;

-- Public can read
create policy "Public can read landing content"
  on landing_content for select using (true);

-- Authenticated (admin) can update
create policy "Authenticated can update landing content"
  on landing_content for all using (auth.role() = 'authenticated');
