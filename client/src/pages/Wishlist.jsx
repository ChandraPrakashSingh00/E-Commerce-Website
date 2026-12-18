import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import LoadError from '../components/LoadError'
import Message from '../components/Message'
import ProductCard from '../components/ProductCard'
import { useApi } from '../useApi'
import { useWishlist } from '../wishlist/useWishlist'

function SavedProducts() {
  const { ids, remove } = useWishlist()
  const { data, previous, error, reload } = useApi(`/products?ids=${ids.join()}`)

  // Forget products that are no longer sold.
  useEffect(() => {
    if (!data) return
    const gone = ids.filter((id) => !data.some((p) => p._id === id))
    if (gone.length > 0) remove(gone)
  })

  if (error) {
    return (
      <LoadError
        title="Your wishlist could not be loaded"
        error={error}
        onRetry={reload}
      />
    )
  }

  const products = data ?? previous
  return (
    <main className="page w-full pt-8 pb-16 lg:pt-10 lg:pb-20">
      <h1 className="text-4xl font-extrabold lg:text-5xl">Your wishlist</h1>
      {products ? (
        <ul className="product-grid">
          {ids.map((id) => {
            const product = products.find((p) => p._id === id)
            return product && <ProductCard key={id} product={product} />
          })}
        </ul>
      ) : (
        <ul aria-hidden="true" className="product-grid">
          {ids.map((id) => (
            <li key={id} className="animate-pulse">
              <div className="aspect-square rounded-2xl bg-tile" />
              <div className="mt-3 h-4 w-3/4 rounded bg-tile" />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default function Wishlist() {
  const { ids } = useWishlist()

  if (ids.length === 0) {
    return (
      <Message
        title="Your wishlist is empty"
        action={
          <Link to="/" className="btn-primary">
            See all products
          </Link>
        }
      >
        Tap the heart on a product to save it here.
      </Message>
    )
  }
  return <SavedProducts />
}
