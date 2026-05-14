'use client'
import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Download, TrendingUp, ShoppingBag, CreditCard } from 'lucide-react'
import { startOfMonth, format, startOfDay, endOfDay } from 'date-fns'
import { getAllBills } from '@/lib/mock/store'

type Tab = 'daily' | 'monthly' | 'product-wise' | 'summary'

export default function ReportsPage() {
  const [tab, setTab]           = useState<Tab>('daily')
  const [fromDate, setFromDate] = useState(format(startOfMonth(new Date()), 'yyyy-MM-dd'))
  const [toDate, setToDate]     = useState(format(new Date(), 'yyyy-MM-dd'))
  const [applied, setApplied]   = useState({ from: fromDate, to: toDate })

  const bills = useMemo(() => {
    const from = startOfDay(new Date(applied.from)).getTime()
    const to   = endOfDay(new Date(applied.to)).getTime()
    return getAllBills().filter(b => {
      const t = new Date(b.created_at).getTime()
      return t >= from && t <= to
    })
  }, [applied])

  const totalRevenue  = bills.reduce((s: number, b: any) => s + Number(b.total_amount), 0)
  const totalGST      = bills.reduce((s: number, b: any) => s + Number(b.gst_amount), 0)
  const totalDiscount = bills.reduce((s: number, b: any) => s + Number(b.discount), 0)

  const dailyMap: Record<string, number> = {}
  bills.forEach((b: any) => {
    const d = format(new Date(b.created_at), 'dd MMM')
    dailyMap[d] = (dailyMap[d] ?? 0) + Number(b.total_amount)
  })
  const dailyData = Object.entries(dailyMap).map(([day, sales]) => ({ day, sales })).reverse()

  const productMap: Record<string, { name: string; qty: number; revenue: number }> = {}
  bills.forEach((b: any) => {
    (b.bill_items ?? []).forEach((item: any) => {
      const k = `${item.product_name} (${item.size})`
      if (!productMap[k]) productMap[k] = { name: k, qty: 0, revenue: 0 }
      productMap[k].qty     += item.qty
      productMap[k].revenue += Number(item.subtotal)
    })
  })
  const productData = Object.values(productMap).sort((a, b) => b.revenue - a.revenue)

  const paymentBreakdown = bills.reduce((acc: Record<string, number>, b: any) => {
    acc[b.payment_mode] = (acc[b.payment_mode] ?? 0) + Number(b.total_amount)
    return acc
  }, {})

  const tabs: { key: Tab; label: string }[] = [
    { key: 'daily',        label: 'Daily Sales' },
    { key: 'monthly',      label: 'Bills List' },
    { key: 'product-wise', label: 'Product-wise' },
    { key: 'summary',      label: 'Summary' },
  ]

  return (
    <div className="p-6 space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">Reports</h1>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-500">From</label>
          <Input type="date" className="w-40" value={fromDate} onChange={e => setFromDate(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-500">To</label>
          <Input type="date" className="w-40" value={toDate} onChange={e => setToDate(e.target.value)} />
        </div>
        <Button onClick={() => setApplied({ from: fromDate, to: toDate })}>Apply</Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Revenue',  value: formatCurrency(totalRevenue),  icon: TrendingUp, color: 'text-indigo-600',  bg: 'bg-indigo-50' },
          { label: 'Total Bills',    value: String(bills.length),          icon: ShoppingBag,color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'GST Collected',  value: formatCurrency(totalGST),      icon: CreditCard, color: 'text-violet-600',  bg: 'bg-violet-50' },
          { label: 'Total Discount', value: formatCurrency(totalDiscount), icon: Download,   color: 'text-rose-600',    bg: 'bg-rose-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="pt-5">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className="text-lg font-bold text-gray-900">{value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-1 border-b border-gray-200">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              tab === t.key ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >{t.label}</button>
        ))}
      </div>

      {tab === 'daily' && (
        <Card>
          <CardHeader><CardTitle>Daily Sales Chart</CardTitle></CardHeader>
          <CardContent>
            {dailyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false}
                    tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v) => [formatCurrency(Number(v)), 'Sales']}
                    contentStyle={{ borderRadius: '8px', fontSize: '13px' }} />
                  <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <p className="text-gray-400 text-sm py-10 text-center">No data for this period</p>}
          </CardContent>
        </Card>
      )}

      {tab === 'monthly' && (
        <Card>
          <CardHeader><CardTitle>Bills ({bills.length})</CardTitle></CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-xs text-gray-500">
                    {['Bill No', 'Date', 'Cashier', 'Customer', 'Items', 'Payment', 'Amount'].map(h => (
                      <th key={h} className="pb-3 text-left font-medium pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {bills.map((b: any) => (
                    <tr key={b.id} className="hover:bg-gray-50">
                      <td className="py-3 pr-4 font-mono text-indigo-600 text-xs">{b.bill_no}</td>
                      <td className="py-3 pr-4 text-gray-500 text-xs">{formatDate(b.created_at)}</td>
                      <td className="py-3 pr-4 text-gray-700">{b.user_profiles?.name ?? '—'}</td>
                      <td className="py-3 pr-4 text-gray-600">{b.customer_name ?? '—'}</td>
                      <td className="py-3 pr-4 text-gray-600">{(b.bill_items ?? []).length}</td>
                      <td className="py-3 pr-4"><Badge variant="secondary" className="capitalize">{b.payment_mode}</Badge></td>
                      <td className="py-3 font-semibold text-gray-900">{formatCurrency(b.total_amount)}</td>
                    </tr>
                  ))}
                  {bills.length === 0 && (
                    <tr><td colSpan={7} className="py-8 text-center text-gray-400">No bills in this period</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {tab === 'product-wise' && (
        <Card>
          <CardHeader><CardTitle>Product-wise Sales</CardTitle></CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-500">
                  {['#', 'Product', 'Qty Sold', 'Revenue'].map(h => (
                    <th key={h} className="pb-3 text-left font-medium pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {productData.map((p, i) => (
                  <tr key={p.name} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 text-gray-400">{i + 1}</td>
                    <td className="py-3 pr-4 font-medium text-gray-800">{p.name}</td>
                    <td className="py-3 pr-4 text-gray-600">{p.qty}</td>
                    <td className="py-3 font-semibold text-gray-900">{formatCurrency(p.revenue)}</td>
                  </tr>
                ))}
                {productData.length === 0 && (
                  <tr><td colSpan={4} className="py-8 text-center text-gray-400">No data</td></tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {tab === 'summary' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Payment Mode Breakdown</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(paymentBreakdown).map(([mode, amount]) => (
                <div key={mode} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="capitalize">{mode}</Badge>
                    <span className="text-gray-600">{bills.filter((b: any) => b.payment_mode === mode).length} bills</span>
                  </div>
                  <span className="font-semibold">{formatCurrency(amount as number)}</span>
                </div>
              ))}
              {Object.keys(paymentBreakdown).length === 0 && (
                <p className="text-sm text-gray-400">No data</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Revenue Summary</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              {[
                { label: 'Gross Sales (excl. GST)', value: formatCurrency(totalRevenue - totalGST) },
                { label: 'GST Collected',           value: formatCurrency(totalGST) },
                { label: 'Discounts Given',         value: formatCurrency(totalDiscount) },
                { label: 'Net Revenue',             value: formatCurrency(totalRevenue) },
                { label: 'Avg Bill Value',          value: bills.length ? formatCurrency(totalRevenue / bills.length) : '₹0' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-gray-700">
                  <span>{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
