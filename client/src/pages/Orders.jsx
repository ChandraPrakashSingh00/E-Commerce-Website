import { Link } from 'react-router-dom'
import LoadError from '../components/LoadError'
import Message from '../components/Message'
import StatusBadge from '../components/StatusBadge'
import { formatDate } from '../formatDate'
import { formatPrice } from '../formatPrice'
import { savedOrderTokens } from '../storage'
import { useApi } from '../useApi'

const MAX_PHOTOS = 4

function OrderCard({ order }) {
  const photos = order.items.filter((item) => item.image).slice(0, MAX_PHOTOS)
  const [first, ...rest] = order.items

  return (
    <li className="group relative flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-line p-5 transition-colors hover:border-brand">
      <div className="flex gap-2">
        {photos.map((item) => (
          <img
            key={item.product}
            src={item.image}
            alt=""
            width="64"
            height="64"
            className="studio size-16 rounded-xl object-contain p-1.5"
          />
        ))}
      </div>
      <div className="min-w-48 flex-1">
        <h2 className="text-lg leading-snug font-bold">
          <Link
            to={`/orders/${order.token}`}
            className="transition-colors group-hover:text-amber-700 after:absolute after:inset-0"
          >
            {first.name}
            {rest.length > 0 && ` and ${rest.length} more`}
          </Link>
        </h2>
        <p className="mt-0.5 text-sm text-muted">
          Ordered on {formatDate(order.createdAt)}
        </p>
      </div>
      <div className="flex items-center gap-5">
        <StatusBadge status={order.status} />
        <span className="text-lg font-bold">{formatPrice(order.total)}</span>
      </div>
    </li>
  )
}

const emptyMessage = (
  <Message
    title="No orders yet"
    action={
      <Link to="/" className="btn-primary">
        Start shopping
      </Link>
    }
  >
    Orders you place from this browser will show up here.
  </Message>
)

function OrderList({ tokens }) {
  const {
    data: orders,
    error,
    reload,
  } = useApi(`/orders?tokens=${tokens.join()}`)

  if (error) {
    return (
      <LoadError
        title="Your orders could not be loaded"
        error={error}
        onRetry={reload}
      />
    )
  }
  if (orders?.length === 0) return emptyMessage

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-8 pb-16 sm:px-6 lg:pt-10 lg:pb-20">
      <h1 className="text-4xl font-extrabold lg:text-5xl">Your orders</h1>
      {orders ? (
        <ul className="mt-6 space-y-4">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </ul>
      ) : (
        <div aria-hidden="true" className="mt-6 animate-pulse space-y-4">
          {tokens.slice(0, 5).map((token) => (
            <div key={token} className="h-26 rounded-2xl bg-tile" />
          ))}
        </div>
      )}
    </main>
  )
}

export default function Orders() {
  const tokens = savedOrderTokens()
  return tokens.length > 0 ? <OrderList tokens={tokens} /> : emptyMessage
}
