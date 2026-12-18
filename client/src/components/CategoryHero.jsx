import { Link } from 'react-router-dom'
import CategoryPhoto from './CategoryPhoto'

// Top of the product list when one category is chosen.
export default function CategoryHero({ category }) {
  return (
    <div className="relative h-64 overflow-hidden bg-brand-dark text-white lg:h-76">
      <CategoryPhoto category={category} />
      {/* Keeps the back link readable where the photo is bright. */}
      <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />
      <div className="page relative flex h-full flex-col justify-end pb-8 lg:pb-10">
        <Link
          to="/"
          className="mb-auto w-fit pt-5 text-sm text-white transition-colors hover:text-marigold focus-visible:outline-white lg:pt-6"
        >
          ← All products
        </Link>
        <h1 className="text-5xl leading-none font-extrabold lg:text-7xl">
          {category.name}
        </h1>
        <p className="mt-3 text-lg text-white/90 lg:text-xl">
          {category.range}
        </p>
      </div>
    </div>
  )
}
