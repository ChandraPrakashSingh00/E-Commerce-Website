import { Link } from 'react-router-dom'
import { CATEGORIES, categoryPath } from '../categories'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

function LinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-base font-semibold tracking-normal">
        {title}
      </h2>
      <ul className="mt-3 space-y-2.5 text-white/70">
        {links.map(([text, to]) => (
          <li key={to}>
            <Link
              to={to}
              className="transition-colors hover:text-marigold focus-visible:outline-white"
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="mt-auto bg-brand-dark text-white">
      <div className="page grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:grid-cols-[1fr_auto_auto] sm:gap-x-20 lg:gap-x-28 lg:py-14">
        <div className="col-span-2 sm:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-white/70">
            Fashion, kitchen, accessories, home and sports, all in one cart.
          </p>
        </div>
        <LinkList
          title="Shop"
          links={CATEGORIES.map(({ name }) => [name, categoryPath(name)])}
        />
        <LinkList
          title="Your shopping"
          links={[
            ['All products', '/'],
            ['Your wishlist', '/wishlist'],
            ['Your cart', '/cart'],
            ['Your orders', '/orders'],
          ]}
        />
      </div>
      <p className="page border-t border-white/15 py-5 text-sm text-white/60">
        © {YEAR} UrbanCart
      </p>
    </footer>
  )
}
