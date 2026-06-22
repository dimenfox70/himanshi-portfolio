-- =====================================================================
-- Seed data — categories, services catalog, skills, homepage sections
-- =====================================================================

insert into categories (name, slug, sort_order) values
  ('Shopify Development', 'shopify-development', 1),
  ('CRO', 'cro', 2),
  ('Social Media Marketing', 'social-media-marketing', 3),
  ('Branding', 'branding', 4),
  ('Cinematography', 'cinematography', 5),
  ('AI Product', 'ai-product', 6),
  ('Automation', 'automation', 7),
  ('Web Development', 'web-development', 8)
on conflict (slug) do nothing;

insert into services (name, icon, sort_order) values
  ('Shopify Development', 'ShoppingBag', 1),
  ('Shopify Plus', 'Rocket', 2),
  ('CRO', 'TrendingUp', 3),
  ('Custom Liquid Development', 'Code2', 4),
  ('API Integration', 'Plug', 5),
  ('Automation', 'Zap', 6),
  ('Payment Gateway Integration', 'CreditCard', 7),
  ('Store Migration', 'ArrowRightLeft', 8),
  ('Subscription Setup', 'Repeat', 9),
  ('Performance Optimization', 'Gauge', 10),
  ('Theme Customization', 'Paintbrush', 11)
on conflict do nothing;

insert into skills (name, category, sort_order) values
  ('Shopify', 'Platform', 1),
  ('Shopify Plus', 'Platform', 2),
  ('Liquid', 'Language', 3),
  ('JavaScript', 'Language', 4),
  ('GraphQL', 'API', 5),
  ('Node.js', 'Runtime', 6),
  ('Supabase', 'Backend', 7),
  ('Stripe', 'Payments', 8),
  ('Razorpay', 'Payments', 9),
  ('Klaviyo', 'Marketing', 10)
on conflict do nothing;

insert into homepage_content (section, data) values
  ('hero', '{"badge":"Available for New Projects","headline":"Building Shopify Stores, Optimizing Conversions, Scaling Brands.","intro":"I help D2C brands build, optimize, and scale Shopify stores."}'),
  ('stats', '{"items":[{"num":"50+","label":"Projects Delivered"},{"num":"10+","label":"Industries Served"},{"num":"100%","label":"Custom Solutions"},{"num":"24/7","label":"Growth Focused"}]}'),
  ('about', '{"heading":"Helping Brands Grow Beyond Store Development.","body":""}'),
  ('cta', '{"heading":"Ready To Scale Your Shopify Store?","button":"Book A Discovery Call"}'),
  ('footer', '{"tagline":"Building Shopify stores, optimizing conversions, scaling brands."}')
on conflict (section) do nothing;
