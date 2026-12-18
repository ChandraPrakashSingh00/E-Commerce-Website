import { useCallback, useEffect } from 'react'
import { getCoupon, getProductsByIds } from '../api'
import { readCoupon, readList } from '../storage'
import { useSaved } from '../useSaved'
import { CartContext, MAX_QUANTITY, maxQuantity } from './useCart'

const CART_KEY = 'cart'
const COUPON_KEY = 'coupon'

export default function CartProvider({ children }) {
  const [items, setItems] = useSaved(CART_KEY, readList)
  const [coupon, setCoupon] = useSaved(COUPON_KEY, readCoupon)

  // A saved cart can be days old: get the latest prices and stock, and drop
  // products that are no longer sold.
  const refreshItems = useCallback(async () => {
    const ids = readList(CART_KEY).map((item) => item.id)
    if (ids.length === 0) return

    const products = await getProductsByIds(ids)
    const productsById = new Map(products.map((p) => [p._id, p]))

    setItems((current) =>
      current.flatMap((item) => {
        if (!ids.includes(item.id)) return [item]
        const product = productsById.get(item.id)
        if (!product) return []
        const { name, price, image, stock } = product
        return [{ ...item, name, price, image, stock }]
      }),
    )
  }, [setItems])

  const refreshCoupon = useCallback(async () => {
    const saved = readCoupon(COUPON_KEY)
    if (!saved) return
    try {
      setCoupon(await getCoupon(saved.code))
    } catch (err) {
      if (err.status !== 404) throw err
      setCoupon(null) // it has been stopped
    }
  }, [setCoupon])

  const refreshCart = useCallback(
    () => Promise.all([refreshItems(), refreshCoupon()]),
    [refreshItems, refreshCoupon],
  )

  useEffect(() => {
    // If this fails the saved cart still works; the server checks everything
    // again when the order is placed.
    // oxlint-disable-next-line react/set-state-in-effect -- set after the request, not synchronously
    refreshCart().catch(() => {})
  }, [refreshCart])

  function addItem({ _id, name, price, image, stock }) {
    setItems((current) =>
      current.some((item) => item.id === _id)
        ? current
        : [...current, { id: _id, name, price, image, stock, quantity: 1 }],
    )
  }

  function setQuantity(id, quantity) {
    setItems((current) =>
      quantity < 1
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
              : item,
          ),
    )
  }

  function clearCart() {
    setItems([])
    setCoupon(null)
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  // The server works out the discount in the same way, see routes/orders.js.
  const discount = Math.round((subtotal * (coupon?.percent ?? 0)) / 100)

  const cart = {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    coupon,
    discount,
    total: subtotal - discount,
    hasEnoughStock: items.every(
      (item) => item.quantity <= maxQuantity(item.stock),
    ),
    quantityOf: (id) => items.find((item) => item.id === id)?.quantity ?? 0,
    addItem,
    setQuantity,
    clearCart,
    refreshCart,
    applyCoupon: async (code) => setCoupon(await getCoupon(code)),
    removeCoupon: () => setCoupon(null),
  }

  return <CartContext value={cart}>{children}</CartContext>
}
