const LOW_STOCK = 5

// "Only 3 left", shown when a product is about to run out.
export default function LowStock({ stock, className = '' }) {
  if (!(stock > 0 && stock <= LOW_STOCK)) return null
  return (
    <p className={`font-semibold text-red-700 ${className}`}>
      Only {stock} left
    </p>
  )
}
