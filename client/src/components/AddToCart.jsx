import { maxQuantity, useCart } from '../cart/useCart'
import QuantityStepper from './QuantityStepper'

// "Add to cart", which turns into − 1 + once the product is in the cart.
export default function AddToCart({ product, className }) {
  const { quantityOf, addItem, setQuantity } = useCart()
  const quantity = quantityOf(product._id)

  if (product.stock === 0) {
    return (
      <p className="w-fit rounded-full bg-tile px-4 py-2.5 text-sm leading-5 font-semibold whitespace-nowrap text-muted">
        Out of stock
      </p>
    )
  }
  if (quantity > 0) {
    return (
      <QuantityStepper
        name={product.name}
        quantity={quantity}
        min={0}
        max={maxQuantity(product.stock)}
        onChange={(next) => setQuantity(product._id, next)}
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      aria-label={`Add ${product.name} to cart`}
      className={className}
    >
      Add to cart
    </button>
  )
}
