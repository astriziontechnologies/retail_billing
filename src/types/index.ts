export type UserRole = 'admin' | 'manager' | 'cashier'

export interface UserProfile {
  id: string
  name: string
  email: string
  role: UserRole
  is_active: boolean
  created_at: string
}

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Free'

export interface Product {
  id: number
  name: string
  brand: string | null
  category: string | null
  size: ProductSize
  color: string | null
  price: number
  gst_percent: number
  barcode: string | null
  stock: number
  low_stock_threshold: number
  image_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CartItem {
  product: Product
  qty: number
  unit_price: number
  gst_percent: number
  gst_amount: number
  subtotal: number
}

export type PaymentMode = 'cash' | 'upi' | 'card'

export interface Bill {
  id: number
  bill_no: string
  cashier_id: string
  customer_name: string | null
  customer_phone: string | null
  subtotal: number
  discount: number
  gst_amount: number
  total_amount: number
  payment_mode: PaymentMode
  payment_ref: string | null
  status: 'paid' | 'refunded'
  created_at: string
  users?: { name: string }
}

export interface BillItem {
  id: number
  bill_id: number
  product_id: number
  product_name: string
  size: string
  color: string | null
  qty: number
  unit_price: number
  gst_percent: number
  gst_amount: number
  subtotal: number
}

export interface StockMovement {
  id: number
  product_id: number
  type: 'in' | 'out' | 'adjustment'
  qty: number
  reason: string | null
  reference: string | null
  created_by: string
  created_at: string
  products?: { name: string; size: string; color: string | null }
  users?: { name: string }
}

export interface StoreSettings {
  id: number
  store_name: string
  address: string | null
  phone: string | null
  email: string | null
  gst_number: string | null
  logo_url: string | null
  currency: string
}

export interface DashboardStats {
  todaySales: number
  todayBillCount: number
  totalProducts: number
  lowStockCount: number
}
