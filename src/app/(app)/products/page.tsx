import { cookies } from 'next/headers'
import { ProductsClient } from './products-client'
import { DEMO_PRODUCTS } from '@/lib/mock/data'

export default async function ProductsPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get('demo_session')?.value
  const profile = session ? JSON.parse(atob(session)) : null

  return <ProductsClient initialProducts={DEMO_PRODUCTS} userRole={profile?.role ?? 'cashier'} />
}
