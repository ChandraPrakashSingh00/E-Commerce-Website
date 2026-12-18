import { useState } from 'react'
import { useCart } from '../cart/useCart'
import { formatPrice } from '../formatPrice'
import { useApi } from '../useApi'

// Type a coupon code, or pick one of the offers.
export default function CouponBox() {
  const { coupon, discount, applyCoupon, removeCoupon } = useCart()
  const { data: offers = [] } = useApi('/coupons')
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState(null)

  async function apply(code) {
    setChecking(true)
    setError(null)
    try {
      await applyCoupon(code)
    } catch (err) {
      setError(err.message)
    }
    setChecking(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    apply(new FormData(event.currentTarget).get('code').trim())
  }

  if (coupon) {
    return (
      <div className="flex items-center justify-between gap-4 rounded-xl bg-tint-sage px-4 py-3">
        <p role="status">
          <span className="font-semibold">{coupon.code} applied</span>
          <br />
          <span className="text-sm">You save {formatPrice(discount)}</span>
        </p>
        <button
          type="button"
          onClick={removeCoupon}
          aria-label={`Remove coupon ${coupon.code}`}
          className="text-sm font-semibold underline-offset-4 hover:underline"
        >
          Remove
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="coupon" className="mb-1.5 block text-sm font-medium">
        Coupon code
      </label>
      <div className="flex gap-2">
        <input
          id="coupon"
          name="code"
          required
          pattern=".*\S.*"
          title="Enter a coupon code"
          maxLength={30}
          autoComplete="off"
          autoCapitalize="characters"
          className="field min-w-0 flex-1 uppercase"
        />
        <button
          type="submit"
          disabled={checking}
          className="rounded-xl bg-brand px-5 font-semibold text-white transition-colors hover:bg-marigold hover:text-brand-dark disabled:opacity-60"
        >
          Apply
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {offers.length > 0 && (
        <ul className="mt-3 space-y-2">
          {offers.map(({ code, percent }) => (
            <li key={code}>
              <button
                type="button"
                disabled={checking}
                onClick={() => apply(code)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-dashed border-brand/40 px-4 py-2.5 text-left text-sm transition-colors hover:border-brand hover:bg-white"
              >
                <span>
                  <span className="font-semibold">{code}</span> gives {percent}%
                  off
                </span>
                <span className="font-semibold">Use</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
