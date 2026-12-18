import { useCart } from '../cart/useCart'
import { formatPrice } from '../formatPrice'
import Totals from './Totals'

export default function OrderSummary() {
  const { items, coupon, discount, total } = useCart()

  return (
    <>
      <ul className="mb-4 space-y-3 border-b border-line pb-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <img
              src={item.image}
              alt=""
              width="48"
              height="48"
              className="studio size-12 shrink-0 rounded-xl object-contain p-1"
            />
            <span className="flex-1 leading-snug">
              {item.name}{' '}
              <span className="whitespace-nowrap text-muted">
                × {item.quantity}
              </span>
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <Totals discount={discount} couponCode={coupon?.code} total={total} />
    </>
  )
}
