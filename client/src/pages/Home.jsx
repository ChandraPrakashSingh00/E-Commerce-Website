import { useSearchParams } from 'react-router-dom'
import { findCategory } from '../categories'
import Banner from '../components/Banner'
import CategoryHero from '../components/CategoryHero'
import Filters from '../components/Filters'
import LoadError from '../components/LoadError'
import Message from '../components/Message'
import ProductCard from '../components/ProductCard'
import { useApi } from '../useApi'

function toApiQuery(params) {
  const { price, ...query } = Object.fromEntries(params)
  if (price) [query.minPrice, query.maxPrice = ''] = price.split('-')
  return query
}

export default function Home() {
  // The filters live in the URL, so refresh, back and sharing a link all work.
  const [params, setParams] = useSearchParams()
  const categories = useApi('/products/categories')
  const { data, error, loading, previous, reload } = useApi(
    `/products?${new URLSearchParams(toApiQuery(params))}`,
  )
  // While new results load, keep showing the old ones (faded).
  const products = data ?? previous ?? []

  function changeFilter(name, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    // A new category has its own photo, so start again from the top.
    setParams(next, { preventScrollReset: name !== 'category' })
  }

  const search = params.get('search')
  const categoryName = params.get('category')
  const category = !search && findCategory(categoryName)
  const isFiltered = ['search', 'category', 'price'].some((f) => params.get(f))
  const clearButton = (
    <button
      type="button"
      onClick={() => setParams({})}
      className="inline-flex items-center gap-1.5 rounded-full bg-marigold py-2 pr-4 pl-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-amber-300"
    >
      <svg
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 4l8 8M12 4l-8 8" />
      </svg>
      Clear filters
    </button>
  )

  let content
  if (loading && products.length === 0) {
    content = (
      <ul aria-hidden="true" className="product-grid">
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i} className="animate-pulse">
            <div className="aspect-square rounded-2xl bg-tile" />
            <div className="mt-3 h-4 w-3/4 rounded bg-tile" />
            <div className="mt-2 h-4 w-1/3 rounded bg-tile" />
          </li>
        ))}
      </ul>
    )
  } else if (error) {
    content = (
      <LoadError
        title="Products could not be loaded"
        error={error}
        onRetry={() => {
          reload()
          categories.reload()
        }}
      />
    )
  } else if (products.length === 0) {
    content = (
      <Message title="No products found" action={isFiltered && clearButton}>
        {isFiltered
          ? 'Try a different word, category or price.'
          : 'Run "npm run seed" in the server folder to add sample products.'}
      </Message>
    )
  } else {
    content = (
      <ul
        className={`product-grid transition-opacity ${loading ? 'opacity-50' : ''}`}
      >
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </ul>
    )
  }

  return (
    <main>
      {category && <CategoryHero category={category} />}
      {!search && !categoryName && !categories.error && (
        <Banner categories={categories.data} />
      )}

      <div id="products" className="page pt-8 pb-16 lg:pt-10 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {!category && (
              <h1 className="text-3xl font-extrabold lg:text-4xl">
                {search
                  ? `Results for “${search}”`
                  : categoryName || 'All products'}
              </h1>
            )}
            <p aria-live="polite" className="text-muted">
              {!loading &&
                !error &&
                `${products.length} ${products.length === 1 ? 'product' : 'products'}`}
            </p>
            {isFiltered && products.length > 0 && clearButton}
          </div>
          <Filters
            categories={categories.data}
            params={params}
            onChange={changeFilter}
          />
        </div>
        {content}
      </div>
    </main>
  )
}
