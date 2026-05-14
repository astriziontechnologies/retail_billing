import type { Product, UserProfile, StoreSettings } from '@/types'

export const DEMO_CREDENTIALS: Record<string, { password: string; userId: string }> = {
  'admin@demo.com':   { password: 'admin123',   userId: 'demo-admin' },
  'manager@demo.com': { password: 'manager123', userId: 'demo-manager' },
  'cashier@demo.com': { password: 'cashier123', userId: 'demo-cashier' },
}

export const DEMO_USERS: UserProfile[] = [
  { id: 'demo-admin',   name: 'Admin User',    email: 'admin@demo.com',   role: 'admin',   is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'demo-manager', name: 'Store Manager', email: 'manager@demo.com', role: 'manager', is_active: true, created_at: '2026-01-15T00:00:00Z' },
  { id: 'demo-cashier', name: 'Cashier Staff', email: 'cashier@demo.com', role: 'cashier', is_active: true, created_at: '2026-02-01T00:00:00Z' },
]

export const DEMO_STORE: StoreSettings = {
  id: 1, store_name: 'Fashion Hub', currency: 'INR',
  address: '123 Market Street, Chennai, TN 600001',
  phone: '+91 98765 43210', email: 'info@fashionhub.in',
  gst_number: '33AABCU9603R1ZM', logo_url: null,
}

