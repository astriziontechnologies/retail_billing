import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { SettingsClient } from './settings-client'
import { DEMO_STORE, DEMO_USERS } from '@/lib/mock/data'

export default async function SettingsPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get('demo_session')?.value
  const profile = session ? JSON.parse(atob(session)) : null

  if (profile?.role !== 'admin') redirect('/dashboard')

  return <SettingsClient initialSettings={DEMO_STORE} users={DEMO_USERS} />
}
