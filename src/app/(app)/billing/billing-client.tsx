'use client'
import { useState, useCallback, useRef } from 'react'
import { Search, Plus, Minus, Trash2, ShoppingCart, Loader2, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, generateBillNumber } from '@/lib/utils'
import type { Product, CartItem, PaymentMode, UserProfile, StoreSettings } from '@/types'
import { InvoicePrint } from '@/components/invoice/invoice-print'
import { getProducts, saveBill, deductStock } from '@/lib/mock/store'

interface Props {
  cashier: UserProfile | null
  storeSettings: StoreSettings | null
}

export function BillingClient({ cashier, storeSettings }: Props) {
  const [query, setQuery]               = useState('')
  const [results, setResults]           = useState<Product[]>([])
  const [cart, setCart]                 = useState<CartItem[]>([])
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [discount, setDiscount]         = useState(0)
  const [paymentMode, setPaymentMode]   = useState<PaymentMode>('cash')
  const [paymentRef, setPaymentRef]     = useState('')
  const [submitting, setSubmitting]     = useState(false)
  const [completedBill, setCompletedBill] = useState<any>(null)
  const printRef = useRef<HTMLDivElement>(null)

  const searchProducts = useCallback((q: string) => {
    setQuery(q)
    if (q.trim().length < 2) { setResults([]); return }
    const lower = q.toLowerCase()
    const all = getProducts()
    setResults(
      all.filter(p =>
        p.is_active !== false &&
        p.stock > 0 &&
        (p.name.toLowerCase().includes(lower) ||
          (p.brand ?? '').toLowerCase().includes(lower) ||
          (p.barcode ?? '').includes(q))
      ).slice(0, 10)
    )
  }, [])

  function recalcItem(item: CartItem): CartItem {
    const base       = item.unit_price * item.qty
    const gst_amount = parseFloat((base * (item.gst_percent / 100)).toFixed(2))
    const subtotal   = parseFloat((base + gst_amount).toFixed(2))
    return { ...item, gst_amount, subtotal }
  }

  function addToCart(product: Product) {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) {
        return prev.map(i => i.product.id === product.id ? recalcItem({ ...i, qty: i.qty + 1 }) : i)
      }
      return [...prev, recalcItem({ product, qty: 1, unit_price: product.price, gst_percent: product.gst_percent, gst_amount: 0, subtotal: 0 })]
    })
    setQuery('')
    setResults([])
  }

  function updateQty(productId: number, qty: number) {
    if (qty < 1) { removeItem(productId); return }
    setCart(prev => prev.map(i => i.product.id === productId ? recalcItem({ ...i, qty }) : i))
  }

  function removeItem(productId: number) {
    setCart(prev => prev.filter(i => i.product.id !== productId))
  }

  const subtotal = cart.reduce((s, i) => s + i.subtotal, 0)
  const gstTotal = cart.reduce((s, i) => s + i.gst_amount, 0)
  const total    = Math.max(0, subtotal - discount)

  async function handleCheckout() {
    if (cart.length === 0) return
    setSubmitting(true)

    const billNo   = generateBillNumber()
    const now      = new Date().toISOString()
    const billItems = cart.map(i => ({
      product_name: i.product.name,
      size:         i.product.size,
      color:        i.product.color,
      qty:          i.qty,
      unit_price:   i.unit_price,
      gst_percent:  i.gst_percent,
      gst_amount:   i.gst_amount,
      subtotal:     i.subtotal,
    }))

    const bill = {
      id:             Date.now(),
      bill_no:        billNo,
      created_at:     now,
      cashier_id:     cashier?.id ?? null,
      user_profiles:  cashier ? { name: cashier.name } : null,
      customer_name:  customerName || null,
      customer_phone: customerPhone || null,
      subtotal,
      discount,
      gst_amount:     gstTotal,
      total_amount:   total,
      payment_mode:   paymentMode,
      payment_ref:    paymentRef || null,
      status:         'paid',
      bill_items:     billItems,
    }

    saveBill(bill)
    cart.forEach(item => deductStock(item.product.id, item.qty))

    setCompletedBill({ ...bill, items: cart, cashier, storeSettings })
    setCart([])
    setCustomerName('')
    setCustomerPhone('')
    setDiscount(0)
    setPaymentMode('cash')
    setPaymentRef('')
    setSubmitting(false)
  }

  if (completedBill) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          <CheckCircle className="h-8 w-8 text-emerald-500" />
          <div>
            <h1 className="text-xl font-bold text-gray-900">Bill Generated!</h1>
            <p className="text-sm text-gray-500">{completedBill.bill_no}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => window.print()}>Print Invoice</Button>
          <Button variant="outline" onClick={() => setCompletedBill(null)}>New Bill</Button>
        </div>
        <div className="print-area" ref={printRef}>
          <InvoicePrint bill={completedBill} items={completedBill.items} cashier={cashier} settings={storeSettings} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-0px)] overflow-hidden">
      {/* Left: Product Search */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Billing</h1>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            className="pl-9"
            placeholder="Search by product name, brand or scan barcode…"
            value={query}
            onChange={e => searchProducts(e.target.value)}
          />
        </div>

        {results.length > 0 && (
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm divide-y divide-gray-100">
            {results.map(p => (
              <div key={p.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.brand} · {p.size} · {p.color} · Stock: {p.stock}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-900">{formatCurrency(p.price)}</span>
                  <Button size="sm" onClick={() => addToCart(p)}>
                    <Plus className="h-3 w-3" /> Add
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Card>
          <CardHeader><CardTitle className="text-sm">Customer (Optional)</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Input placeholder="Customer name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
            <Input placeholder="Phone number" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
          </CardContent>
        </Card>
      </div>

      {/* Right: Cart */}
      <div className="w-96 flex flex-col border-l border-gray-200 bg-white">
        <div className="flex items-center gap-2 border-b border-gray-200 p-5">
          <ShoppingCart className="h-5 w-5 text-indigo-600" />
          <h2 className="font-semibold text-gray-900">Cart ({cart.length} items)</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400">
              <ShoppingCart className="h-10 w-10 mb-2" />
              <p className="text-sm">Cart is empty</p>
            </div>
          )}
          {cart.map(item => (
            <div key={item.product.id} className="rounded-lg border border-gray-100 p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                  <p className="text-xs text-gray-500">{item.product.size} · {item.product.color}</p>
                </div>
                <button onClick={() => removeItem(item.product.id)}>
                  <Trash2 className="h-4 w-4 text-red-400 hover:text-red-600" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(item.product.id, item.qty - 1)}
                    className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="text-sm font-medium w-6 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.product.id, item.qty + 1)}
                    className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(item.subtotal)}</p>
                  <p className="text-xs text-gray-400">GST: {formatCurrency(item.gst_amount)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 p-4 space-y-3">
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST</span><span>{formatCurrency(gstTotal)}</span>
            </div>
            <div className="flex items-center justify-between text-gray-600">
              <span>Discount (₹)</span>
              <input
                type="number" min={0} value={discount}
                onChange={e => setDiscount(Number(e.target.value))}
                className="w-24 rounded border border-gray-300 px-2 py-0.5 text-right text-sm"
              />
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-1 border-t border-gray-200">
              <span>Total</span><span>{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Payment Mode</p>
            <div className="flex gap-2">
              {(['cash', 'upi', 'card'] as PaymentMode[]).map(m => (
                <button key={m}
                  onClick={() => setPaymentMode(m)}
                  className={`flex-1 rounded-lg border py-2 text-sm font-medium capitalize transition-colors ${
                    paymentMode === m ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >{m}</button>
              ))}
            </div>
            {paymentMode !== 'cash' && (
              <Input placeholder="Transaction / Reference ID" value={paymentRef}
                onChange={e => setPaymentRef(e.target.value)} />
            )}
          </div>

          <Button className="w-full" size="lg" onClick={handleCheckout}
            disabled={cart.length === 0 || submitting}>
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Generate Bill
          </Button>
        </div>
      </div>
    </div>
  )
}
