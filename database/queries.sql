-- CampusStore — Assignment 7: SQL Query Exercises

-- 1. List all categories and all products
SELECT id, name, image, created_at
FROM public.category
ORDER BY id;

SELECT id, name, category_id, quantity, price, stock, is_available, image
FROM public.products
ORDER BY id;

-- 2. List products belonging to one selected category (resolving category ID dynamically)
SELECT p.id, p.name, p.quantity, p.price
FROM public.products AS p
WHERE p.category_id = (
  SELECT id FROM public.category WHERE name = 'Study Gear'
)
ORDER BY p.id;

-- 3. Find products by a case-insensitive partial name
SELECT id, name, quantity, price
FROM public.products
WHERE name ILIKE '%notebook%';

-- 4. List products priced below ₹100 and sort all products by ascending price
SELECT id, name, quantity, price
FROM public.products
WHERE price < 100
ORDER BY price ASC;

SELECT id, name, quantity, price
FROM public.products
ORDER BY price ASC;

-- 5. Join products to category names
SELECT p.id, p.name AS product_name, c.name AS category_name, p.quantity, p.price
FROM public.products AS p
JOIN public.category AS c ON p.category_id = c.id
ORDER BY c.name, p.price ASC;

-- 6. Count products per category, including categories without products
SELECT c.id, c.name AS category_name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 7. Update one product's image URL using a targeted WHERE clause and verify the updated row
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400'
WHERE name = 'Pastel Highlighter Set'
RETURNING id, name, image;

SELECT id, name, image
FROM public.products
WHERE name = 'Pastel Highlighter Set';
