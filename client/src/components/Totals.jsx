import { formatPrice } from '../formatPrice'

// The total to pay, and above it how a coupon changed it.
export default function Totals({ discount = 0, couponCode, total }) {
  return (
    <div className="space-y-2">
      {discount > 0 && (
        <>
          <p className="flex justify-between">
            Subtotal <span>{formatPrice(total + discount)}</span>
          </p>
          <p className="flex justify-between text-green-800">
            Coupon {couponCode} <span>−{formatPrice(discount)}</span>
          </p>
        </>
      )}
      <p className="flex justify-between text-2xl font-bold">
        Total <span>{formatPrice(total)}</span>
      </p>
    </div>
  )
}
