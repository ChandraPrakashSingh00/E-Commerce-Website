import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createOrder } from '../api'
import { useCart } from '../cart/useCart'
import EmptyCart from '../components/EmptyCart'
import Field from '../components/Field'
import OrderSummary from '../components/OrderSummary'
import { saveOrderToken } from '../storage'

export default function Checkout() {
  const { items, coupon, total, hasEnoughStock, clearCart, refreshCart } =
    useCart()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  // While submitting, keep this page up until the confirmation page opens.
  if (items.length === 0 && !submitting) return <EmptyCart />

  async function handleSubmit(event) {
    event.preventDefault()
    const customer = Object.fromEntries(new FormData(event.currentTarget))
    setSubmitting(true)
    setError(null)

    try {
      const { token } = await createOrder({
        customer,
        items: items.map(({ id, quantity }) => ({ productId: id, quantity })),
        couponCode: coupon?.code,
        total,
      })
      saveOrderToken(token)
      clearCart()
      navigate(`/orders/${token}`, {
        replace: true,
        state: { justPlaced: true },
      })
    } catch (err) {
      // 409: a price, the stock or the coupon changed, so show the latest cart.
      if (err.status === 409) await refreshCart().catch(() => {})
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <main className="page w-full pt-8 pb-16 lg:pt-10 lg:pb-20">
      <h1 className="text-4xl font-extrabold lg:text-5xl">Checkout</h1>
      <form
        onSubmit={handleSubmit}
        className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_24rem] lg:gap-12"
      >
        <fieldset disabled={submitting} className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-4 font-display text-xl font-bold">
            Delivery details
          </legend>
          <Field
            label="Full name"
            name="name"
            autoComplete="name"
            maxLength={100}
          />
          <Field
            label="Mobile number"
            name="phone"
            type="tel"
            autoComplete="tel-national"
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            title="10-digit mobile number, without +91"
          />
          <Field
            label="Address"
            name="address"
            autoComplete="street-address"
            maxLength={300}
            className="sm:col-span-2"
          />
          <Field
            label="City"
            name="city"
            autoComplete="address-level2"
            maxLength={100}
          />
          <Field
            label="PIN code"
            name="pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            pattern="[1-9][0-9]{5}"
            title="6-digit PIN code"
          />
        </fieldset>

        <section className="rounded-2xl bg-tile p-6">
          <h2 className="mb-4 text-xl font-bold">Your order</h2>
          <OrderSummary />
          <p className="mt-2 text-sm text-muted">Pay by cash on delivery.</p>
          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800"
            >
              {error}
            </p>
          )}
          {hasEnoughStock || submitting ? (
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-6 w-full"
            >
              {submitting ? 'Placing order…' : 'Place order'}
            </button>
          ) : (
            <>
              {!error && (
                <p className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800">
                  Some products do not have enough stock. Please check your cart.
                </p>
              )}
              <Link to="/cart" className="btn-primary mt-4 w-full">
                Change cart
              </Link>
            </>
          )}
        </section>
      </form>
    </main>
  )
}
