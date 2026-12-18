import { Link } from 'react-router-dom'
import { percentOff } from '../percentOff'
import AddToCart from './AddToCart'
import LowStock from './LowStock'
import Price from './Price'
import Stars from './Stars'
import WishlistButton from './WishlistButton'

export default function ProductCard({ product }) {
  const { rating, stock } = product
  const discount = percentOff(product)

  return (
    <li className="group @container flex flex-col">
      <div className="relative">
        <div className="studio overflow-hidden rounded-2xl p-4">
          <img
            src={product.image}
            alt=""
            width="300"
            height="300"
            loading="lazy"
            className={`aspect-square w-full mask-b-from-95% object-contain transition-transform duration-300 motion-safe:group-hover:scale-108 ${
              stock === 0 ? 'opacity-40' : ''
            }`}
          />
        </div>
        {discount > 0 && (
          <p className="absolute top-3 left-3 rounded-full bg-marigold px-2.5 py-1 text-xs font-bold text-brand-dark">
            {discount}% off
          </p>
        )}
        <h3 className="mt-3.5 leading-snug font-semibold">
          {/* The link covers the photo and the text as well. */}
          <Link
            to={`/product/${product._id}`}
            className="transition-colors group-hover:text-amber-700 after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        {rating.count > 0 && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <Stars rating={rating.average} />
            {rating.average.toFixed(1)} ({rating.count})
          </p>
        )}
        <p className="mt-1 text-sm text-muted">{product.description}</p>
        <LowStock stock={stock} className="mt-1.5 text-sm" />
        {/* After the link, so that it stays clickable on top of it. */}
        <WishlistButton product={product} className="absolute top-2 right-2" />
      </div>
      {/* Price and button share a row only when the card is wide enough. */}
      <div className="mt-auto flex flex-col gap-2.5 pt-3.5 @[12.5rem]:flex-row @[12.5rem]:items-center @[12.5rem]:justify-between">
        <Price
          product={product}
          className="flex flex-wrap items-baseline gap-x-2 text-lg leading-tight font-bold"
          oldClassName="text-sm font-normal text-muted"
        />
        <AddToCart
          product={product}
          className="h-10 shrink-0 rounded-full bg-brand px-4 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-marigold hover:text-brand-dark"
        />
      </div>
    </li>
  )
}
