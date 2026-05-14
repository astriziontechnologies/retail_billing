'use client'
import { useState } from 'react'
import { Plus, Search, Edit2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { formatCurrency } from '@/lib/utils'
import type { Product, ProductSize, UserRole } from '@/types'

const SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free']
const CATEGORIES = ['Shirts', 'T-Shirts', 'Trousers', 'Jeans', 'Kurtas', 'Jackets', 'Accessories']

interface Props { initialProducts: Product[]; userRole: UserRole }

const emptyForm = {
  name: '', brand: '', category: '', size: 'M' as ProductSize, color: '',
  price: '', gst_percent: '5', barcode: '', stock: '', low_stock_threshold: '5'
}

export function ProductsClient({ initialProducts, userRole }: Props) {
  const [products, setProducts]       = useState<Product[]>(initialProducts)
  const [query, setQuery]             = useState('')
  const [filterSize, setFilterSize]   = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [open, setOpen]               = useState(false)
  const [editing, setEditing]         = useState<Product | null>(null)
  const [form, setForm]               = useState(emptyForm)

  const canEdit = userRole === 'admin' || userRole === 'manager'

  const filtered = products.filter(p => {
    const q = query.toLowerCase()
    const matchQ   = !q || p.name.toLowerCase().includes(q) || (p.brand ?? '').toLowerCase().includes(q) || (p.barcode ?? '').includes(q)
    const matchSize = filterSize === 'all' || p.size === filterSize
    const matchCat  = filterCategory === 'all' || p.category === filterCategory
    return matchQ && matchSize && matchCat
  })

  function openAdd() { setEditing(null); setForm(emptyForm); setOpen(true) }
  function openEdit(p: Product) {
    setEditing(p)
    setForm({
      name: p.name, brand: p.brand ?? '', category: p.category ?? '', size: p.size,
      color: p.color ?? '', price: String(p.price), gst_percent: String(p.gst_percent),
      barcode: p.barcode ?? '', stock: String(p.stock), low_stock_threshold: String(p.low_stock_threshold)
    })
    setOpen(true)
  }

  function handleSave() {
    if (!form.name || !form.price) return
    const payload: Partial<Product> = {
      name: form.name, brand: form.brand || undefined, category: form.category || undefined,
      size: form.size, color: form.color || undefined, price: Number(form.price),
      gst_percent: Number(form.gst_percent), barcode: form.barcode || undefined,
      stock: Number(form.stock), low_stock_threshold: Number(form.low_stock_threshold),
      is_active: true,
    }
    if (editing) {
      setProducts(prev => prev.map(p => p.id === editing.id ? { ...p, ...payload } : p))
    } else {
      const newProduct = { id: Date.now(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...payload } as Product
      setProducts(prev => [newProduct, ...prev])
    }
    setOpen(false)
  }

  function handleDelete(id: number) {
    if (!confirm('Remove this product from the list?')) return
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const f = (key: keyof typeof form, val: string) => setForm(prev => ({ ...prev, [key]: val }))

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        {canEdit && <Button onClick={openAdd}><Plus className="h-4 w-4" /> Add Product</Button>}
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input className="pl-9" placeholder="Search name, brand, barcode…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <Select value={filterSize} onValueChange={setFilterSize}>
          <SelectTrigger className="w-32"><SelectValue placeholder="Size" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sizes</SelectItem>
            {SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {['Product', 'Brand', 'Size', 'Color', 'Price', 'GST', 'Stock', 'Barcode', ...(canEdit ? ['Actions'] : [])].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                <td className="px-4 py-3 text-gray-500">{p.brand ?? '—'}</td>
                <td className="px-4 py-3"><Badge variant="secondary">{p.size}</Badge></td>
                <td className="px-4 py-3 text-gray-600">{p.color ?? '—'}</td>
                <td className="px-4 py-3 font-semibold">{formatCurrency(p.price)}</td>
                <td className="px-4 py-3 text-gray-500">{p.gst_percent}%</td>
                <td className="px-4 py-3">
                  <Badge variant={p.stock <= p.low_stock_threshold ? 'warning' : 'success'}>{p.stock}</Badge>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-gray-400">{p.barcode ?? '—'}</td>
                {canEdit && (
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="text-gray-400 hover:text-indigo-600">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="text-gray-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="py-10 text-center text-gray-400">No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 space-y-1">
              <label className="text-xs font-medium text-gray-600">Product Name *</label>
              <Input value={form.name} onChange={e => f('name', e.target.value)} placeholder="e.g. Oxford Formal Shirt" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Brand</label>
              <Input value={form.brand} onChange={e => f('brand', e.target.value)} placeholder="Peter England" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Category</label>
              <Select value={form.category} onValueChange={v => f('category', v)}>
                <SelectTrigger><SelectValue placeholder="Select…" /></SelectTrigger>
                <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Size *</label>
              <Select value={form.size} onValueChange={v => f('size', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Color</label>
              <Input value={form.color} onChange={e => f('color', e.target.value)} placeholder="Blue" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Price (₹) *</label>
              <Input type="number" value={form.price} onChange={e => f('price', e.target.value)} placeholder="999" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">GST %</label>
              <Input type="number" value={form.gst_percent} onChange={e => f('gst_percent', e.target.value)} placeholder="5" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Stock</label>
              <Input type="number" value={form.stock} onChange={e => f('stock', e.target.value)} placeholder="10" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Low Stock Alert</label>
              <Input type="number" value={form.low_stock_threshold} onChange={e => f('low_stock_threshold', e.target.value)} placeholder="5" />
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-xs font-medium text-gray-600">Barcode</label>
              <Input value={form.barcode} onChange={e => f('barcode', e.target.value)} placeholder="PE-SH-001" />
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            <Button className="flex-1" onClick={handleSave}>
              {editing ? 'Save Changes' : 'Add Product'}
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
