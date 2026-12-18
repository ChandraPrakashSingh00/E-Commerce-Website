import { formatPrice } from '../formatPrice'
import { percentOff } from '../percentOff'

// The price, with the old price crossed out next to it when there is one.
export default function Price({ product, className, oldClassName }) {
  return (
    <p className={className}>
      {formatPrice(product.price)}
      {percentOff(product) > 0 && (
        <>
          <span className="sr-only">, old price </span>
          <s className={oldClassName}>{formatPrice(product.mrp)}</s>
        </>
      )}
    </p>
  )
}
