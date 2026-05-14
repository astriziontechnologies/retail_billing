-- ============================================================
-- 003_seed.sql  –  Demo Data (50+ products, run AFTER schema)
-- NOTE: Create users via Supabase Auth dashboard first, then
--       their profiles are auto-created by the trigger.
--       Seed bills manually or via the app after login.
-- ============================================================

INSERT INTO public.products (name, brand, category, size, color, price, gst_percent, barcode, stock, low_stock_threshold) VALUES
-- Shirts
('Oxford Formal Shirt',      'Peter England', 'Shirts',   'S',    'White',    899,  5, 'PE-SH-001', 20, 5),
('Oxford Formal Shirt',      'Peter England', 'Shirts',   'M',    'White',    899,  5, 'PE-SH-002', 18, 5),
('Oxford Formal Shirt',      'Peter England', 'Shirts',   'L',    'White',    899,  5, 'PE-SH-003', 15, 5),
('Oxford Formal Shirt',      'Peter England', 'Shirts',   'XL',   'White',    899,  5, 'PE-SH-004', 10, 5),
('Slim Fit Check Shirt',     'Van Heusen',   'Shirts',   'M',    'Blue',     1299, 5, 'VH-SH-001', 12, 5),
('Slim Fit Check Shirt',     'Van Heusen',   'Shirts',   'L',    'Blue',     1299, 5, 'VH-SH-002', 10, 5),
('Slim Fit Check Shirt',     'Van Heusen',   'Shirts',   'XL',   'Blue',     1299, 5, 'VH-SH-003',  8, 5),
('Casual Linen Shirt',       'H&M',          'Shirts',   'S',    'Beige',    799,  5, 'HM-SH-001', 14, 5),
('Casual Linen Shirt',       'H&M',          'Shirts',   'M',    'Beige',    799,  5, 'HM-SH-002', 16, 5),
('Casual Linen Shirt',       'H&M',          'Shirts',   'L',    'Beige',    799,  5, 'HM-SH-003',  3, 5),
-- T-Shirts
('Round Neck T-Shirt',       'H&M',          'T-Shirts', 'XS',   'Black',    499,  5, 'HM-TS-001', 25, 8),
('Round Neck T-Shirt',       'H&M',          'T-Shirts', 'S',    'Black',    499,  5, 'HM-TS-002', 22, 8),
('Round Neck T-Shirt',       'H&M',          'T-Shirts', 'M',    'Black',    499,  5, 'HM-TS-003', 20, 8),
('Round Neck T-Shirt',       'H&M',          'T-Shirts', 'L',    'Black',    499,  5, 'HM-TS-004', 18, 8),
('Round Neck T-Shirt',       'H&M',          'T-Shirts', 'XL',   'Black',    499,  5, 'HM-TS-005', 15, 8),
('Polo T-Shirt',             'Levis',        'T-Shirts', 'S',    'Navy',     899,  5, 'LV-TS-001', 10, 5),
('Polo T-Shirt',             'Levis',        'T-Shirts', 'M',    'Navy',     899,  5, 'LV-TS-002', 12, 5),
('Polo T-Shirt',             'Levis',        'T-Shirts', 'L',    'Navy',     899,  5, 'LV-TS-003',  4, 5),
('Graphic Print Tee',        'Zara',         'T-Shirts', 'M',    'White',    699,  5, 'ZR-TS-001', 18, 6),
('Graphic Print Tee',        'Zara',         'T-Shirts', 'L',    'White',    699,  5, 'ZR-TS-002', 14, 6),
-- Trousers
('Formal Trousers',          'Peter England', 'Trousers', 'S',   'Grey',    1199, 12, 'PE-TR-001', 10, 4),
('Formal Trousers',          'Peter England', 'Trousers', 'M',   'Grey',    1199, 12, 'PE-TR-002', 12, 4),
('Formal Trousers',          'Peter England', 'Trousers', 'L',   'Grey',    1199, 12, 'PE-TR-003',  8, 4),
('Formal Trousers',          'Peter England', 'Trousers', 'XL',  'Grey',    1199, 12, 'PE-TR-004',  5, 4),
('Chino Trousers',           'Van Heusen',   'Trousers', 'M',   'Khaki',   1499, 12, 'VH-TR-001', 10, 4),
('Chino Trousers',           'Van Heusen',   'Trousers', 'L',   'Khaki',   1499, 12, 'VH-TR-002',  7, 4),
('Slim Fit Trouser',         'Zara',         'Trousers', 'M',   'Black',   1699, 12, 'ZR-TR-001',  6, 4),
('Slim Fit Trouser',         'Zara',         'Trousers', 'L',   'Black',   1699, 12, 'ZR-TR-002',  2, 4),
-- Jeans
('Slim Fit Jeans',           'Levis',        'Jeans',    'S',   'Blue',    2499, 12, 'LV-JN-001', 12, 4),
('Slim Fit Jeans',           'Levis',        'Jeans',    'M',   'Blue',    2499, 12, 'LV-JN-002', 15, 4),
('Slim Fit Jeans',           'Levis',        'Jeans',    'L',   'Blue',    2499, 12, 'LV-JN-003', 10, 4),
('Slim Fit Jeans',           'Levis',        'Jeans',    'XL',  'Blue',    2499, 12, 'LV-JN-004',  8, 4),
('Slim Fit Jeans',           'Levis',        'Jeans',    'XXL', 'Blue',    2499, 12, 'LV-JN-005',  3, 4),
('Straight Cut Jeans',       'H&M',          'Jeans',    'M',   'Dark Blue',1999,12, 'HM-JN-001', 10, 4),
('Straight Cut Jeans',       'H&M',          'Jeans',    'L',   'Dark Blue',1999,12, 'HM-JN-002',  8, 4),
('Ripped Jeans',             'Zara',         'Jeans',    'S',   'Black',   2199, 12, 'ZR-JN-001',  5, 4),
('Ripped Jeans',             'Zara',         'Jeans',    'M',   'Black',   2199, 12, 'ZR-JN-002',  7, 4),
-- Kurtas
('Cotton Kurta',             'Fabindia',     'Kurtas',   'M',   'White',    999,  5, 'FB-KU-001', 14, 5),
('Cotton Kurta',             'Fabindia',     'Kurtas',   'L',   'White',    999,  5, 'FB-KU-002', 12, 5),
('Cotton Kurta',             'Fabindia',     'Kurtas',   'XL',  'White',    999,  5, 'FB-KU-003',  9, 5),
('Printed Kurta',            'Fabindia',     'Kurtas',   'M',   'Blue',    1199,  5, 'FB-KU-004', 10, 5),
('Printed Kurta',            'Fabindia',     'Kurtas',   'L',   'Blue',    1199,  5, 'FB-KU-005',  8, 5),
('Nehru Jacket',             'Fabindia',     'Kurtas',   'M',   'Maroon',  1899,  5, 'FB-NJ-001',  6, 3),
('Nehru Jacket',             'Fabindia',     'Kurtas',   'L',   'Maroon',  1899,  5, 'FB-NJ-002',  4, 3),
-- Jackets
('Denim Jacket',             'Levis',        'Jackets',  'S',   'Light Blue',2999,12,'LV-JK-001',  5, 3),
('Denim Jacket',             'Levis',        'Jackets',  'M',   'Light Blue',2999,12,'LV-JK-002',  7, 3),
('Bomber Jacket',            'Zara',         'Jackets',  'M',   'Olive',   3499, 12, 'ZR-JK-001',  4, 3),
('Bomber Jacket',            'Zara',         'Jackets',  'L',   'Olive',   3499, 12, 'ZR-JK-002',  3, 3),
('Windbreaker',              'H&M',          'Jackets',  'L',   'Black',   2499, 12, 'HM-JK-001',  2, 3),
-- Accessories
('Canvas Belt',              'Levis',        'Accessories','Free','Brown',  599,  18, 'LV-BL-001', 20, 5),
('Canvas Belt',              'Levis',        'Accessories','Free','Black',  599,  18, 'LV-BL-002', 18, 5),
('Woolen Scarf',             'H&M',          'Accessories','Free','Grey',   799,  5,  'HM-SC-001', 10, 3);
