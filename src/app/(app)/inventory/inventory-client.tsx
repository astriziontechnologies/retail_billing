'use client'
import { useState, useEffect } from 'react'
import { AlertTriangle, ArrowDownCircle, ArrowUpCircle, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { formatDate } from '@/lib/utils'
import { adjustStock } from '@/lib/mock/store'
import type { Product, UserRole } from '@/types'

interface Movement {
  id: number
  productName: string
  size: string
  color: string
  type: 'in' | 'adjustment'
  qty: number
  reason: string
  by: string
  created_at: string
}

interface Props {
  initialProducts: Product[]
  userRole: UserRole
  userId: string
}

export function InventoryClient({ initialProducts, userRole, userId }: Props) {
  const [products, setProducts]         = useState<Product[]>(initialProducts)
  const [movements, setMovements]       = useState<Movement[]>([])
  const [showHistory, setShowHistory]   = useState(false)
  const [adjustOpen, setAdjustOpen]     = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [adjustType, setAdjustType]     = useState<'in' | 'adjustment'>('in')
  const [adjustQty, setAdjustQty]       = useState('')
  const [adjustReason, setAdjustReason] = useState('')

  // Apply localStorage stock overrides on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('demo_stock')
      if (stored) {
        const overrides: Record<number, number> = JSON.parse(stored)
        setProducts(prev => prev.map(p => p.id in overrides ? { ...p, stock: overrides[p.id] } : p))
      }
    } catch {}
  }, [])

  const canAdjust    = userRole === 'admin' || userRole === 'manager'
  const lowStockItems = products.filter(p => p.stock <= p.low_stock_threshold)

  function openAdjust(p: Product, type: 'in' | 'adjustment') {
    setSelectedProduct(p)
    setAdjustType(type)
    setAdjustQty('')
    setAdjustReason('')
    setAdjustOpen(true)
  }

  function handleAdjust() {
    if (!selectedProduct || !adjustQty) return
    const qty      = Number(adjustQty)
    const newStock = adjustType === 'in'
      ? selectedProduct.stock + qty
      : Math.max(0, selectedProduct.stock + qty)

    adjustStock(selectedProduct.id, newStock)
    setProducts(prev => prev.map(p => p.id === selectedProduct.id ? { ...p, stock: newStock } : p))
    setMovements(prev => [{
      id:          Date.now(),
      productName: selectedProduct.name,
      size:        selectedProduct.size,
      color:       selectedProduct.color ?? '—',
      type:        adjustType,
      qty,
      reason:      adjustReason || '—',
      by:          userId,
      created_at:  new Date().toISOString(),
    }, ...prev])
    setAdjustOpen(false)
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        <Button variant="outline" onClick={() => setShowHistory(h => !h)}>
          <History className="h-4 w-4" /> {showHistory ? 'Show Stock' : 'Movement History'}
        </Button>
      </div>

      {lowStockItems.length > 0 && (
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>{lowStockItems.length} product{lowStockItems.length > 1 ? 's' : ''}</strong> below low-stock threshold
          </p>
        </div>
      )}

      {!showHistory ? (
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Product', 'Brand', 'Size', 'Color', 'Stock', 'Threshold', 'Status', ...(canAdjust ? ['Actions'] : [])].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => {
                const isLow = p.stock <= p.low_stock_threshold
                return (
                  <tr key={p.id} className={isLow ? 'bg-amber-50/50' : 'hover:bg-gray-50'}>
                    <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                    <td className="px-4 py-3 text-gray-500">{p.brand ?? '—'}</td>
                    <td className="px-4 py-3"><Badge variant="secondary">{p.size}</Badge></td>
                    <td className="px-4 py-3 text-gray-600">{p.color ?? '—'}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{p.stock}</td>
                    <td className="px-4 py-3 text-gray-500">{p.low_stock_threshold}</td>
                    <td className="px-4 py-3">
                      <Badge variant={isLow ? 'warning' : 'success'}>
                        {isLow ? 'Low Stock' : 'In Stock'}
                      </Badge>
                    </td>
                    {canAdjust && (
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button onClick={() => openAdjust(p, 'in')} title="Stock In"
                            className="text-emerald-500 hover:text-emerald-700">
                            <ArrowUpCircle className="h-5 w-5" />
                          </button>
                          <button onClick={() => openAdjust(p, 'adjustment')} title="Adjust"
                            className="text-indigo-400 hover:text-indigo-600">
                            <ArrowDownCircle className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <Card>
          <CardHeader><CardTitle>Stock Movement History</CardTitle></CardHeader>
          <CardContent>
            {movements.length === 0 ? (
              <p className="text-sm text-gray-400 py-4 text-center">No movements recorded this session</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-xs text-gray-500">
                      {['Product', 'Type', 'Qty', 'Reason', 'Date'].map(h => (
                        <th key={h} className="pb-3 text-left font-medium pr-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {movements.map(m => (
                      <tr key={m.id} className="hover:bg-gray-50">
                        <td className="py-3 pr-4 font-medium text-gray-800">
                          {m.productName}<br />
                          <span className="text-xs text-gray-500">{m.size} · {m.color}</span>
                        </td>
                        <td className="py-3 pr-4">
                          <Badge variant={m.type === 'in' ? 'success' : 'secondary'} className="capitalize">{m.type}</Badge>
                        </td>
                        <td className="py-3 pr-4 font-semibold">{m.qty}</td>
                        <td className="py-3 pr-4 text-gray-500">{m.reason}</td>
                        <td className="py-3 text-gray-400 text-xs">{formatDate(m.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Dialog open={adjustOpen} onOpenChange={setAdjustOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{adjustType === 'in' ? 'Stock In' : 'Stock Adjustment'}</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-3 text-sm">
                <p className="font-medium text-gray-800">{selectedProduct.name}</p>
                <p className="text-gray-500">{selectedProduct.size} · {selectedProduct.color} · Current stock: <strong>{selectedProduct.stock}</strong></p>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">
                  {adjustType === 'in' ? 'Quantity to Add' : 'Quantity Change (+ or -)'}
                </label>
                <Input type="number" value={adjustQty} onChange={e => setAdjustQty(e.target.value)}
                  placeholder={adjustType === 'in' ? '10' : '-5 or +10'} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Reason</label>
                <Input value={adjustReason} onChange={e => setAdjustReason(e.target.value)}
                  placeholder="e.g. New stock received, Damaged goods" />
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleAdjust}>Confirm</Button>
                <Button variant="outline" onClick={() => setAdjustOpen(false)}>Cancel</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
