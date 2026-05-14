import type { Product, UserProfile } from '@/types'
import { DEMO_PRODUCTS, DEMO_BILLS } from './data'

const STOCK_KEY = 'demo_stock'
const BILLS_KEY = 'demo_bills'

function safe<T>(fn: () => T, fallback: T): T {
  try { return fn() } catch { return fallback }
}

export function getStockOverrides(): Record<number, number> {
  if (typeof window === 'undefined') return {}
  return safe(() => JSON.parse(localStorage.getItem(STOCK_KEY) || '{}'), {})
}

export function getProducts(): Product[] {
  const overrides = getStockOverrides()
  return DEMO_PRODUCTS.map(p => ({ ...p, stock: overrides[p.id] ?? p.stock }))
}

export function deductStock(productId: number, qty: number): void {
  const overrides = getStockOverrides()
  const base = DEMO_PRODUCTS.find(p => p.id === productId)?.stock ?? 0
  overrides[productId] = (overrides[productId] ?? base) - qty
  localStorage.setItem(STOCK_KEY, JSON.stringify(overrides))
}

export function adjustStock(productId: number, newStock: number): void {
  const overrides = getStockOverrides()
  overrides[productId] = newStock
  localStorage.setItem(STOCK_KEY, JSON.stringify(overrides))
}

export function getUserBills(): any[] {
  if (typeof window === 'undefined') return []
  return safe(() => JSON.parse(localStorage.getItem(BILLS_KEY) || '[]'), [])
}

export function getAllBills(): any[] {
  return [...getUserBills(), ...DEMO_BILLS]
}

export function saveBill(bill: any): void {
  const bills = getUserBills()
  bills.unshift(bill)
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills))
}

export function getDemoUser(): UserProfile | null {
  if (typeof window === 'undefined') return null
  return safe(() => {
    const match = document.cookie.match(/demo_session=([^;]+)/)
    if (!match) return null
    return JSON.parse(atob(match[1])) as UserProfile
  }, null)
}
