import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { useCart } from '../cart/useCart'
import { useWishlist } from '../wishlist/useWishlist'
import Logo from './Logo'

function NavItem({ to, text, label, count = 0, children }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="flex items-center gap-3.5 rounded-full p-1.5 font-semibold hover:bg-white/10 focus-visible:outline-white min-[23rem]:p-2 sm:px-3"
    >
      <span className="relative">
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {children}
        </svg>
        {count > 0 && (
          <span className="absolute -top-2 -right-2.5 min-w-5 rounded-full bg-marigold px-1 text-center text-xs leading-5 font-bold text-brand-dark">
            {count}
          </span>
        )}
      </span>
      <span className="hidden lg:inline">{text}</span>
    </Link>
  )
}

const itemCount = (count) => `${count} ${count === 1 ? 'item' : 'items'}`

export default function Header() {
  const { count } = useCart()
  const { ids } = useWishlist()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const search = params.get('search') ?? ''

  function handleSearch(event) {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('search').trim()
    // Keep the filters already chosen on the product page.
    const next = new URLSearchParams(pathname === '/' ? params : undefined)
    if (text) next.set('search', text)
    else next.delete('search')
    navigate({ pathname: '/', search: next.toString() })
  }

  return (
    <header className="sticky top-0 z-10 bg-brand text-white">
      <div className="page flex flex-wrap items-center gap-x-3 gap-y-3 py-3.5 sm:gap-x-6 lg:gap-x-8">
        <Link to="/" className="rounded focus-visible:outline-white">
          <Logo />
        </Link>

        <form
          role="search"
          onSubmit={handleSearch}
          className="order-last flex w-full sm:order-none sm:w-auto sm:min-w-0 sm:flex-1"
        >
          <input
            key={search}
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search products"
            aria-label="Search products"
            className="min-w-0 flex-1 rounded-l-full bg-white px-5 py-2.5 text-ink placeholder:text-muted focus-visible:outline-marigold"
          />
          <button
            type="submit"
            className="rounded-r-full bg-marigold pr-5 pl-4 font-semibold text-brand-dark transition-colors hover:bg-amber-300 focus-visible:outline-white"
          >
            Search
          </button>
        </form>

        <nav aria-label="Account" className="ml-auto flex sm:ml-0">
          <NavItem to="/orders" text="Orders" label="Your orders">
            <path d="M4 8l8-4 8 4v8l-8 4-8-4z" />
            <path d="M4 8l8 4 8-4M12 12v8" />
          </NavItem>
          <NavItem
            to="/wishlist"
            text="Wishlist"
            label={`Wishlist, ${itemCount(ids.length)}`}
            count={ids.length}
          >
            <path d="M12 20.5C7 16.6 3 13.2 3 8.9 3 6 5.2 4 7.7 4c1.7 0 3.3.9 4.3 2.5C13 4.9 14.6 4 16.3 4 18.8 4 21 6 21 8.9c0 4.3-4 7.7-9 11.6z" />
          </NavItem>
          <NavItem
            to="/cart"
            text="Cart"
            label={`Cart, ${itemCount(count)}`}
            count={count}
          >
            <path d="M3 4h2l2.4 12h10L20 8H6" />
            <circle cx="9" cy="20" r="1" />
            <circle cx="16" cy="20" r="1" />
          </NavItem>
        </nav>
      </div>
    </header>
  )
}
