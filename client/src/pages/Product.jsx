import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../cart/useCart'
import { categoryPath } from '../categories'
import AddToCart from '../components/AddToCart'
import LoadError from '../components/LoadError'
import LowStock from '../components/LowStock'
import Message from '../components/Message'
import Price from '../components/Price'
import ProductCard from '../components/ProductCard'
import Reviews from '../components/Reviews'
import Stars from '../components/Stars'
import WishlistButton from '../components/WishlistButton'
import { percentOff } from '../percentOff'
import { useApi } from '../useApi'

function Gallery({ product }) {
  const images = product.images?.length ? product.images : [product.image]
  const [selected, setSelected] = useState(0)

  return (
    <div>
      <div className="studio rounded-2xl p-6 sm:p-10">
        <img
          src={images[selected]}
          alt={product.name}
          width="1000"
          height="1000"
          className="aspect-square w-full mask-b-from-95% object-contain"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid max-w-81 grid-cols-4 gap-3 sm:max-w-89">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Photo ${index + 1}`}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className="studio aspect-square rounded-xl p-2 ring-brand transition-shadow aria-pressed:ring-2"
            >
              <img src={image} alt="" className="size-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function RelatedProducts({ product }) {
  const { category } = product
  const { data = [] } = useApi(`/products?${new URLSearchParams({ category })}`)
  const others = data.filter((p) => p._id !== product._id).slice(0, 4)
  if (others.length === 0) return null

  return (
    <section className="mt-16 lg:mt-20">
      <h2 className="text-3xl font-extrabold lg:text-4xl">More in {category}</h2>
      <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
        {others.map((other) => (
          <ProductCard key={other._id} product={other} />
        ))}
      </ul>
    </section>
  )
}

function ProductDetails({ product, onReviewAdded }) {
  const { quantityOf } = useCart()
  const { reviews } = product
  const discount = percentOff(product)
  const average =
    reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)

  return (
    <main className="page w-full pt-6 pb-16 lg:pt-8 lg:pb-20">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link to="/" className="underline-offset-4 hover:underline">
          All products
        </Link>
        <span aria-hidden="true"> / </span>
        <Link
          to={categoryPath(product.category)}
          className="underline-offset-4 hover:underline"
        >
          {product.category}
        </Link>
      </nav>

      <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <Gallery product={product} />
        <div className="lg:pt-6">
          <h1 className="text-5xl leading-none font-extrabold text-balance lg:text-6xl">
            {product.name}
          </h1>
          <Link
            to="#reviews"
            className="mt-4 inline-flex items-center gap-2 text-muted underline-offset-4 hover:underline"
          >
            <Stars rating={average} size="size-5" />
            {reviews.length > 0
              ? `${average.toFixed(1)} from ${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'}`
              : 'No reviews yet'}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Price
              product={product}
              className="flex items-baseline gap-3 text-3xl font-bold"
              oldClassName="text-xl font-normal text-muted"
            />
            {discount > 0 && (
              <p className="rounded-full bg-marigold px-3 py-1 text-sm font-bold text-brand-dark">
                {discount}% off
              </p>
            )}
          </div>
          <LowStock stock={product.stock} className="mt-2" />
          <p className="mt-4 max-w-prose text-lg text-muted">
            {product.description}
          </p>
          <div className="mt-8 flex min-h-12 flex-wrap items-center gap-4">
            <AddToCart product={product} className="btn-primary px-10" />
            {quantityOf(product._id) > 0 && (
              <Link to="/cart" className="btn-primary px-10">
                Go to cart
              </Link>
            )}
            <WishlistButton product={product} showText />
          </div>
          <p className="mt-6 border-t border-line pt-6 text-muted">
            Pay by cash on delivery.
          </p>
        </div>
      </div>

      <Reviews
        productId={product._id}
        reviews={reviews}
        average={average}
        onAdded={onReviewAdded}
      />
      <RelatedProducts product={product} />
    </main>
  )
}

export default function Product() {
  const { id } = useParams()
  const { data: product, error, reload } = useApi(`/products/${id}`)

  if (error?.status === 404) {
    return (
      <Message
        title="Product not found"
        action={
          <Link to="/" className="btn-primary">
            See all products
          </Link>
        }
      >
        It may have been removed from the store.
      </Message>
    )
  }
  if (error) {
    return (
      <LoadError
        title="This product could not be loaded"
        error={error}
        onRetry={reload}
      />
    )
  }
  if (!product) {
    return (
      <div className="page w-full animate-pulse pt-6 pb-16 lg:pt-8 lg:pb-20" aria-hidden="true">
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="aspect-square rounded-2xl bg-tile" />
          <div className="space-y-5 lg:pt-6">
            <div className="h-12 w-3/4 rounded-xl bg-tile" />
            <div className="h-8 w-1/3 rounded-xl bg-tile" />
            <div className="h-20 rounded-xl bg-tile" />
          </div>
        </div>
      </div>
    )
  }
  // The key starts the gallery and the review form fresh for each product.
  return (
    <ProductDetails key={product._id} product={product} onReviewAdded={reload} />
  )
}
