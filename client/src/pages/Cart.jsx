import { Link } from 'react-router-dom'
import { maxQuantity, useCart } from '../cart/useCart'
import CouponBox from '../components/CouponBox'
import EmptyCart from '../components/EmptyCart'
import LowStock from '../components/LowStock'
import QuantityStepper from '../components/QuantityStepper'
import Totals from '../components/Totals'
import { formatPrice } from '../formatPrice'

function CartItem({ item }) {
  const { setQuantity } = useCart()
  const soldOut = item.stock === 0

  return (
    <li className="flex gap-4 py-5">
      <img
        src={item.image}
        alt=""
        width="112"
        height="112"
        className={`studio size-24 shrink-0 rounded-2xl object-contain p-2 sm:size-28 ${
          soldOut ? 'opacity-50' : ''
        }`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap justify-between gap-x-4">
          <div>
            <h2 className="text-lg leading-snug font-bold">
              <Link
                to={`/product/${item.id}`}
                className="transition-colors hover:text-amber-700"
              >
                {item.name}
              </Link>
            </h2>
            <p className="text-sm text-muted">{formatPrice(item.price)} each</p>
            <LowStock stock={item.stock} className="mt-1 text-sm" />
          </div>
          <p className="text-lg font-bold">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {soldOut ? (
            <p className="text-sm font-semibold text-red-700">Out of stock</p>
          ) : (
            <QuantityStepper
              name={item.name}
              quantity={item.quantity}
              max={maxQuantity(item.stock)}
              onChange={(quantity) => setQuantity(item.id, quantity)}
            />
          )}
          <button
            type="button"
            onClick={() => setQuantity(item.id, 0)}
            aria-label={`Remove ${item.name}`}
            className="text-sm text-muted underline underline-offset-4 hover:text-ink"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

export default function Cart() {
  const { items, count, coupon, discount, total, hasEnoughStock } = useCart()

  if (items.length === 0) return <EmptyCart />

  return (
    <main className="page w-full pt-8 pb-16 lg:pt-10 lg:pb-20">
      <h1 className="text-4xl font-extrabold lg:text-5xl">Your cart</h1>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>

        <section className="rounded-2xl bg-tile p-6 lg:sticky lg:top-26">
          <CouponBox />
          <p className="mt-6 mb-2 flex justify-between border-t border-line pt-5 text-muted">
            Items <span>{count}</span>
          </p>
          <Totals discount={discount} couponCode={coupon?.code} total={total} />
          {hasEnoughStock ? (
            <Link to="/checkout" className="btn-primary mt-6 w-full">
              Go to checkout
            </Link>
          ) : (
            <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
              Some products do not have enough stock. Remove them or lower the
              quantity to check out.
            </p>
          )}
        </section>
      </div>
    </main>
  )
}
