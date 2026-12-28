CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    image_url VARCHAR(255)
);

-- Categories
INSERT INTO categories (name) VALUES
('Electronics'),
('Clothing'),
('Accessories')
ON CONFLICT (name) DO NOTHING;

-- Products (safe to re-run: skips any product whose name already exists)
INSERT INTO products (name, description, price, category_id, image_url)
SELECT v.name, v.description, v.price, c.id, v.image_url
FROM (VALUES
  ('Smartphone X',         'Modern smartphone with an excellent camera and high performance',    1999.99, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9', 'Electronics'),
  ('Notebook Pro',         'Powerful laptop for work, programming and gaming',                   4500.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853', 'Electronics'),
  ('Casual T-Shirt',       '100% cotton, comfortable and stylish t-shirt',                         79.90, 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518', 'Clothing'),
  ('Sports Sneakers',      'Lightweight and comfortable sneakers for running and everyday wear',  249.90, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'Clothing'),
  ('Bluetooth Headphones', 'Wireless headphones with noise cancelling',                           299.90, 'https://picsum.photos/seed/fone/600/400',      'Electronics'),
  ('Fit Smartwatch',       'Smartwatch with heart rate monitor',                                  599.90, 'https://picsum.photos/seed/watch/600/400',     'Electronics'),
  ('Mechanical Keyboard',  'RGB mechanical keyboard for gaming and work',                         349.90, 'https://picsum.photos/seed/keyboard/600/400',  'Electronics'),
  ('Gaming Mouse',         '12000 DPI optical mouse with 6 buttons',                              129.90, 'https://picsum.photos/seed/mouse/600/400',     'Electronics'),
  ('Denim Jacket',         'Durable and stylish denim jacket',                                    189.90, 'https://picsum.photos/seed/jacket/600/400',    'Clothing'),
  ('Sweatpants',           'Comfortable pants for everyday wear',                                 119.90, 'https://picsum.photos/seed/pants/600/400',     'Clothing'),
  ('Floral Dress',         'Light dress, perfect for summer',                                     159.90, 'https://picsum.photos/seed/dress/600/400',     'Clothing'),
  ('Sports Cap',           'Adjustable cap with UV protection',                                    49.90, 'https://picsum.photos/seed/cap/600/400',       'Accessories'),
  ('Urban Backpack',       'Durable backpack with laptop compartment',                            139.90, 'https://picsum.photos/seed/backpack/600/400',  'Accessories'),
  ('Sunglasses',           'Sunglasses with polarized lenses',                                     89.90, 'https://picsum.photos/seed/glasses/600/400',   'Accessories'),
  ('Classic Watch',        'Analog watch with leather strap',                                     399.90, 'https://picsum.photos/seed/classic/600/400',   'Accessories'),
  ('Leather Wallet',       'Slim wallet in genuine leather',                                       69.90, 'https://picsum.photos/seed/wallet/600/400',    'Accessories')
) AS v(name, description, price, image_url, category_name)
JOIN categories c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM products p WHERE p.name = v.name
);