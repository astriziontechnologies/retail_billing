import { formatCurrency, formatDate } from '@/lib/utils'
import type { CartItem, StoreSettings, UserProfile } from '@/types'

interface Props {
  bill: any
  items: CartItem[]
  cashier: UserProfile | null
  settings: StoreSettings | null
}

export function InvoicePrint({ bill, items, cashier, settings }: Props) {
  return (
    <div className="mx-auto max-w-2xl bg-white p-8 print:p-4 print:shadow-none shadow-lg rounded-xl border border-gray-200">
      {/* Header */}
      <div className="text-center mb-6 border-b border-gray-200 pb-5">
        <h1 className="text-2xl font-bold text-gray-900">{settings?.store_name ?? 'Fashion Hub'}</h1>
        {settings?.address && <p className="text-sm text-gray-500 mt-1">{settings.address}</p>}
        <div className="flex justify-center gap-6 mt-2 text-sm text-gray-500">
          {settings?.phone && <span>Ph: {settings.phone}</span>}
          {settings?.email && <span>{settings.email}</span>}
        </div>
        {settings?.gst_number && (
          <p className="mt-2 text-sm font-medium text-gray-700">GSTIN: {settings.gst_number}</p>
        )}
      </div>

      {/* Bill Meta */}
      <div className="grid grid-cols-2 gap-4 mb-5 text-sm">
        <div className="space-y-1">
          <div className="flex gap-2"><span className="text-gray-500 w-24">Bill No:</span><span className="font-semibold">{bill.bill_no}</span></div>
          <div className="flex gap-2"><span className="text-gray-500 w-24">Date:</span><span>{formatDate(bill.created_at ?? new Date())}</span></div>
          <div className="flex gap-2"><span className="text-gray-500 w-24">Cashier:</span><span>{cashier?.name}</span></div>
        </div>
        <div className="space-y-1">
          {bill.customer_name && (
            <div className="flex gap-2"><span className="text-gray-500 w-24">Customer:</span><span>{bill.customer_name}</span></div>
          )}
          {bill.customer_phone && (
            <div className="flex gap-2"><span className="text-gray-500 w-24">Phone:</span><span>{bill.customer_phone}</span></div>
          )}
          <div className="flex gap-2"><span className="text-gray-500 w-24">Payment:</span>
            <span className="capitalize font-medium">{bill.payment_mode}</span>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full text-sm mb-5">
        <thead>
          <tr className="border-y border-gray-200 bg-gray-50">
            <th className="py-2 px-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">#</th>
            <th className="py-2 px-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">Item</th>
            <th className="py-2 px-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wide">Qty</th>
            <th className="py-2 px-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wide">Rate</th>
            <th className="py-2 px-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wide">GST</th>
            <th className="py-2 px-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wide">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item, idx) => (
            <tr key={item.product.id}>
              <td className="py-2.5 px-3 text-gray-500">{idx + 1}</td>
              <td className="py-2.5 px-3">
                <p className="font-medium text-gray-900">{item.product.name}</p>
                <p className="text-xs text-gray-500">{item.product.size} · {item.product.color}</p>
              </td>
              <td className="py-2.5 px-3 text-center">{item.qty}</td>
              <td className="py-2.5 px-3 text-right">{formatCurrency(item.unit_price)}</td>
              <td className="py-2.5 px-3 text-right">
                <span>{item.gst_percent}%</span>
                <br /><span className="text-xs text-gray-500">{formatCurrency(item.gst_amount)}</span>
              </td>
              <td className="py-2.5 px-3 text-right font-semibold">{formatCurrency(item.subtotal)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="ml-auto w-64 space-y-1.5 text-sm border-t border-gray-200 pt-3">
        <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatCurrency(bill.subtotal)}</span></div>
        <div className="flex justify-between text-gray-600"><span>GST Total</span><span>{formatCurrency(bill.gst_amount)}</span></div>
        {Number(bill.discount) > 0 && (
          <div className="flex justify-between text-emerald-600"><span>Discount</span><span>- {formatCurrency(bill.discount)}</span></div>
        )}
        <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-200 pt-1.5">
          <span>Grand Total</span><span>{formatCurrency(bill.total_amount)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-xs text-gray-400 border-t border-gray-100 pt-4">
        <p>Thank you for shopping with us! Visit again.</p>
        <p className="mt-1">This is a computer-generated invoice.</p>
      </div>
    </div>
  )
}