export const DEMO_PRODUCTS: Product[] = [
  // Shirts (1–10)
  { id:1,  name:'Oxford Formal Shirt',  brand:'Peter England', category:'Shirts',      size:'S',    color:'White',      price:899,  gst_percent:5,  barcode:'PE-SH-001', stock:20, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:2,  name:'Oxford Formal Shirt',  brand:'Peter England', category:'Shirts',      size:'M',    color:'White',      price:899,  gst_percent:5,  barcode:'PE-SH-002', stock:18, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:3,  name:'Oxford Formal Shirt',  brand:'Peter England', category:'Shirts',      size:'L',    color:'White',      price:899,  gst_percent:5,  barcode:'PE-SH-003', stock:15, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:4,  name:'Oxford Formal Shirt',  brand:'Peter England', category:'Shirts',      size:'XL',   color:'White',      price:899,  gst_percent:5,  barcode:'PE-SH-004', stock:10, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:5,  name:'Slim Fit Check Shirt', brand:'Van Heusen',    category:'Shirts',      size:'M',    color:'Blue',       price:1299, gst_percent:5,  barcode:'VH-SH-001', stock:12, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:6,  name:'Slim Fit Check Shirt', brand:'Van Heusen',    category:'Shirts',      size:'L',    color:'Blue',       price:1299, gst_percent:5,  barcode:'VH-SH-002', stock:10, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:7,  name:'Slim Fit Check Shirt', brand:'Van Heusen',    category:'Shirts',      size:'XL',   color:'Blue',       price:1299, gst_percent:5,  barcode:'VH-SH-003', stock:8,  low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:8,  name:'Casual Linen Shirt',   brand:'H&M',           category:'Shirts',      size:'S',    color:'Beige',      price:799,  gst_percent:5,  barcode:'HM-SH-001', stock:14, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:9,  name:'Casual Linen Shirt',   brand:'H&M',           category:'Shirts',      size:'M',    color:'Beige',      price:799,  gst_percent:5,  barcode:'HM-SH-002', stock:16, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:10, name:'Casual Linen Shirt',   brand:'H&M',           category:'Shirts',      size:'L',    color:'Beige',      price:799,  gst_percent:5,  barcode:'HM-SH-003', stock:3,  low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // T-Shirts (11–20)
  { id:11, name:'Round Neck T-Shirt',   brand:'H&M',           category:'T-Shirts',    size:'XS',   color:'Black',      price:499,  gst_percent:5,  barcode:'HM-TS-001', stock:25, low_stock_threshold:8, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:12, name:'Round Neck T-Shirt',   brand:'H&M',           category:'T-Shirts',    size:'S',    color:'Black',      price:499,  gst_percent:5,  barcode:'HM-TS-002', stock:22, low_stock_threshold:8, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:13, name:'Round Neck T-Shirt',   brand:'H&M',           category:'T-Shirts',    size:'M',    color:'Black',      price:499,  gst_percent:5,  barcode:'HM-TS-003', stock:20, low_stock_threshold:8, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:14, name:'Round Neck T-Shirt',   brand:'H&M',           category:'T-Shirts',    size:'L',    color:'Black',      price:499,  gst_percent:5,  barcode:'HM-TS-004', stock:18, low_stock_threshold:8, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:15, name:'Round Neck T-Shirt',   brand:'H&M',           category:'T-Shirts',    size:'XL',   color:'Black',      price:499,  gst_percent:5,  barcode:'HM-TS-005', stock:15, low_stock_threshold:8, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:16, name:'Polo T-Shirt',         brand:'Levis',          category:'T-Shirts',    size:'S',    color:'Navy',       price:899,  gst_percent:5,  barcode:'LV-TS-001', stock:10, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:17, name:'Polo T-Shirt',         brand:'Levis',          category:'T-Shirts',    size:'M',    color:'Navy',       price:899,  gst_percent:5,  barcode:'LV-TS-002', stock:12, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:18, name:'Polo T-Shirt',         brand:'Levis',          category:'T-Shirts',    size:'L',    color:'Navy',       price:899,  gst_percent:5,  barcode:'LV-TS-003', stock:4,  low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:19, name:'Graphic Print Tee',    brand:'Zara',           category:'T-Shirts',    size:'M',    color:'White',      price:699,  gst_percent:5,  barcode:'ZR-TS-001', stock:18, low_stock_threshold:6, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:20, name:'Graphic Print Tee',    brand:'Zara',           category:'T-Shirts',    size:'L',    color:'White',      price:699,  gst_percent:5,  barcode:'ZR-TS-002', stock:14, low_stock_threshold:6, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // Trousers (21–28)
  { id:21, name:'Formal Trousers',      brand:'Peter England', category:'Trousers',    size:'S',    color:'Grey',       price:1199, gst_percent:12, barcode:'PE-TR-001', stock:10, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:22, name:'Formal Trousers',      brand:'Peter England', category:'Trousers',    size:'M',    color:'Grey',       price:1199, gst_percent:12, barcode:'PE-TR-002', stock:12, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:23, name:'Formal Trousers',      brand:'Peter England', category:'Trousers',    size:'L',    color:'Grey',       price:1199, gst_percent:12, barcode:'PE-TR-003', stock:8,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:24, name:'Formal Trousers',      brand:'Peter England', category:'Trousers',    size:'XL',   color:'Grey',       price:1199, gst_percent:12, barcode:'PE-TR-004', stock:5,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:25, name:'Chino Trousers',       brand:'Van Heusen',    category:'Trousers',    size:'M',    color:'Khaki',      price:1499, gst_percent:12, barcode:'VH-TR-001', stock:10, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:26, name:'Chino Trousers',       brand:'Van Heusen',    category:'Trousers',    size:'L',    color:'Khaki',      price:1499, gst_percent:12, barcode:'VH-TR-002', stock:7,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:27, name:'Slim Fit Trouser',     brand:'Zara',           category:'Trousers',    size:'M',    color:'Black',      price:1699, gst_percent:12, barcode:'ZR-TR-001', stock:6,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:28, name:'Slim Fit Trouser',     brand:'Zara',           category:'Trousers',    size:'L',    color:'Black',      price:1699, gst_percent:12, barcode:'ZR-TR-002', stock:2,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // Jeans (29–37)
  { id:29, name:'Slim Fit Jeans',       brand:'Levis',          category:'Jeans',       size:'S',    color:'Blue',       price:2499, gst_percent:12, barcode:'LV-JN-001', stock:12, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:30, name:'Slim Fit Jeans',       brand:'Levis',          category:'Jeans',       size:'M',    color:'Blue',       price:2499, gst_percent:12, barcode:'LV-JN-002', stock:15, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:31, name:'Slim Fit Jeans',       brand:'Levis',          category:'Jeans',       size:'L',    color:'Blue',       price:2499, gst_percent:12, barcode:'LV-JN-003', stock:10, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:32, name:'Slim Fit Jeans',       brand:'Levis',          category:'Jeans',       size:'XL',   color:'Blue',       price:2499, gst_percent:12, barcode:'LV-JN-004', stock:8,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:33, name:'Slim Fit Jeans',       brand:'Levis',          category:'Jeans',       size:'XXL',  color:'Blue',       price:2499, gst_percent:12, barcode:'LV-JN-005', stock:3,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:34, name:'Straight Cut Jeans',   brand:'H&M',            category:'Jeans',       size:'M',    color:'Dark Blue',  price:1999, gst_percent:12, barcode:'HM-JN-001', stock:10, low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:35, name:'Straight Cut Jeans',   brand:'H&M',            category:'Jeans',       size:'L',    color:'Dark Blue',  price:1999, gst_percent:12, barcode:'HM-JN-002', stock:8,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:36, name:'Ripped Jeans',         brand:'Zara',            category:'Jeans',       size:'S',    color:'Black',      price:2199, gst_percent:12, barcode:'ZR-JN-001', stock:5,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:37, name:'Ripped Jeans',         brand:'Zara',            category:'Jeans',       size:'M',    color:'Black',      price:2199, gst_percent:12, barcode:'ZR-JN-002', stock:7,  low_stock_threshold:4, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // Kurtas (38–44)
  { id:38, name:'Cotton Kurta',         brand:'Fabindia',        category:'Kurtas',      size:'M',    color:'White',      price:999,  gst_percent:5,  barcode:'FB-KU-001', stock:14, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:39, name:'Cotton Kurta',         brand:'Fabindia',        category:'Kurtas',      size:'L',    color:'White',      price:999,  gst_percent:5,  barcode:'FB-KU-002', stock:12, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:40, name:'Cotton Kurta',         brand:'Fabindia',        category:'Kurtas',      size:'XL',   color:'White',      price:999,  gst_percent:5,  barcode:'FB-KU-003', stock:9,  low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:41, name:'Printed Kurta',        brand:'Fabindia',        category:'Kurtas',      size:'M',    color:'Blue',       price:1199, gst_percent:5,  barcode:'FB-KU-004', stock:10, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:42, name:'Printed Kurta',        brand:'Fabindia',        category:'Kurtas',      size:'L',    color:'Blue',       price:1199, gst_percent:5,  barcode:'FB-KU-005', stock:8,  low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:43, name:'Nehru Jacket',         brand:'Fabindia',        category:'Kurtas',      size:'M',    color:'Maroon',     price:1899, gst_percent:5,  barcode:'FB-NJ-001', stock:6,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:44, name:'Nehru Jacket',         brand:'Fabindia',        category:'Kurtas',      size:'L',    color:'Maroon',     price:1899, gst_percent:5,  barcode:'FB-NJ-002', stock:4,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // Jackets (45–49)
  { id:45, name:'Denim Jacket',         brand:'Levis',           category:'Jackets',     size:'S',    color:'Light Blue', price:2999, gst_percent:12, barcode:'LV-JK-001', stock:5,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:46, name:'Denim Jacket',         brand:'Levis',           category:'Jackets',     size:'M',    color:'Light Blue', price:2999, gst_percent:12, barcode:'LV-JK-002', stock:7,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:47, name:'Bomber Jacket',        brand:'Zara',            category:'Jackets',     size:'M',    color:'Olive',      price:3499, gst_percent:12, barcode:'ZR-JK-001', stock:4,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:48, name:'Bomber Jacket',        brand:'Zara',            category:'Jackets',     size:'L',    color:'Olive',      price:3499, gst_percent:12, barcode:'ZR-JK-002', stock:3,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:49, name:'Windbreaker',          brand:'H&M',             category:'Jackets',     size:'L',    color:'Black',      price:2499, gst_percent:12, barcode:'HM-JK-001', stock:2,  low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  // Accessories (50–52)
  { id:50, name:'Canvas Belt',          brand:'Levis',           category:'Accessories', size:'Free', color:'Brown',      price:599,  gst_percent:18, barcode:'LV-BL-001', stock:20, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:51, name:'Canvas Belt',          brand:'Levis',           category:'Accessories', size:'Free', color:'Black',      price:599,  gst_percent:18, barcode:'LV-BL-002', stock:18, low_stock_threshold:5, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
  { id:52, name:'Woolen Scarf',         brand:'H&M',             category:'Accessories', size:'Free', color:'Grey',       price:799,  gst_percent:5,  barcode:'HM-SC-001', stock:10, low_stock_threshold:3, image_url:null, is_active:true, created_at:'2026-01-01T00:00:00Z', updated_at:'2026-01-01T00:00:00Z' },
]

// ── Bill generator ────────────────────────────────────────────────────────
type RawItem = { product_id: number; qty: number }

function buildItems(rawItems: RawItem[], billId: number) {
  return rawItems.map((raw, idx) => {
    const prod = DEMO_PRODUCTS.find(p => p.id === raw.product_id)!
    const base = prod.price * raw.qty
    const gst_amount = parseFloat((base * prod.gst_percent / 100).toFixed(2))
    const subtotal   = parseFloat((base + gst_amount).toFixed(2))
    return { id: billId * 10 + idx, bill_id: billId, product_id: raw.product_id,
      product_name: prod.name, size: prod.size, color: prod.color, qty: raw.qty,
      unit_price: prod.price, gst_percent: prod.gst_percent, gst_amount, subtotal }
  })
}

function mkBill(
  id: number, dateStr: string, rawItems: RawItem[],
  mode: 'cash'|'upi'|'card', cashierId: string, cashierName: string,
  customer?: string, discount = 0,
) {
  const items      = buildItems(rawItems, id)
  const subtotal   = parseFloat(items.reduce((s, i) => s + i.subtotal, 0).toFixed(2))
  const gst_amount = parseFloat(items.reduce((s, i) => s + i.gst_amount, 0).toFixed(2))
  const total_amount = parseFloat((subtotal - discount).toFixed(2))
  const dp = dateStr.slice(0, 10).replace(/-/g, '')
  return {
    id, bill_no: `BILL-${dp}-${String(id).padStart(3,'0')}`,
    cashier_id: cashierId, customer_name: customer ?? null, customer_phone: null,
    subtotal, discount, gst_amount, total_amount,
    payment_mode: mode, payment_ref: mode !== 'cash' ? `TXN${id}DEMO` : null,
    status: 'paid' as const, created_at: `${dateStr}:00.000Z`,
    user_profiles: { name: cashierName }, bill_items: items,
  }
}

const [A,M,C]    = ['demo-admin','demo-manager','demo-cashier']
const [AN,MN,CN] = ['Admin User','Store Manager','Cashier Staff']

export const DEMO_BILLS = [
  // May 13 – today (4 bills)
  mkBill(1,  '2026-05-13T09:30', [{product_id:2,qty:2},{product_id:22,qty:1}],             'cash', C,CN,'Ramesh Kumar'),
  mkBill(2,  '2026-05-13T11:15', [{product_id:30,qty:1},{product_id:50,qty:1}],             'upi',  C,CN),
  mkBill(3,  '2026-05-13T14:00', [{product_id:46,qty:1},{product_id:13,qty:2}],             'card', M,MN,'Priya Sharma',200),
  mkBill(4,  '2026-05-13T16:45', [{product_id:38,qty:1},{product_id:41,qty:1}],             'cash', C,CN),
  // May 12 (3)
  mkBill(5,  '2026-05-12T10:00', [{product_id:5,qty:1},{product_id:25,qty:1}],              'upi',  C,CN,'Arun Patel'),
  mkBill(6,  '2026-05-12T13:30', [{product_id:31,qty:1},{product_id:15,qty:3}],             'cash', M,MN),
  mkBill(7,  '2026-05-12T16:00', [{product_id:47,qty:1}],                                   'card', A,AN,'Sunita Reddy',300),
  // May 11 (2)
  mkBill(8,  '2026-05-11T09:00', [{product_id:1,qty:2},{product_id:21,qty:2}],              'cash', C,CN,'Vijay Menon'),
  mkBill(9,  '2026-05-11T14:45', [{product_id:34,qty:1},{product_id:19,qty:1}],             'upi',  C,CN),
  // May 10 (3)
  mkBill(10, '2026-05-10T10:30', [{product_id:3,qty:1},{product_id:23,qty:1},{product_id:51,qty:1}],'cash',M,MN,'Kavita Joshi'),
  mkBill(11, '2026-05-10T12:00', [{product_id:17,qty:2},{product_id:16,qty:1}],             'upi',  C,CN),
  mkBill(12, '2026-05-10T15:30', [{product_id:45,qty:1},{product_id:52,qty:1}],             'card', C,CN,'Deepak Singh',150),
  // May 9 (2)
  mkBill(13, '2026-05-09T11:00', [{product_id:29,qty:1},{product_id:13,qty:2}],             'cash', C,CN,'Anjali Gupta'),
  mkBill(14, '2026-05-09T15:00', [{product_id:6,qty:1},{product_id:22,qty:1}],              'upi',  M,MN),
  // May 8 (2)
  mkBill(15, '2026-05-08T10:00', [{product_id:43,qty:1},{product_id:39,qty:1}],             'cash', C,CN,'Ravi Kumar'),
  mkBill(16, '2026-05-08T14:30', [{product_id:32,qty:1},{product_id:14,qty:1}],             'card', A,AN),
  // May 7 (2)
  mkBill(17, '2026-05-07T09:30', [{product_id:9,qty:2},{product_id:26,qty:1}],              'upi',  C,CN,'Meena Nair'),
  mkBill(18, '2026-05-07T13:00', [{product_id:36,qty:1},{product_id:20,qty:1},{product_id:50,qty:2}],'cash',M,MN),
  // May 6 (2)
  mkBill(19, '2026-05-06T10:30', [{product_id:2,qty:1},{product_id:30,qty:1}],              'cash', C,CN,'Suresh Iyer',100),
  mkBill(20, '2026-05-06T15:00', [{product_id:46,qty:1},{product_id:52,qty:2}],             'upi',  C,CN),
  // May 5 (2)
  mkBill(21, '2026-05-05T11:00', [{product_id:5,qty:2}],                                   'cash', M,MN,'Lakshmi Devi'),
  mkBill(22, '2026-05-05T14:30', [{product_id:27,qty:1},{product_id:12,qty:3}],             'card', C,CN),
  // May 4 (2)
  mkBill(23, '2026-05-04T10:00', [{product_id:44,qty:1},{product_id:41,qty:1}],             'upi',  C,CN,'Prakash Rao'),
  mkBill(24, '2026-05-04T15:30', [{product_id:31,qty:2},{product_id:50,qty:1}],             'cash', A,AN,'Geetha Krishnan'),
  // May 3 (2)
  mkBill(25, '2026-05-03T09:00', [{product_id:8,qty:1},{product_id:23,qty:1}],              'upi',  C,CN),
  mkBill(26, '2026-05-03T13:30', [{product_id:48,qty:1}],                                   'card', M,MN,'Mohan Das',200),
  // May 2 (1)
  mkBill(27, '2026-05-02T11:00', [{product_id:1,qty:1},{product_id:21,qty:1},{product_id:51,qty:1}],'cash',C,CN,'Saranya Raj'),
  // May 1 (1)
  mkBill(28, '2026-05-01T10:30', [{product_id:38,qty:2},{product_id:16,qty:1}],             'upi',  C,CN),
  // Apr 30 (2)
  mkBill(29, '2026-04-30T09:00', [{product_id:34,qty:1},{product_id:25,qty:1}],             'cash', M,MN,'Bala Subramaniam'),
  mkBill(30, '2026-04-30T14:00', [{product_id:47,qty:1},{product_id:14,qty:2}],             'card', C,CN,'Indira Sharma',250),
]
