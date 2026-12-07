-- CampusStore — Assignment 7: Seed Campus Categories & Products
-- Run after database/schema.sql. Resolves actual generated category IDs dynamically.

-- Optional single-row manual insert example (do not duplicate if running batch below):
-- INSERT INTO public.category (name, image)
-- VALUES ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400');

-- 1. Insert 6 original campus categories (safe to re-run due to UNIQUE name)
INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400'),
  ('Campus Snacks', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400'),
  ('Study Gear', 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400'),
  ('Bottles & Sippers', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'),
  ('Hostel & Room', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400'),
  ('Tech Accessories', 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400')
ON CONFLICT (name) DO NOTHING;

-- Verify generated category IDs
SELECT id, name, image FROM public.category ORDER BY id;

-- 2. Insert 18 distinct campus products (>= 2 per category, odd counts of 3 in multiple categories).
-- Guarded with WHERE NOT EXISTS so accidental re-execution does not duplicate rows.
INSERT INTO public.products (name, category_id, quantity, price, image, stock, is_available)
SELECT v.name, c.id, v.quantity, v.price, v.image, v.stock, true
FROM (VALUES
  -- Stationery (4 products)
  ('Stationery', 'A4 Spiral Lab Notebook', '200 pages', 85, 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', 40),
  ('Stationery', 'Gel Pen Multipack (Blue/Black)', '5 pens', 60, 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400', 75),
  ('Stationery', 'Pastel Highlighter Set', '4 markers', 110, 'https://placehold.co/400x400/png?text=Highlighters', 30), -- Temporary raster placeholder
  ('Stationery', 'Sticky Index Tabs', '120 sheets', 45, 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400', 55),

  -- Campus Snacks (3 products - odd count for grid testing)
  ('Campus Snacks', 'Roasted Makhana Classic', '50 g', 40, 'https://placehold.co/400x400/png?text=Makhana', 60), -- Temporary raster placeholder
  ('Campus Snacks', 'Dark Chocolate Granola Bar', '45 g', 35, 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400', 80),
  ('Campus Snacks', 'Masala Trail Mix Pouch', '100 g', 65, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400', 45),

  -- Study Gear (3 products - odd count for grid testing)
  ('Study Gear', 'Clip-On LED Reading Lamp', '1 unit', 349, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', 20),
  ('Study Gear', 'Foldable Laptop Stand', 'Aluminum', 599, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', 15),
  ('Study Gear', 'Mesh Desk Pen Organizer', '1 unit', 175, 'https://placehold.co/400x400/png?text=Desk+Organizer', 25), -- Temporary raster placeholder

  -- Bottles & Sippers (3 products - odd count for grid testing)
  ('Bottles & Sippers', 'Insulated Steel Flask', '750 ml', 450, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', 28),
  ('Bottles & Sippers', 'Sports Flip-Top Bottle', '1 L', 220, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400', 35),
  ('Bottles & Sippers', 'Ceramic Hostel Coffee Mug', '350 ml', 160, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400', 32),

  -- Hostel & Room (3 products - odd count for grid testing)
  ('Hostel & Room', 'Cotton Microfiber Laundry Bag', '40 L', 240, 'https://placehold.co/400x400/png?text=Laundry+Bag', 22), -- Temporary raster placeholder
  ('Hostel & Room', '4-Socket Surge Extension Strip', '2 m cord', 399, 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400', 18),
  ('Hostel & Room', 'Adhesive Wall Hook Pack', '6 hooks', 80, 'https://placehold.co/400x400/png?text=Wall+Hooks', 50), -- Temporary raster placeholder

  -- Tech Accessories (2 products)
  ('Tech Accessories', 'Braided USB-C Fast Cable', '1.5 m', 199, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400', 40),
  ('Tech Accessories', 'Wired In-Ear Study Earphones', '3.5 mm', 299, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', 25)
) AS v(category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1
  FROM public.products AS existing
  WHERE existing.name = v.name AND existing.category_id = c.id
);

-- Verify counts
SELECT COUNT(*) AS category_count FROM public.category;
SELECT COUNT(*) AS product_count FROM public.products;
