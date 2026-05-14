'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CheckCircle } from 'lucide-react'
import type { StoreSettings, UserProfile, UserRole } from '@/types'

interface Props { initialSettings: StoreSettings; users: UserProfile[] }

export function SettingsClient({ initialSettings, users: initialUsers }: Props) {
  const [settings, setSettings] = useState<Partial<StoreSettings>>(initialSettings)
  const [users, setUsers]       = useState<UserProfile[]>(initialUsers)
  const [saved, setSaved]       = useState(false)

  const f = (key: keyof StoreSettings, val: string) =>
    setSettings(prev => ({ ...prev, [key]: val }))

  function saveSettings() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function changeRole(userId: string, role: UserRole) {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u))
  }

  function toggleActive(user: UserProfile) {
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, is_active: !u.is_active } : u))
  }

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <Card>
        <CardHeader><CardTitle>Store Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Store Name</label>
              <Input value={settings.store_name ?? ''} onChange={e => f('store_name', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">GST Number</label>
              <Input value={settings.gst_number ?? ''} onChange={e => f('gst_number', e.target.value)} placeholder="33AABCU9603R1ZM" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <Input value={settings.phone ?? ''} onChange={e => f('phone', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <Input type="email" value={settings.email ?? ''} onChange={e => f('email', e.target.value)} />
            </div>
            <div className="col-span-2 space-y-1">
              <label className="text-sm font-medium text-gray-700">Address</label>
              <Input value={settings.address ?? ''} onChange={e => f('address', e.target.value)} />
            </div>
          </div>
          <Button onClick={saveSettings}>
            {saved && <CheckCircle className="h-4 w-4" />}
            {saved ? 'Saved!' : 'Save Settings'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>User Management</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-500">
                {['Name', 'Email', 'Role', 'Status', 'Actions'].map(h => (
                  <th key={h} className="pb-3 text-left font-medium pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map(user => (
                <tr key={user.id}>
                  <td className="py-3 pr-4 font-medium text-gray-800">{user.name}</td>
                  <td className="py-3 pr-4 text-gray-500 text-xs">{user.email}</td>
                  <td className="py-3 pr-4">
                    <Select value={user.role} onValueChange={v => changeRole(user.id, v as UserRole)}>
                      <SelectTrigger className="h-8 w-28 text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(['admin', 'manager', 'cashier'] as UserRole[]).map(r => (
                          <SelectItem key={r} value={r} className="capitalize text-xs">{r}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={user.is_active ? 'success' : 'secondary'}>
                      {user.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <Button size="sm" variant="ghost" onClick={() => toggleActive(user)}
                      className={user.is_active ? 'text-red-500 hover:text-red-700' : 'text-emerald-600'}>
                      {user.is_active ? 'Deactivate' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-gray-400">
            Demo mode — changes apply to this session only and reset on refresh.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
