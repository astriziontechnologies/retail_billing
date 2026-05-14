import { cookies } from 'next/headers'
import { InventoryClient } from './inventory-client'
import { DEMO_PRODUCTS } from '@/lib/mock/data'

export default async function InventoryPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get('demo_session')?.value
  const profile = session ? JSON.parse(atob(session)) : null

  return (
    <InventoryClient
      initialProducts={DEMO_PRODUCTS}
      userRole={profile?.role ?? 'cashier'}
      userId={profile?.id ?? ''}
    />
  )
}
