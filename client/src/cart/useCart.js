import { createContext, useContext } from 'react'

export const MAX_QUANTITY = 10

// The most that one customer can buy of a product. A cart saved before stock was
// counted has no stock yet; it is filled in as soon as the cart is refreshed.
export const maxQuantity = (stock = MAX_QUANTITY) =>
  Math.min(stock, MAX_QUANTITY)

export const CartContext = createContext(null)

export const useCart = () => useContext(CartContext)
