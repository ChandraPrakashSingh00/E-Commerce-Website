import { Link, useLocation, useParams } from 'react-router-dom'
import { CATEGORIES, findCategory } from '../categories'
import CategoryPhoto from '../components/CategoryPhoto'
import LoadError from '../components/LoadError'
import Message from '../components/Message'
import OrderTracker from '../components/OrderTracker'
import Totals from '../components/Totals'
import { formatDateTime } from '../formatDate'
import { formatPrice } from '../formatPrice'
import { useApi } from '../useApi'

function OrderItem({ item }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <img
        src={item.image}
        alt=""
        width="80"
        height="80"
        className="studio size-20 shrink-0 rounded-2xl object-contain p-2"
      />
      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-semibold">
          <Link
            to={`/product/${item.product}`}
            className="transition-colors hover:text-amber-700"
          >
            {item.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {formatPrice(item.price)} × {item.quantity}
        </p>
      </div>
      <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
    </li>
  )
}

export default function OrderDetail() {
  const { token } = useParams()
  const justPlaced = useLocation().state?.justPlaced
  const { data, error, reload } = useApi(
    `/orders?${new URLSearchParams({ tokens: token })}`,
  )

  if (error) {
    return (
      <LoadError
        title="This order could not be loaded"
        error={error}
        onRetry={reload}
      />
    )
  }
  if (!data) {
    return (
      <div
        aria-hidden="true"
        className="page w-full animate-pulse space-y-6 py-10"
      >
        <div className="h-10 w-64 rounded-xl bg-tile" />
        <div className="h-28 rounded-2xl bg-tile" />
        <div className="h-64 rounded-2xl bg-tile" />
      </div>
    )
  }

  const [order] = data
  if (!order) {
    return (
      <Message
        title="Order not found"
        action={
          <Link to="/orders" className="btn-primary">
            See your orders
          </Link>
        }
      >
        Check that the link is complete.
      </Message>
    )
  }

  const { customer, items } = order

  const summary = (
    <div className="page w-full pt-8 pb-16 lg:pt-10 lg:pb-20">
      {!justPlaced && (
        <>
          <Link
            to="/orders"
            className="text-sm text-muted underline-offset-4 hover:underline"
          >
            ← Your orders
          </Link>
          <h1 className="mt-3 text-4xl font-extrabold lg:text-5xl">
            Order details
          </h1>
        </>
      )}
      <p className="mt-4 flex flex-wrap gap-x-6 text-muted">
        <span>{formatDateTime(order.createdAt)}</span>
        <span>
          Order ID{' '}
          <span className="font-mono text-sm text-ink">{order._id}</span>
        </span>
      </p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <div className="space-y-10">
          <section aria-label="Order status">
            {order.status === 'Cancelled' ? (
              <p className="rounded-2xl bg-tint-peach px-6 py-4 font-semibold">
                This order was cancelled.
              </p>
            ) : (
              <OrderTracker status={order.status} />
            )}
          </section>
          <section>
            <h2 className="text-xl font-bold">Items</h2>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <OrderItem key={item.product} item={item} />
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6 rounded-2xl bg-tile p-6">
          <div>
            <Totals
              discount={order.discount}
              couponCode={order.couponCode}
              total={order.total}
            />
            <p className="mt-1 text-sm text-muted">Cash on delivery</p>
          </div>
          <div className="border-t border-line pt-6">
            <h2 className="text-xl font-bold">Delivering to</h2>
            <address className="mt-2 break-words text-muted not-italic">
              <span className="font-semibold text-ink">{customer.name}</span>
              <br />
              {customer.address}
              <br />
              {customer.city} {customer.pincode}
              <br />
              {customer.phone}
            </address>
          </div>
          <Link to="/" className="btn-primary w-full">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  )

  return (
    <main>
      {justPlaced && (
        <div className="relative overflow-hidden bg-brand-dark text-white">
          <CategoryPhoto
            category={findCategory(items[0].category) ?? CATEGORIES[0]}
          />
          <div className="page relative py-14 lg:py-20">
            <h1 className="text-5xl leading-none font-extrabold lg:text-7xl">
              Order placed
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/90 lg:text-xl">
              Thank you, {customer.name}. Keep {formatPrice(order.total)} ready
              to pay on delivery.
            </p>
          </div>
        </div>
      )}
      {summary}
    </main>
  )
}
