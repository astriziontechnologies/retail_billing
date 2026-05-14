'use client'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DashboardChart } from './dashboard-chart'
import { formatCurrency, formatDate } from '@/lib/utils'
import { ShoppingBag, Package, AlertTriangle, TrendingUp } from 'lucide-react'
import { DEMO_PRODUCTS, DEMO_BILLS } from '@/lib/mock/data'
import { getUserBills } from '@/lib/mock/store'

export default function DashboardPage() {
  const [todayBills, setTodayBills]   = useState<any[]>([])
  const [recentBills, setRecentBills] = useState<any[]>([])

  useEffect(() => {
    const today      = new Date().toISOString().slice(0, 10)
    const userBills  = getUserBills()
    const allBills   = [...userBills, ...DEMO_BILLS]
    const todaysOnly = allBills.filter(b => b.created_at.startsWith(today))
    setTodayBills(todaysOnly)
    setRecentBills(allBills.slice(0, 10))
  }, [])

  const lowStockItems = DEMO_PRODUCTS.filter(p => p.stock <= p.low_stock_threshold).slice(0, 5)
  const todaySales    = todayBills.reduce((s, b) => s + Number(b.total_amount), 0)

  const stats = [
    { label: "Today's Sales",  value: formatCurrency(todaySales),          icon: TrendingUp,  color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Total Products', value: String(DEMO_PRODUCTS.length),        icon: Package,     color: 'text-emerald-600',bg: 'bg-emerald-50' },
    { label: 'Bills Today',    value: String(todayBills.length),            icon: ShoppingBag, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Low Stock Items',value: String(lowStockItems.length),         icon: AlertTriangle,color:'text-amber-600',  bg: 'bg-amber-50' },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">{formatDate(new Date())}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <CardContent className="pt-5">
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Sales – Last 7 Days</CardTitle></CardHeader>
          <CardContent><DashboardChart /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {lowStockItems.map(p => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-gray-800">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.size} · {p.color}</p>
                </div>
                <Badge variant="warning">{p.stock} left</Badge>
              </div>
            ))}
            {lowStockItems.length === 0 && <p className="text-sm text-gray-500">All items well stocked</p>}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Transactions</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs text-gray-500">
                  {['Bill No','Cashier','Amount','Mode','Time'].map(h => (
                    <th key={h} className="pb-3 font-medium pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBills.map(bill => (
                  <tr key={bill.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 font-mono font-medium text-indigo-600 text-xs">{bill.bill_no}</td>
                    <td className="py-3 pr-4 text-gray-700">{bill.user_profiles?.name ?? '—'}</td>
                    <td className="py-3 pr-4 font-semibold text-gray-900">{formatCurrency(Number(bill.total_amount))}</td>
                    <td className="py-3 pr-4">
                      <Badge variant={bill.payment_mode === 'cash' ? 'success' : 'default'} className="capitalize">
                        {bill.payment_mode}
                      </Badge>
                    </td>
                    <td className="py-3 text-gray-500 text-xs">
                      {new Date(bill.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                ))}
                {recentBills.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-gray-400">No transactions yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
