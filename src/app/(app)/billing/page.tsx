import { cookies } from 'next/headers'
import { BillingClient } from './billing-client'
import { DEMO_STORE } from '@/lib/mock/data'

export default async function BillingPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get('demo_session')?.value
  const cashier = session ? JSON.parse(atob(session)) : null

  return <BillingClient cashier={cashier} storeSettings={DEMO_STORE} />
}
