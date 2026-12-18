import { useWishlist } from '../wishlist/useWishlist'

// A heart that saves the product. With `showText` it is a full button.
export default function WishlistButton({ product, showText, className = '' }) {
  const { ids, toggle } = useWishlist()
  const saved = ids.includes(product._id)

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={() => toggle(product._id)}
      className={`inline-flex items-center justify-center rounded-full bg-white font-semibold transition-colors ${
        showText
          ? 'gap-2.5 border border-line px-6 py-3.5 hover:border-brand'
          : 'size-10 shadow-sm hover:text-red-600'
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`size-5 transition-transform ${
          saved ? 'scale-110 fill-red-600 stroke-red-600' : 'fill-none stroke-current'
        }`}
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.5C7 16.6 3 13.2 3 8.9 3 6 5.2 4 7.7 4c1.7 0 3.3.9 4.3 2.5C13 4.9 14.6 4 16.3 4 18.8 4 21 6 21 8.9c0 4.3-4 7.7-9 11.6z" />
      </svg>
      {showText && (saved ? 'Saved to wishlist' : 'Add to wishlist')}
    </button>
  )
}
