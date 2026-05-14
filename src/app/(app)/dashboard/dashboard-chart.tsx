'use client'
import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatCurrency } from '@/lib/utils'
import { DEMO_BILLS } from '@/lib/mock/data'
import { getUserBills } from '@/lib/mock/store'
import { subDays, format, startOfDay, endOfDay } from 'date-fns'

export function DashboardChart() {
  const data = useMemo(() => {
    const allBills = [...getUserBills(), ...DEMO_BILLS]
    return Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), 6 - i)
      const dayStart = startOfDay(date).getTime()
      const dayEnd   = endOfDay(date).getTime()
      const sales = allBills
        .filter(b => {
          const t = new Date(b.created_at).getTime()
          return t >= dayStart && t <= dayEnd
        })
        .reduce((s: number, b: { total_amount: number }) => s + Number(b.total_amount), 0)
      return { day: format(date, 'EEE'), sales }
    })
  }, [])

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false}
          tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
        <Tooltip
          formatter={(value) => [formatCurrency(Number(value)), 'Sales']}
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '13px' }}
        />
        <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
